/* The active account is scoped to this tab. Guest progress stays local. */
window.studyCloud=(()=>{
 'use strict';
 const {course,name:subject}=courseNav,math=course!=='c';
 const api='https://szu-c-sprint-sync.taiwoo-chen.workers.dev/v1/'+(math?course+'/':'');
 const encode=txt=>new TextEncoder().encode(txt);
 const userId=async name=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',encode('szu-c-sprint:v1:'+name))),b=>b.toString(16).padStart(2,'0')).join('');
 const equal=(u,v)=>JSON.stringify(u)===JSON.stringify(v);
 const copy=v=>JSON.parse(JSON.stringify(v));
 let user=null,starting=false,mode='login',notice='',serial=0;

 const empty=()=>math?mathRules.clean({}):safeProgress({answers:{},read:{},solved:{},failed:{},drafts:{},inputs:{},day:0});
 const hasWork=s=>math?!!(s.savedAt||s.resume||s.exam||Object.keys(s.answers).length||Object.keys(s.read).length):!!(s.resume||s.last||s.day||s.attempt||s.diag||s.practice||s.alternates?.length||[s.answers,s.read,s.drafts,s.inputs,s.failed,s.solved].some(m=>Object.keys(m).length));
 const messages={taken:'用户名已注册，请直接登录或更换用户名。',credentials:'用户名或密码不正确，请重试。',size:'存档超过容量，请精简过长的代码或测试输入后重试。',slow:'操作过于频繁，稍后会重试。',session:'登录已过期，请重新登录。',network:'暂时无法连接云端，请检查网络。',service:'云服务暂时不可用，请稍后重试。',invalid:'进度验证失败，已停止写入。请保留本机备份。'};
 function problem(code){return Object.assign(Error(messages[code]||messages.service),{code})}
 async function call(action,data,account=null,leaving=false){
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
 function title(){
  return !user?'登录同步':user.expired?'登录已过期':user.sending?'同步中…':user.problem||user.dirty?'待同步':'已同步'
 }
 function header(){
  const tag=document.getElementById('cloud-entry');
  if(tag){tag.textContent=title();tag.classList.toggle('blocked',!!user?.problem);tag.title=user?'查看云进度 · '+user.name:'注册或登录，同步到其他电脑'}
  const label=document.getElementById('cloud-feedback');
  if(label&&user)label.textContent=[user.problem|| (user.sending?'正在同步…':user.dirty?'本地更改待同步':user.updated?'已同步 · '+dateText(user.updated):'云端已就绪'),user.cacheErr?'本机空间不足，关闭前请确认同步成功。':'',user.temporary?'此浏览器不能保留登录状态，刷新后需再次登录。':''].filter(Boolean).join(' ');
 }
 function card(){
  if(!user){
   const reg=mode==='register';
   return `<section class="panel stack" id="cloudCard"><div class="spread wrap"><h2>${reg?'创建同步账号':'登录云同步'}</h2><button class="link" type="button" id="change-mode" onclick="studyCloud.toggle()">${reg?'已有账号，去登录':'首次使用？注册账号'}</button></div>
   <p class="small muted">C 语言、高数、线代和雅思共用一个账号，四门课分开加密保存。已注册过任一门课，直接登录即可。</p>
   <form id="cloud-form" class="stack" onsubmit="studyCloud.submit(event)">
    <div class="cloudFields">
     <label>用户名<input id="cloud-name" name="username" class="input" placeholder="3–32 位字母、数字、_ 或 -" autocapitalize="none" autocomplete="username" spellcheck="false" required maxlength="32"></label>
     <label>密码<input type="password" id="cloud-password" class="input" name="password" placeholder="至少 12 个字符" required maxlength="128" autocomplete="${reg?'new-password':'current-password'}"></label>
    </div>
    ${reg?`<label>确认密码<input type="password" id="cloud-confirm" class="input" name="confirm" autocomplete="new-password" placeholder="再输入一遍新密码" maxlength="128" required></label><div class="note accent">请使用独立的长密码并保存好。本站不收集邮箱，遗失密码无法替你解密云端进度。</div>`:''}
    ${hasWork(st)?`<label class="small"><input type="checkbox" id="take-guest" ${reg?'checked':''}> 将本机的${subject}访客进度合并到此账号，保留访客副本。公用电脑请取消勾选。</label>`:''}
    <div role="status" id="cloud-error" class="small failed" ${notice?'':'hidden'}>${esc(notice)}</div>
    <div class="flex wrap"><button class="btn primary" id="cloud-submit" type="submit">${reg?'注册并同步':'登录并同步'} ${I('arrow')}</button><small>本标签页内切换课程免登录 · 24 小时有效</small></div>
   </form></section>`
  }
  return `<section class="panel stack" id="cloudCard"><div class="spread wrap"><h2>${subject} · ${esc(user.name)}</h2><button class="link" id="sign-out" onclick="studyCloud.signout()">${user.expired?'退出并重新登录':'退出登录'}</button></div>
  <p id="cloud-feedback" role="status" class="muted small"></p>
  <div class="flex wrap"><button type="button" class="btn sm" onclick="studyCloud.sync(true)" ${user.expired?'disabled':''}>立即同步</button><small>四科共用登录，进度分开保存。退出后本标签页的四科均会退出。</small></div></section>`
 }
 function toggle(){
   if(starting||user)return;
   const nick=$('#cloud-name')?.value||'';
   mode=mode==='register'?'login':'register';notice='';
   $('#cloudCard').outerHTML=card();$('#cloud-name').value=nick;$('#cloud-name').focus()
 }
 function conflicts(){
  if(!st.alternates?.length)return '';
  return `<section class="panel stack"><h3>其他设备上的草稿版本</h3><p class="muted small">两边修改了同一道题。最近 20 份不同的草稿会留在这里，点击展开后可复制内容。</p>${st.alternates.map((v,i)=>details(`${i+1}　${math?esc(v.id):v.id==='free'?'自由编程区':esc(get(v.id).task.title)}`,`<pre class="snip">${esc(v.code)}</pre>`)).join('')}</section>`
 }
 async function readCache(u){
   const box=localStorage.getItem(u.cache);
   if(!box)return null;
   const o=JSON.parse(await vault.open(u.key,box));
   if(!Number.isSafeInteger(o.version)||o.version<0)throw problem('invalid');
   return {base:o.base?safeProgress(o.base):null,state:safeProgress(o.state),version:o.version}
 }
 // Write a single encrypted snapshot containing the unsent edits and their merge base.
 function checkpoint(u){
   if(user!==u)return;
   const turn=++u.turn;
   const data=JSON.stringify({version:u.version,base:u.base,state:st});
   u.pending=vault.seal(u.key,data).then(box=>{
    if(user!==u||turn!==u.turn)return;
    localStorage.setItem(u.cache,box);u.cacheErr=false;persist=true
   }).catch(()=>{if(user===u&&turn===u.turn){u.cacheErr=true;persist=false;header()}});
 }
 function change(){
   const u=user;if(!u)return;
   u.dirty=true;u.edit++;
   checkpoint(u);header();schedule(u,750)
 }
 function schedule(u,ms){
  if(!u||u!==user||u.expired||u.halted)return;
  clearTimeout(u.timer);u.timer=setTimeout(()=>sync(),ms)
 }
 async function decode(u,res){
  if(!res.version)return null;
  if(!res.ciphertext&&res.version===u.version)return u.base;
  try{
    const payload=JSON.parse(await vault.open(u.key,res.ciphertext));
    if(payload.v!==1||(payload.course??'c')!==course||payload.owner!==u.id||payload.revision!==res.version)throw Error();
    return safeProgress(payload.data)
  }catch{throw problem('invalid')}
 }
 function applyState(next){
   const before=st;
   st=next;
   if(math){
     user.silent=true;
     try{refreshMathView()}finally{user.silent=false}
     return
   }
   if(route==='q')session=st[st.currentQuiz]||st.diag||st.practice;
   else session=null;
   if(route==='solve'&&cm){
     let id=taskId;
     if(!equal(before.drafts[id],next.drafts[id])){
       const pos=cm.getCursor(),v=next.drafts[id]??taskNow.starter;
       if(cm.getValue()!==v){user.silent=true;try{cm.setValue(v);cm.setCursor(pos)}finally{user.silent=false}}
     }
     if(!equal(before.inputs[id],next.inputs[id]))$('#stdin').value=next.inputs[id]??taskNow.cases[0][0];
   }else if(['home','progress','exam','miss','q'].includes(route)&&!$('dialog').open){
    const y=scrollY;user.silent=true;
    try{if(route==='q'&&session)quizPage();else if(route!=='q')render();scrollTo(0,y)}finally{user.silent=false}
   }
 }
 async function integrate(u,res){
   if(res.version===u.version){u.updated=res.updated;return}
   const remote=await decode(u,res);
   if(user!==u)return;
   if(!remote&&u.version>0)throw problem('invalid');
   const here=safeProgress(st);
   const next=u.dirty?safeProgress(mergeStudy(u.base,here,remote)):remote;
   u.base=copy(remote);u.version=res.version;u.updated=res.updated;
   u.dirty=!equal(next,remote);
   if(!equal(here,next))applyState(copy(next));
   checkpoint(u)
 }
 async function upload(u,leaving){
   const edit=u.edit,data=safeProgress(st),version=u.version;
   const ciphertext=await vault.seal(u.key,JSON.stringify({v:1,course,owner:u.id,revision:version+1,data}));
   if(user!==u)return;
   if(ciphertext.length>1500000)throw problem('size');
   const res=await call('save',{version,ciphertext},u,leaving);
   if(user!==u)return;
   if(res.conflict){await integrate(u,res);return}
   u.base=data;u.version=res.version;u.updated=res.updated;
   u.dirty=edit!==u.edit;
   checkpoint(u)
 }
 function expired(u){
   if(user!==u||u.expired)return;
   u.expired=true;u.problem=messages.session;clearTimeout(u.timer);
   vault.forget().catch(()=>{});
   if(route==='progress'&&$('#cloudCard'))$('#cloudCard').outerHTML=card();
   header()
 }
 async function sync(force=false,leaving=false){
   const u=user;if(!u||u.expired)return;
   if(u.halted){if(force)toast(messages.invalid);return}
   if(!navigator.onLine){u.problem='目前离线，待联网后同步。';header();return}
   if(u.flight)return u.flight;
   if(u.expires<=Date.now()){expired(u);return}
   clearTimeout(u.timer);u.sending=true;header();
   const task=(async()=>{
    try{
     if(!u.dirty){
       const res=await call('read',{version:u.version},u);
       if(user!==u)return;
       await integrate(u,res)
     }
     for(let n=0;n<3&&u.dirty&&user===u;n++)await upload(u,leaving);
     u.problem='';u.delay=2500;
     if(force&&user===u&&!u.dirty)toast('进度已同步')
    }catch(e){
      if(user!==u)return;
      if(e.code==='session')expired(u);
      else{
        u.problem=messages[e.code]||messages.network;
        u.delay=e.code==='slow'?65000:Math.min(60000,u.delay*2);
        if(e.code==='invalid')u.halted=true
      }
    }finally{
     u.sending=false;u.flight=null;
     if(user===u){
      header();
      if(u.problem||u.dirty)schedule(u,u.problem?u.delay:1000);
      else if(!document.hidden)schedule(u,45000)
     }
    }
   })();
   u.flight=task;
   return task
 }
 async function openAccount(auth,res,guest,restoring=false){
   const id=await userId(auth.name);
   const u={...auth,id,cache:'szu-'+course+'-cache-v1:'+id,turn:0,base:null,version:0,edit:0,updated:0,delay:2500,dirty:false};
   let stored=null;
   try{stored=await readCache(u)}catch(e){if(e.name==='SecurityError')u.cacheErr=true;else throw problem('invalid')}
   if(stored){u.base=stored.base;u.version=stored.version}
   let next=stored?.state||null;
   if(restoring&&navigator.onLine&&!stored){
     try{res=await call('read',{version:0},u)}
     catch(e){
       if(e.code==='session'){await vault.forget();throw e}
       u.problem=messages[e.code]||messages.network;
     }
   }
   if(res){
     if(res.version<u.version)throw problem('invalid');
     const remote=await decode(u,res);
     if(remote&&(!stored||equal(next,u.base)))next=copy(remote);
     else if(remote&&stored.version!==res.version)next=safeProgress(mergeStudy(u.base,next,remote));
     u.base=remote;u.version=res.version;u.updated=res.updated
   }
   if(guest&&hasWork(guest))next=next?safeProgress(mergeStudy(null,guest,next)):guest;
   next=next||empty();
   u.dirty=u.base?!equal(next,u.base):hasWork(next);
   if(!restoring)try{await vault.remember(auth)}catch{u.temporary=true}
   user=u;if(!math)session=null;st=copy(next);persist=!u.cacheErr;
   u.expiryTimer=setTimeout(()=>expired(u),Math.max(0,u.expires-Date.now()));
   checkpoint(u);header();
   if(restoring){
     u.silent=true;
     try{render()}finally{u.silent=false}
     if(res&&!u.dirty)schedule(u,45000);else sync()
   }
   else{go('progress');header();if(u.dirty)sync();else schedule(u,45000)}
 }
 async function submit(e){
   e.preventDefault();
   if(starting||user)return;
   const reg=mode==='register',form=e.target,btn=form.querySelector('#cloud-submit');
   const name=$('#cloud-name').value.trim().toLowerCase(),pw=$('#cloud-password').value;
   const show=message=>{const el=form.querySelector('#cloud-error');el.textContent=message;el.hidden=false};
   if(!/^[a-z0-9_-]{3,32}$/.test(name))return show('用户名由 3–32 位英文字母、数字、下划线或短横线组成。');
   if(pw.length<12||pw.length>128||!pw.trim())return show('请使用 12–128 个字符的独立密码。');
   if(reg&&pw!==$('#cloud-confirm').value)return show('两次密码输入不一致。');
   if(!crypto.subtle)return show('需要在 HTTPS 页面中登录。');
   const include=!!$('#take-guest')?.checked;
   starting=true;btn.disabled=true;btn.textContent=reg?'正在注册…':'正在登录…';$('#cloud-error').hidden=true;
   let auth;
   try{
     const {proof,key}=await vault.derive(name,pw),id=await userId(name);
     const result=await call(reg?'register':'login',{id,proof});
     auth={name,key,token:result.token,expires:result.expires};
     form.reset();notice='';
     await openAccount(auth,result,include?safeProgress(st):null);
     mode='login';toast(reg?'账号已创建':'已登录，进度已载入')
   }catch(err){
     if(auth&&!user)call('logout',{},auth).catch(()=>{});
     const m=messages[err.code]||'登录失败，请确认浏览器支持本地存储后重试。';
     if(form.isConnected)show(m);else toast(m)
   }finally{starting=false;btn.disabled=false;btn.textContent=reg?'注册并同步':'登录并同步'}
 }
 async function end(u){
   if(user!==u)return;
   clearTimeout(u.timer);clearTimeout(u.expiryTimer);await u.pending;
   user=null;if(!math)session=null;serial++;
   call('logout',{},u,true).catch(()=>{});
   vault.forget().catch(()=>{});
   st=empty();persist=true;loadProgress();mode='login';notice='';
   go('progress');header();toast('已退出，当前显示本机访客进度。')
 }
 async function signout(){
   const u=user;if(!u)return;
   if(!u.expired&&(u.dirty||u.flight)){
     await sync();
     if(user!==u)return;
   }
   if(u.dirty||u.cacheErr&&u.problem){
     confirmDo('还有进度尚未同步','请尽量先联网完成同步。现在退出后，未上传的更改只能在本浏览器重新登录时尝试恢复。',()=>end(u),'仍然退出')
   }else end(u)
 }
 async function init(){
   loadProgress();
   const turn=++serial;
   let auth;
   try{auth=await vault.recall()}catch{}
   if(turn!==serial)return;
   if(auth)try{await openAccount(auth,null,null,true);return}catch{notice='登录过期或缓存无法读取，请重新登录。'}
   render();header()
 }
 function changed(){if(user&&!user.silent)change()}
 function focus(){if(user&&!document.hidden)sync()}
 window.addEventListener('online',focus);
 window.addEventListener('offline',()=>{if(user){user.problem='目前离线，待联网后同步。';header()}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(user?.dirty)sync(false,true)}else focus()});
 window.addEventListener('pagehide',()=>{if(user?.dirty)sync(false,true)});
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 // Finish the encrypted local checkpoint before the next subject takes over.
 async function leave(){
   const u=user;
   if(!u)return true;
   if(u.dirty||u.flight)await Promise.race([sync(),new Promise(done=>setTimeout(done,2500))]);
   await u.pending;
   if(u.cacheErr&&u.dirty){toast('本机存储空间不足，请同步完成后再换课。');return false}
   return true
 }
 return {init,leave,toggle,submit,card,header,changed,sync,signout,conflicts,signed:()=>!!user,silent:()=>!!user?.silent}
})();
