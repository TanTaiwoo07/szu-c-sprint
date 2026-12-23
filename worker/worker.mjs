const LIMIT=1500000;
const hex=bytes=>Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
const digest=async text=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text))));
const good=v=>typeof v==="string" && /^[0-9a-f]{64}$/.test(v);
const ttl=24*60*60*1000;
async function readBody(request,max){
 const len=Number(request.headers.get("content-length"));
 if(len>max||!request.body)return null;
 const reader=request.body.getReader(),decoder=new TextDecoder();
 let body="",size=0;
 for(;;){
   const {done,value}=await reader.read();
   if(done)break;
   if((size+=value.length)>max){await reader.cancel();return null}
   body+=decoder.decode(value,{stream:true})
 }
 const object=JSON.parse(body+decoder.decode());
 if(object===null||typeof object!=="object"||Array.isArray(object))throw Error("invalid");
 return object;
}
async function handle(request,env){
 const url=new URL(request.url);
 const scoped=url.pathname.match(/^\/v1\/(calc|la|ielts)\/(register|login|read|save|logout)$/);
 const course=scoped?.[1],action=scoped?'/v1/'+scoped[2]:url.pathname;
 const progressTable=course==="ielts"?"ielts_progress":"math_progress";
 const origin=request.headers.get("origin");
 const headers=new Headers({"cache-control":"no-store","vary":"Origin","X-Content-Type-Options":"nosniff","referrer-policy":"no-referrer"});
 const sameSite=origin===env.SITE || (!!env.PAGES_SITE && origin===env.PAGES_SITE) ||
   (course==="ielts" && !!env.IELTS_SITE && origin===env.IELTS_SITE);
 if(sameSite){
  headers.set("Access-Control-Allow-Origin",origin);
  headers.set("Access-Control-Allow-Methods","POST, OPTIONS");
  headers.set("Access-Control-Allow-Headers","Authorization, Content-Type");
  headers.set("Access-Control-Max-Age","3600")
 }
 function send(body,status=200){return Response.json(body,{headers,status})}
 const fail=(status,error)=>send({error},status);
 if(action==="/health"&&(request.method==="GET"||request.method==="HEAD")){
   // Check the runtime bindings without opening a session or querying any user records.
   const ok=typeof env.DB?.prepare==="function" &&
     [env.AUTH_LIMIT,env.WRITE_LIMIT,env.REG_LIMIT].every(limiter=>typeof limiter?.limit==="function");
   const status=ok?200:503;
   if(request.method==="HEAD")return new Response(null,{status,headers});
   return send({service:"szu-c-sprint",ok},status)
 }
 if(!sameSite||url.search)return fail(403,"origin");
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(request.method!=="POST"||!/^application\/json(?:;|$)/i.test(request.headers.get("Content-Type")||""))return fail(400,"request");
 const isAuth=action==="/v1/register"||action==="/v1/login",signUp=action==="/v1/register";
 if(!isAuth&&!["/v1/read","/v1/save","/v1/logout"].includes(action))return fail(404,"route");
 try{
   const ip=request.headers.get("CF-Connecting-IP")||"unknown";
   const now=Date.now();
   const stmt=(sql,...params)=>env.DB.prepare(sql).bind(...params);
   async function snapshot(owner,version=-1){
     if(course){
       const row=await stmt(`SELECT version, updated, CASE WHEN version=? THEN NULL ELSE ciphertext END AS ciphertext FROM ${progressTable} WHERE owner=? AND course=?`,version,owner,course).first();
       return row||{version:0,updated:0,ciphertext:null};
     }
     return stmt("SELECT version, updated, CASE WHEN version=? THEN NULL ELSE ciphertext END AS ciphertext FROM students WHERE id=?",version,owner).first()
   }
   const limited=async (limiter,key)=>!(await limiter.limit({key})).success;
   let actor,ticket;
   if(isAuth){
    if(await limited(env.AUTH_LIMIT,"ip:"+ip))return fail(429,"slow");
   }else{
    const token=request.headers.get("Authorization")?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
    if(!token)return fail(401,"session");
    ticket=await digest("ticket:"+token);
    if(action==="/v1/logout"){
     await stmt("DELETE FROM sessions WHERE ticket=?",ticket).run();
     return send({ok:true})
    }
    actor=await stmt("SELECT owner FROM sessions WHERE ticket=? AND expires>?",ticket,now).first("owner");
    if(!actor)return fail(401,"session");
    if(await limited(env.WRITE_LIMIT,actor))return fail(429,"slow")
   }
   let body;
   try{body=await readBody(request,action==="/v1/save"?LIMIT+256:1024)}catch{return fail(400,"json")}
   if(!body)return fail(413,"size");
   if(isAuth){
    const {id,proof}=body;
    if(!good(id)||!good(proof))return fail(400,"input");
    if(await limited(env.AUTH_LIMIT,"id:"+id))return fail(429,"slow");
    const verifier=await digest("auth:"+id+":"+proof);
    if(signUp){
      if(await limited(env.REG_LIMIT,ip))return fail(429,"slow");
      const created=await stmt("INSERT INTO students(id, verifier, updated) VALUES(?, ?, ?) ON CONFLICT(id) DO NOTHING",id,verifier,now).run();
      if(!created.meta.changes)return fail(409,"taken")
    }
    if(!await stmt("SELECT 1 FROM students WHERE id=? AND verifier=?",id,verifier).first())return fail(401,"credentials");
    const data=await snapshot(id);
    const token=hex(crypto.getRandomValues(new Uint8Array(32))),expires=now+ttl;
    await env.DB.batch([
      stmt("DELETE FROM sessions WHERE ticket IN (SELECT ticket FROM sessions WHERE expires<=? LIMIT 100)",now),
      stmt("INSERT INTO sessions(ticket,owner,expires) VALUES(?,?,?)",await digest("ticket:"+token),id,expires)
    ]);
    return send({...data,token,expires})
   }
   if(action==="/v1/read"){
     const data=await snapshot(actor,Number.isSafeInteger(body.version)?body.version:-1);
     return data?send(data):fail(401,"session")
   }
   const {version,ciphertext}=body;
   if(!Number.isSafeInteger(version)||version<0||typeof ciphertext!=="string"||ciphertext.length<40||ciphertext.length%4!==0)return fail(400,"data");
   if(ciphertext.length>LIMIT)return fail(413,"size");
   if(/[^a-zA-Z0-9+/=]/.test(ciphertext))return fail(400,"data");
   const changed=await (course
     ? version===0
       ? stmt(`INSERT INTO ${progressTable}(owner,course,version,ciphertext,updated) VALUES(?,?,1,?,?) ON CONFLICT(owner,course) DO NOTHING`,actor,course,ciphertext,now)
       : stmt(`UPDATE ${progressTable} SET ciphertext=?,version=version+1,updated=? WHERE owner=? AND course=? AND version=?`,ciphertext,now,actor,course,version)
     : stmt("UPDATE students SET ciphertext=?,version=version+1,updated=? WHERE id=? AND version=?",ciphertext,now,actor,version)).run();
   if(changed.meta.changes)return send({version:version+1,updated:now});
   const current=await snapshot(actor);
   return current?send(current,409):fail(401,"session")
 }catch{return fail(503,"service")}
}

export default { fetch: handle };
