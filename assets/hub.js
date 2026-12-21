(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const {userId,messages,request,readSnapshot}=studyAccount;
 const {specs,info,guest}=overview, keys=Object.keys(specs);
 const esc=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
 const arrow='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
 const cloud='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M6 19a5 5 0 0 1-.5-10A7 7 0 0 1 19 10a4.5 4.5 0 0 1-.5 9Z"/><path d="m9 13 2 2 4-4"/></svg>';
 const pin='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"><path d="M4 3q0-1 1-1h8q1 0 1 1v13l-5-3-5 3Z"/></svg>';
 const modal=$('#modal'),body=$('#modal-body');
 let current=null,iteration=0,busy=false,refreshing=false,expiration,refreshedAt=0,summary={};
 function today(){
   const d=new Date(),week='日一二三四五六'[d.getDay()];
   $('#calendar b').textContent=d.getDate();
   $('#calendar span').textContent=`${d.getFullYear()} 年 ${d.getMonth()+1} 月`;
   $('#calendar strong').textContent='星期'+week
 }
 function message(s=''){
   $('#notice').hidden=!s;$('#notice').textContent=s
 }
 function identity(label){
   $('#identity').innerHTML=current?`<button class="synced" id="refresh" title="重新读取四科进度">${cloud}<span>${label}</span></button>
      <div class="person"><span class="avatar" aria-hidden="true">${esc(current.name[0].toUpperCase())}</span><span data-account>${esc(current.name)}</span></div>
      <button id="sign-out">退出登录</button>`:
      `<span class="local">访客模式</span><button class="dark" id="cloud-entry">登录同步 ${arrow}</button>`
 }
 function stats(metrics){
   return metrics.map(([label,value,n])=>`<div class="metric"><span>${label}</span><div class="track" aria-hidden="true"><i style="width:${Math.max(0,Math.min(value/n*100,100))}%"></i></div><span class="counts"><b>${value}</b> / ${n}</span></div>`).join('')
 }
 function draw(k){
   const spec=specs[k],data=summary[k];
   const ready=data&&data.metrics,where=ready&&data.place,started=where||ready&&data.metrics.some(([,n])=>n);
   const el=$('#tile-'+k);
   el.innerHTML=`<a class="card" data-go="${k}" href="./${k}/#continue">
    <div class="card-main"><div class="description">
      <h2>${spec.title}${k==='ielts'?'<span class="english">IELTS</span>':''}</h2>
      <div class="numbers" data-summary>${ready?stats(data.metrics):data?'<span class="placeholder">暂时无法读取进度</span>':'<span class="placeholder">正在读取进度…</span>'}</div>
    </div><img class="art" src="./assets/illustrations/${k}.svg" width="166" height="128" alt=""></div>
    <div class="card-footer"><span class="from">${where?pin:''}<span>${esc(where||spec.hint)}</span></span>
      <strong>${!ready?'进入课程':started?'继续学习':'开始学习'} ${arrow}</strong>
    </div></a>`
 }
 function welcome(){
   const latest=keys.filter(k=>summary[k]?.place&&summary[k].time).sort((a,b)=>summary[b].time-summary[a].time)[0];
   $('#welcome').innerHTML=latest?`<span>上次学到</span> <a href="./${latest}/#continue">${specs[latest].title} · ${esc(summary[latest].place)} ${arrow}</a>`:
     current?'四门课的进度分别保存，选择一门开始学习。':'登录后，换台电脑也能接着学。'
 }
 function grid(){
   summary={};
   $('#courses').innerHTML=keys.map(k=>`<article id="tile-${k}"></article>`).join('');
   keys.forEach(draw);welcome()
 }
 function visitors(notice=''){
   ++iteration;clearTimeout(expiration);current=null;refreshing=false;
   grid();identity();message(notice);
   for(const k of keys){try{summary[k]=guest(k)}catch{summary[k]={error:true}}draw(k)}
   welcome()
 }
 async function cached(k,u){
   try{
     const sealed=localStorage.getItem('szu-'+k+'-cache-v1:'+u.id);
     if(!sealed)return null;
     const {base,state,version,dirty}=JSON.parse(await vault.open(u.key,sealed,k));
     if(!state||!Number.isSafeInteger(version)||version<0)return null;
     // Older checkpoints can differ in property order and derived fields after validation.
     const pending=typeof dirty==='boolean'?dirty:(state.savedAt||0)>(base?.savedAt||0);
     return {stats:info(k,state),version,dirty:pending}
   }catch{return null}
 }
 async function one(k,u,response){
   const cache=await cached(k,u);
   try{
     if(!response&&!navigator.onLine)throw new Error();
     const r=response||await request(k,'read',{version:cache?cache.version:-1},u);
     if(cache&&cache.version===r.version)return {...cache.stats,pending:cache.dirty};
     if(cache&&cache.version>r.version)throw new Error();
     const state=await readSnapshot(u.key,u.id,k,r);
     return {...info(k,state||{}),pending:!!cache?.dirty}
   }catch(e){
     if(e.code==='session')throw e;
     return cache?{...cache.stats,offline:true}:{error:true}
   }
 }
 async function load(firstC){
   if(!current||refreshing)return;
   const u=current,n=++iteration;refreshing=true;
   identity('同步中…');message();
   try{
     await Promise.all(keys.map(async k=>{
       const result=await one(k,u,k==='c'?firstC:null);
       if(n!==iteration)return;
       summary[k]=result;draw(k)
     }));
     if(n!==iteration)return;
     const incomplete=keys.filter(k=>summary[k].error||summary[k].offline||summary[k].pending);
     identity(incomplete.length?'重新同步':'已同步');welcome();
     if(incomplete.length)message(incomplete.map(k=>specs[k].title).join('、')+' 有待同步的进度。请联网后打开相应课程，等待「已同步」。');
     refreshedAt=Date.now()
   }catch{
     if(n===iteration)await logout(true)
   }finally{if(n===iteration)refreshing=false}
 }
 async function showAccount(auth,firstC){
   current={...auth,id:await userId(auth.name)};
   clearTimeout(expiration);
   expiration=setTimeout(()=>logout(true),Math.max(0,current.expires-Date.now()));
   grid();await load(firstC)
 }
 async function logout(expired=false){
   const old=current;
   if(!old)return;
   if(!expired)request('c','logout',{},old,true).catch(()=>{});
   const clear=vault.forget().catch(()=>{});
   visitors(expired?'登录已过期，请重新登录。':'');
   await clear
 }
 function openForm(reg=false,nick=''){
   body.innerHTML=`<h2 id="modal-title">${reg?'创建账号':'登录自习室'}</h2>
     <p>四门课共用一个账号。已有任一课程的账号，直接登录即可。</p>
     <form id="cloud-form">
       <label>用户名<input id="cloud-name" name="username" autocomplete="username" placeholder="3–32 位字母、数字、_ 或 -" maxlength="32" autocapitalize="none" spellcheck="false" required></label>
       <label>密码<input type="password" name="password" id="cloud-password" placeholder="至少 12 个字符" autocomplete="${reg?'new-password':'current-password'}" maxlength="128" required></label>
       ${reg?'<label>确认密码<input type="password" id="cloud-confirm" placeholder="再输入一遍密码" autocomplete="new-password" maxlength="128" required></label><small>请保存好独立密码。云端存档已加密，密码遗失后无法找回。</small>':''}
       <div id="cloud-error" role="alert" hidden></div>
       <button type="submit" id="cloud-submit" class="dark">${reg?'注册并登录':'登录并同步'} ${arrow}</button>
     </form>
     <button id="change-mode">${reg?'已有账号，去登录':'首次使用？注册账号'}</button>`;
   if(!modal.open)modal.showModal();
   const input=$('#cloud-name');input.value=nick;input.focus();
   $('#change-mode').onclick=()=>{if(!busy)openForm(!reg,input.value)};
   $('#cloud-form').onsubmit=e=>{e.preventDefault();login(reg)}
 }
 async function login(reg){
   if(busy)return;
   const name=$('#cloud-name').value.trim().toLowerCase(),pw=$('#cloud-password').value;
   const btn=$('#cloud-submit'),status=$('#cloud-error');
   function fail(t){status.textContent=t;status.hidden=false}
   if(!/^[a-z0-9_-]{3,32}$/.test(name))return fail('请输入 3–32 位英文字母、数字、下划线或短横线。');
   if(pw.length<12||!pw.trim())return fail('请使用至少 12 个字符的密码。');
   if(reg&&pw!==$('#cloud-confirm').value)return fail('两次密码输入不一致。');
   busy=true;btn.disabled=true;status.hidden=true;
   const text=btn.innerHTML;btn.textContent=reg?'正在注册…':'正在登录…';
   try{
     const {proof,key}=await vault.derive(name,pw),id=await userId(name);
     const result=await request('c',reg?'register':'login',{id,proof});
     const auth={name,key,token:result.token,expires:result.expires};
     try{await vault.remember(auth)}catch{
       request('c','logout',{},auth,true).catch(()=>{});
       return fail('浏览器无法保存当前登录状态，请允许网站存储后再登录。')
     }
     modal.close();body.replaceChildren();await showAccount(auth,result)
   }catch(e){fail(messages[e.code]||'登录失败，请检查网络和浏览器存储设置。')}
   finally{busy=false;btn.disabled=false;btn.innerHTML=text}
 }
 $('#identity').onclick=e=>{
   if(e.target.closest('#cloud-entry'))openForm();
   else if(e.target.closest('#refresh'))load();
   else if(e.target.closest('#sign-out'))logout()
 };
 $('#about').onclick=()=>{
   body.innerHTML=`<h2 id="modal-title">学习进度</h2>
    <p><b>访客</b>的练习记录保存在当前浏览器。首页登录后显示账号记录，两者分开保存。需要合并访客记录时，在对应课程的登录页勾选合并选项。</p>
    <p><b>登录后</b>，答题、草稿和学习位置按课程加密同步。离开前等右上角显示「已同步」。录音仅保留在英语练习页面。</p>
    <p>登录在当前标签页内有效，最长 24 小时。共用电脑请在离开前退出登录。</p>`;
   modal.showModal()
 };
 $('.close').onclick=()=>{if(!busy)modal.close()};
 modal.oncancel=e=>{if(busy)e.preventDefault()};
 modal.onclose=()=>body.replaceChildren();
 function check(){
   today();
   if(!current)return;
   if(current.expires<=Date.now())logout(true);
   else if(Date.now()-refreshedAt>30000)load()
 }
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 addEventListener('online',()=>load());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 setInterval(()=>{if(!document.hidden)check()},60000);
 today();
 vault.recall().then(auth=>auth?showAccount(auth):visitors()).catch(()=>visitors('浏览器无法读取登录状态，请重新登录。'))
})();
