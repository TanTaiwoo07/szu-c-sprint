// Common transport for the study rooms and read-only overview.
window.studyAccount=(()=>{
 'use strict';
 const encode=txt=>new TextEncoder().encode(txt);
 const userId=async name=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',encode('szu-c-sprint:v1:'+name))),b=>b.toString(16).padStart(2,'0')).join('');
 const messages={taken:'用户名已注册，请直接登录或更换用户名。',credentials:'用户名或密码不正确，请重试。',size:'存档超过容量，请精简过长的代码或测试输入后重试。',slow:'操作过于频繁，稍后会重试。',session:'登录已过期，请重新登录。',network:'暂时无法连接云端，请检查网络。',service:'云服务暂时不可用，请稍后重试。',invalid:'进度验证失败，已停止写入。请保留本机备份。'};
 function problem(code){return Object.assign(Error(messages[code]||messages.service),{code})}
 async function request(subject,action,data,account=null,leaving=false){
   if(!['c','calc','la','ielts'].includes(subject))throw problem('invalid');
   const api='https://szu-c-sprint-sync.taiwoo-chen.workers.dev/v1/'+(subject==='c'?'':subject+'/');
   const headers={'Content-Type':'application/json'},body=JSON.stringify(data);
   if(account)headers.Authorization='Bearer '+account.token;
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),18000);
   try{
    let r=await fetch(api+action,{method:'POST',headers,body,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal,keepalive:leaving&&body.length<60000});
    let v=await r.json();
    if(action==='save'&&r.status===409&&v.version!=null)return {...v,conflict:true};
    if(!r.ok)throw problem(v.error);
    return v
   }catch(e){if(e instanceof Error&&messages[e.code])throw e;throw problem('network')}
   finally{clearTimeout(timeout)}
 }

 async function readSnapshot(key,id,subject,res){
   if(!res.version)return null;
   try{
     const payload=JSON.parse(await vault.open(key,res.ciphertext,subject));
     if(payload.v!==1||(payload.course??'c')!==subject||payload.owner!==id||payload.revision!==res.version)throw problem('invalid');
     return payload.data
   }catch{throw problem('invalid')}
 }
 return Object.freeze({userId,messages,problem,request,readSnapshot});
})();
