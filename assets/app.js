"use strict";
const $=s=>document.querySelector(s),main=$('main'),idList=lessons.map(v=>v.id),get=id=>[...lessons,...exam].find(v=>v.id===id),
short=['输入与函数','循环与数位','一维数组','二维矩阵','字符串','指针','结构体','递归','动态内存'],
label=id=>short[idList.indexOf(id)], ico=['&x','%','[ ]','ij','\\0','*p','→','f()','&'],
times=[25,20,30,25,35,35,40,30,35], days=[['io','loop','array','matrix'],['str','ptr','record'],['recur','mock','heap']],
letters='ABCD',examTimes=[10,15,20,30],weights=[15,20,30,35],
paths={arrow:'M4 12h16m-7-7 7 7-7 7',right:'m9 5 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',up:'M5 19 19 5M6 5h13v13',check:'m4 12 5 5L20 6',bolt:'m14 2-11 12h8l-1 8 11-13h-8z',clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 6v6l4 2',code:'m7 6-6 6 6 6m10 0 6-6-6-6m-3-3-4 18',start:'m6 3 14 9-14 9z',book:'M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16',copy:'M8 9h13v13H8zM4 16H2V3h12v2',down:'M12 2v14m-6-6 6 6 6-6M3 17v4h18v-4'},
I=k=>`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`,
esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),
fmt=v=>esc(v).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>').replaceAll('\n','<br>'),
a=(url,text,cls="link")=>`<a class="${cls}" href="#${url}">${text}</a>`,
b=(onclick,text,cls="btn")=>`<button type="button" class="${cls}" onclick="${esc(onclick)}">${text}</button>`,
code=v=>'<pre class="snip">'+v.replace(/\s+$/,'').split(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#\w+|\b(?:return|for|int|main|const|break|continue|char|if|else|do|while|void|long|struct|float|double|unsigned|sizeof|typedef|switch|case|static)\b|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*(?=\())/g).map((x,i)=>i%2?`<span class="${x[0]=='/'?'com':/^["']/.test(x)?'lit':/^\d/.test(x)?'num':/^(printf|puts|scanf|main|strlen|putchar|fgets|strcmp|qsort)$/.test(x)?'fn':'kw'}">${esc(x)}</span>`:esc(x)).join('')+'</pre>',
meter=(x,n)=>`<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${x}"><i style="width:${x/n*100}%"></i></div>`,
details=(label,body,open=false)=>`<details ${open?'open':''}><summary>${label}</summary><div>${body}</div></details>`,
head=(title,desc,more='')=>`<div class="spread wrap subhead"><div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>${more}</div>`;
const key='szu-c-sprint-v2';
let st={day:0,answers:{},wrong:[],solved:{},read:{},drafts:{},inputs:{},failed:{},diag:null,attempt:null},session=null,cm=null,persist=true,route,arg,toastTid,runId=0;

const fileFormat='szu-c-sprint/1', rollbackKey=key+'-before-import';
const idsForCode=[...idList,...exam.map(e=>e.id),'free'], idsForQuiz=idList.flatMap(k=>quiz[k].map((_,j)=>k+j));
const validRoute=r=>['q','exam','bridge','sheet','miss','guide',...idList.map(k=>'learn/'+k),...idsForCode.map(k=>'solve/'+k)].includes(r);
function safeProgress(raw){
 const check=v=>{if(!v)throw Error('文件不完整或内容不匹配，原进度未更改。')};
 const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const choice=v=>Number.isInteger(v)&&v>=0&&v<=3;
 function fields(x,ids,valid){
   check(obj(x));
   return Object.fromEntries(Object.entries(x).map(([k,v])=>{check(ids.includes(k)&&valid(v));return [k,v]}))
 }
 const str=v=>typeof v==='string',yes=v=>v===true,ts=v=>Number.isSafeInteger(v)&&v>0&&v<1e14;
 function test(s){
   if(s==null)return null;
   check(obj(s)&&['all','wrong','diag',...idList].includes(s.type));
   check(Array.isArray(s.keys)&&s.keys.length>0&&s.keys.length<=36&&s.keys.every(k=>idsForQuiz.includes(k))&&new Set(s.keys).size===s.keys.length);
   check(Number.isInteger(s.pos)&&s.pos>=0&&s.pos<s.keys.length&&typeof s.done==='boolean');
   check(Array.isArray(s.answers)&&s.answers.every(choice)&&[s.pos,s.pos+1].includes(s.answers.length));
   check(!s.done||s.answers.length===s.keys.length);
   if(s.type==='diag')check(s.keys.join('|')===idList.slice(0,8).map(x=>x+0).join('|'));
   return {type:s.type,keys:s.keys,pos:s.pos,answers:s.answers,done:s.done}
 }
 check(obj(raw)&&[0,1,2].includes(raw.day));
 let state={day:raw.day,answers:fields(raw.answers,idsForQuiz,choice),read:fields(raw.read,idList,yes),
   drafts:fields(raw.drafts,idsForCode,str),inputs:fields(raw.inputs,idsForCode,str),failed:fields(raw.failed,idsForCode,v=>str(v)&&/^(检查编译或运行错误|通过 \d+\/\d+ 组)$/.test(v)),solved:fields(raw.solved,idsForCode,yes),
   attempt:null,diag:test(raw.diag),practice:test(raw.practice)};
 check(!state.diag||state.diag.type==='diag');
 check(!state.practice||state.practice.type!=='diag');
 state.wrong=Object.keys(state.answers).filter(k=>state.answers[k]!==qFor(k).a);
 if(raw.attempt!=null){
   let d=raw.attempt;check(obj(d)&&ts(d.start)&&(!d.end||ts(d.end)));
   state.attempt={start:d.start,results:fields(d.results,exam.map(e=>e.id),v=>typeof v==='boolean')};
   if(d.end)Object.assign(state.attempt,{end:d.end,timeout:!!d.timeout})
 }
 if(idList.includes(raw.last))state.last=raw.last;
 if(validRoute(raw.resume))state.resume=raw.resume;
 if(ts(raw.savedAt))state.savedAt=raw.savedAt;
 state.currentQuiz=raw.currentQuiz==='practice'?'practice':'diag';
 if(state.resume==='q'&&!state[state.currentQuiz])delete state.resume;
 state.alternates=[];
 if(Array.isArray(raw.alternates)){
   for(const c of raw.alternates.slice(0,20)){
     check(c&&idsForCode.includes(c.id)&&typeof c.code==='string');
     state.alternates.push({id:c.id,code:c.code})
   }
 }
 return state
}
function loadProgress(){
 try{let old=localStorage.getItem(key);if(old)st=safeProgress(JSON.parse(old));else localStorage.setItem(key,JSON.stringify(st))}
 catch{persist=false}
}
function save(){
 if(studyCloud.silent())return;
 st.savedAt=Date.now();
 if(studyCloud.signed()){studyCloud.changed();return}
 try{localStorage.setItem(key,JSON.stringify(st));persist=true}
 catch{persist=false;toast("浏览器未能保存，请到「学习进度」导出备份")}
 const h=$('.bar .status');if(h)h.innerHTML=statusMarkup()
}
function statusMarkup(){return `<i class="led" ${persist?'':'style="background:#b9441d"'}></i>${persist?'学习进度':'未保存'} ${I('right')}`}
function remember(){
 if(studyCloud.silent())return;
 let r=route==='learn'?'learn/'+(idList.includes(arg)?arg:'io'):route==='solve'?'solve/'+(idsForCode.includes(arg)?arg:'io'):route;
 if(!validRoute(r)||r==='q'&&!session)return;
 if(r==='q')st.currentQuiz=session.type==='diag'?'diag':'practice';
 if(['sheet','guide','miss','bridge'].includes(r)&&st.resume)return;
 if(st.resume!==r){st.resume=r;save()}
}
function resumeTitle(){
 if(!st.resume)return '';
 let [r,k]=st.resume.split('/');
 if(r==='learn')return label(k)+'精讲';
 if(r==='solve')return k==='free'?'自由编程区':get(k).task.title;
 if(r==='q'){let d=st[st.currentQuiz];if(!d)return '';return (d.type==='diag'?'摸底':d.type==='wrong'?'错题':'自测')+(d.done?'报告':` · 第 ${d.pos+1}/${d.keys.length} 题`)}
 return {exam:'编程模考',bridge:'Python、C++ 对照',sheet:'考前速查',guide:'题源说明',miss:'错题本'}[r]||''
}
function resumeQuiz(which){session=st[which];st.currentQuiz=which;st.resume='q';save();go('q')}
function resumeStudy(){if(st.resume==='q')resumeQuiz(st.currentQuiz);else go(st.resume||'home')}
function latest(){return resumeTitle()?`<div class="resume spread"><div><small>上次学到</small> <b>${esc(resumeTitle())}</b></div>${b('resumeStudy()','继续学习 '+I('arrow'),'btn sm primary')}</div>`:''}
function summaryOf(p){
 return `已读 ${Object.keys(p.read).length} 讲，作答 ${Object.keys(p.answers).length} 题，编程通过 ${Object.keys(p.solved).length} 题，保存 ${Object.keys(p.drafts).length} 份草稿。`
}
function backup(){
 const blob=new Blob([JSON.stringify({format:fileFormat,exportedAt:Date.now(),data:st})],{type:'application/json'});
 const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='C复习进度-'+new Date().toISOString().slice(0,16).replace(/[-:T]/g,'')+'.json';link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
function dateText(n){return n?new Date(n).toLocaleString('zh-CN',{hour12:false}):'尚无学习记录'}
function backupPrevious(){try{return localStorage.getItem(rollbackKey)}catch{return null}}
async function restore(file,undo=false){
 if(studyCloud.signed())return;
 if(!file&&!undo)return;
 let p;
 try{
   if(undo)p=safeProgress(JSON.parse(backupPrevious()));
   else{
     if(file.size>12*1024*1024)throw Error();
     let v=JSON.parse(await file.text());
     if(v.format!==fileFormat)throw Error();
     p=safeProgress(v.data)
   }
 }catch{toast("无法识别文件，请选择本站导出的 JSON 进度。原记录未改动。");return}
 const message=`${esc(dateText(p.savedAt))}<br>${summaryOf(p)}<br><br>确认后会替换本机记录，替换前的进度会保留一份，可在这里恢复。${p.attempt&&!p.attempt.end?'<br>模考会按原来的开始时间继续计时。':''}`;
 confirmDo(undo?'恢复上一份存档？':'导入这份学习进度？',message,()=>{
   try{
     const old=JSON.stringify(st),prev=backupPrevious();
     localStorage.setItem(rollbackKey,old);
     try{localStorage.setItem(key,JSON.stringify(p))}catch(e){if(prev!==null)localStorage.setItem(rollbackKey,prev);else localStorage.removeItem(rollbackKey);throw e}
   }catch{toast('存储空间不足，导入已取消。');return}
   session=null;st=p;persist=true;go('progress');toast('进度已恢复，可以继续学习')
 },undo?'恢复':'确认导入')
}
function progressPage(){
 let done=Object.keys(st.answers).length,stats=[['已读讲义',Object.keys(st.read).length,9],['小测已答',done,36],['编程通过',Object.keys(st.solved).length,13]];
 main.innerHTML=`<div class="narrow stack">${a('home',I('back')+' 复习路线')}
 ${head('学习进度',studyCloud.signed()?'在其他电脑上登录同一账号即可继续。':persist?'访客进度保存在本浏览器 · '+dateText(st.savedAt):'浏览器无法持久保存，建议先导出进度。')}
 ${courseNav.tabs()}${studyCloud.card()}
 ${latest()}<section class="panel stack"><div class="statgroup">${stats.map(([name,n,total])=>`<div><small>${name}</small><div><b class="score">${n}</b> / ${total}</div>${meter(n,total)}</div>`).join('')}</div>
 <div class="flex wrap">${a('miss','错题 '+st.wrong.length+' · 待调试 '+Object.keys(st.failed).length,'pill')}${st.practice?b("resumeQuiz('practice')",st.practice.done?'上次小测报告':'继续上次小测','pill'):''}${st.diag?b("resumeQuiz('diag')",st.diag.done?'摸底报告':'继续摸底','pill'):''}${st.attempt?a('exam',active()?'模考计时中':'查看模考','pill'):''}</div></section>
 ${studyCloud.conflicts()}
 <details><summary>本地备份与离线版迁移</summary><div class="stack"><p>使用云同步时，无需手动备份。进度文件可用于离线版，含代码和测试输入，请妥善保管。</p>
 <div class="flex wrap">${b('backup()',I('down')+' 导出进度','btn primary')}${studyCloud.signed()?'':b("document.getElementById('progressFile').click()","导入进度")}${!studyCloud.signed()&&backupPrevious()?b('restore(null,true)','恢复上一份','link'):''}</div>
 <input id="progressFile" type="file" hidden accept=".json,application/json" onchange="restore(this.files[0]);this.value=''">
 <small>导入本地文件需先退出登录。随后登录时可选择合并访客进度。</small></div></details>
 ${Object.keys(st.drafts).length?`<section class="panel stack"><h3>我的代码草稿</h3>${Object.keys(st.drafts).map(k=>a('solve/'+k,(k==='free'?'自由编程区':esc(get(k).task.title))+' '+I('right'))).join('')}</section>`:''}</div>`
}


function toast(msg){let n=$('#toast');n.textContent=msg;n.hidden=false;clearTimeout(toastTid);toastTid=setTimeout(()=>n.hidden=true,2500)}
function go(s){if(location.hash=='#'+s)render();else location.hash=s}
function confirmDo(title,body,action,yes='确定'){
 let d=$('dialog');d.innerHTML=`<h2>${title}</h2><p class="gap mb">${body}</p><div class="flex"><span class="spacer"></span>${b("document.querySelector('dialog').close()","取消")}<button class="btn primary" id="agree">${yes}</button></div>`;$('#agree').onclick=()=>{d.close();action()};d.showModal()
}
function nav(){
 studyCloud.header();
 let act={learn:'learn',solve:arg?.startsWith('exam')?'exam':'learn',exam:'exam',miss:'miss',sheet:'sheet',q:'learn',home:'home',guide:'home'}[route]||'home';
 $('nav').innerHTML=[['home','复习路线'],['learn','专题精讲'],['exam','编程模考'],['miss','错题本'],['sheet','考前速查']].map(([k,v])=>a(k,v,k==act?'active':'')).join('');
 $('.bar .status').innerHTML=statusMarkup()
}
function render(){
 runId++;cm=null;[route,arg]=location.hash.slice(1).split('/');route=route||'home';main.className='frame'+(route=='solve'?' lab':'');
 nav();if(['learn','solve'].includes(route)&&arg&&!get(arg)&&arg!='free')arg=null;
 if(route=='q'&&!session)session=st[st.currentQuiz]||st.diag||st.practice;
 remember();
 if(route=='progress')progressPage();else if(route=='learn')learn(idList.includes(arg)?arg:'io');else if(route=='solve')solve(arg||'io');else if(route=='exam')examPage();else if(route=='miss')miss();else if(route=='sheet')sheet();else if(route=='bridge')bridge();else if(route=='guide')guide();else if(route=='q'&&session)quizPage();else home();
 scrollTo(0,0);tick();studyCloud.header()
}
function day(d){st.day=d;save();$('#day').innerHTML=dayBlock()}
function row(id){
 if(id=='mock')return `<div class="lessonrow"><div class="rowicon">${I("clock")}</div><div class="spacer"><h3>${a('exam','四题限时模拟卷','')}</h3><small>75 分钟 · 循环、矩阵、指针与结构体</small></div>${a('exam','进入模考 '+I('right'),'btn sm primary')}</div>`;
 let i=idList.indexOf(id),l=get(id),ok=st.solved[id],count=quiz[id].filter((q,j)=>st.answers[id+j]===q.a).length;
 return `<div class="lessonrow"><div class="rowicon ${ok?'done':''}">${ok?I("check"):ico[i]}</div><div class="spacer"><h3>${a('learn/'+id,l.title,'')}${id=='heap'?'<span class="mini">选学</span>':''}</h3><small>${times[i]} 分钟 · ${count?`小测 ${count}/4`:short[i]} · ${ok?'已通过':st.failed[id]?'待调试':st.read[id]?'已读讲义':l.task.prefix?'补全函数':'完整编程'}</small></div><div class="flex">${a('solve/'+id,'写代码')}${a('learn/'+id,`${st.read[id]?'回顾':'精讲'} ${I('right')}`,'btn sm')}</div></div>`
}
function dayBlock(){
 return `<div class="days">${['基础恢复','综合实战','递归与模考'].map((n,i)=>b('day('+i+')',`<span class="mono">DAY 0${i+1}</span><span>${n}</span>`,st.day==i?'active':'')).join('')}</div>
 <section class="panel rows shadow">${days[st.day].map(row).join('')}</section>
 <div class="spread wrap gap">${a('guide',I('book')+' 题源与取舍')}${a('solve/free',I('code')+' 自由编程区')}</div>`
}
function home(){
 let n=idList.slice(0,8).filter(id=>st.solved[id]).length,d=st.diag;
 main.innerHTML=`<section class="hero"><div><div class="eyebrow">深圳大学 · 程序设计基础</div><h1>C 语言<span class="stroke">期末速通</span></h1><p>从班级 OJ 选题，三天练熟 C 的易错写法。</p><div class="flex actions">${b("start('diag')",(!d?'开始 8 题摸底':d.done?'查看摸底报告':'继续摸底')+' '+I('arrow'),'btn orange')}${a('solve/'+(idList.includes(st.last)?st.last:'ptr'),(idList.includes(st.last)?'继续写代码':'直接写代码')+' '+I('up'))}</div></div><div class="art">${art}</div></section>
 ${latest()}<div class="homegrid"><div><div class="spread"><h2 class="sectionTitle">三天复习路线</h2><div class="flex"><span class="small muted">核心编程</span><b class="count">${n} / 8</b>${meter(n,8)}</div></div><div id="day">${dayBlock()}</div></div><div class="stack"><section class="panel quick shadow" id="warm"></section><a class="bridge spread" href="#bridge"><div><b>从 Python、C++ 切到 C</b><br><small>10 个写法对照 · 两小时快练</small></div>${I('arrow')}</a>${d?.done?diagRec():''}</div></div>`;
 warm()
}
function warm(choice){
 let q=quiz.ptr[0],given=choice!=null;
 $('#warm').innerHTML=`<div class="spread"><h3 class="flex">${I('bolt')}一分钟热身</h3><span class="badge">指针自增</span></div><p class="prompt">${q.q}</p>${code(q.code)}<div class="options half gap">${q.opts.map((opt,i)=>option(i,opt,given,choice,q.a,'warm')).join('')}</div>${given?`<div class="note gap ${choice==q.a?'ok':'bad'}"><b>${choice==q.a?'答对了':'正确选项为 '+letters[q.a]}。</b>${q.why}</div><div class="spread gap">${b('warm()','重试','link')}${a('learn/ptr','查看分步演示 '+I('arrow'))}</div>`:''}`;
 if(given)record('ptr0',choice)
}
const qFor=k=>quiz[k.slice(0,-1)][+k.slice(-1)];
function option(i,opt,answered,choice,ans,fn){
 let flag=answered?(ans===i?'ok':choice===i?'bad':''):'';
 return `<button type="button" class="opt ${flag}" ${answered?'disabled':''} onclick="${fn}(${i})"><b>${letters[i]}</b>${esc(opt)}${flag=='ok'?I('check'):flag=='bad'?'<strong>×</strong>':''}</button>`
}
function record(key,i){
 st.answers[key]=i;st.wrong=st.wrong.filter(v=>v!=key);if(i!==qFor(key).a)st.wrong.push(key);save()
}
function start(type,fresh=false){
 if(!fresh && type!=='diag' && type!=='wrong' && st.practice?.type===type && !st.practice.done){resumeQuiz('practice');return}
 if(type=='diag'&&st.diag&&!fresh)session=st.diag;
 else{
 let keys=type=='diag'?idList.slice(0,8).map(id=>id+0):type=='wrong'?[...st.wrong]:(type=='all'?idList:[type]).flatMap(id=>quiz[id].map((_,i)=>id+i));
 if(!keys.length)return;
 session={type,keys,answers:[],pos:0,done:false};
 if(type=='diag')st.diag=session;else st.practice=session
 }
 st.currentQuiz=type==='diag'?'diag':'practice';save();go('q')
}
function answer(i){let s=session;if(s.answers.length>s.pos)return;s.answers.push(i);record(s.keys[s.pos],i);quizPage()}
function nextQ(){let s=session;if(s.pos>=s.keys.length-1)s.done=true;else s.pos++;save();quizPage();scrollTo(0,0)}
function diagRec(){let s=st.diag,missed=s.keys.filter((k,i)=>qFor(k).a!==s.answers[i]);
 return `<section class="panel"><h3>摸底结果　${8-missed.length} / 8</h3><p class="tinygap muted">${missed.length?'建议优先补习以下专题。每讲看完再独立写一次。':'基础题已通过，接下来试试计时写代码。'}</p><div class="flex wrap gap">${missed.length?missed.map(k=>a('learn/'+k.slice(0,-1),label(k.slice(0,-1))+' '+I('right'),'pill')).join(''):a('exam','进入模拟卷 '+I('arrow'))}</div></section>`
}


function quizPage(){
 let s=session,t=s.type,id=s.keys[s.pos].slice(0,-1),q=qFor(s.keys[s.pos]),choice=s.answers[s.pos],n=s.keys.length,given=choice!=null;
 let title=t=='diag'?'8 题摸底':t=='wrong'?'重练错题':t=='all'?'综合练习':label(t)+'小测';
 let before=`<div class="spread mb">${a(t=='wrong'?'miss':idList.includes(t)?'learn/'+t:'home',I('back')+' 返回')}<b>${title}</b></div>`;
 if(s.done){
 let failed=s.keys.filter((k,i)=>qFor(k).a!==s.answers[i]);
 main.innerHTML=`<div class="narrow stack">${before}${t=='diag'?diagRec():`<div class="panel"><h2>${title} · ${n-failed.length} / ${n}</h2><p class="tinygap">${failed.length?'本次答错的题已加入错题本。':'全部答对了，可以开始写代码。'}</p></div>`}<div class="flex wrap">${idList.includes(t)?a('solve/'+t,'去写编程题 '+I('arrow'),'btn primary'):a('home','复习路线','btn primary')}${st.wrong.length?b("start('wrong')","重练错题"):''}${t=='wrong'?'':b(`start('${t}',true)`,'再做一轮')}</div>${s.keys.map((k,i)=>{let v=qFor(k);return details(`<span class="${v.a==s.answers[i]?'passed':'failed'}">${i+1}. ${v.a==s.answers[i]?'✓':'×'}</span>　${esc(v.q)}`,`${v.code?code(v.code):''}<p class="gap">你的选择 ${letters[s.answers[i]]}　正确选项 ${letters[v.a]} · ${esc(v.opts[v.a])}</p><p class="note gap">${fmt(v.why)}</p>`)}).join('')}</div>`;return
 }
 main.innerHTML=`<div class="narrow">${before}<div class="panel quiz"><div class="stack"><div class="spread"><span class="badge">${label(id)}</span><div class="flex">${meter(s.pos+(given?1:0),n)}<span class="count">${s.pos+1} / ${n}</span></div></div><h2 class="prompt">${fmt(q.q)}</h2>${q.code?code(q.code):''}<div class="options">${q.opts.map((x,i)=>option(i,x,given,choice,q.a,'answer')).join('')}</div>${given?`<div class="note ${choice===q.a?'ok':'bad'}" role="status"><b>${choice===q.a?'正确':'正确答案为 '+letters[q.a]}。</b>${fmt(q.why)}</div><div class="spread">${a('learn/'+id,'回看精讲')}${b("nextQ()",(s.pos==n-1?'看结果':'下一题')+' '+I('arrow'),'btn primary')}</div>`:'<small>选中即显示解析。也可按 A、B、C、D 作答，回车进入下一题。</small>'}</div></div></div>`
}
function markRead(id){st.read[id]=true;save();let btn=$('#readbtn');btn.textContent="✓ 已读完";btn.disabled=true}
function learn(id){
 let l=get(id),i=idList.indexOf(id),trace=['matrix','ptr','recur'].includes(id);
 main.innerHTML=`<div class="spread mb wrap">${a('home',I('back')+' 复习路线')}<div class="flex">${b(`start('${id}')`,'4 题小测','btn sm')}${a('solve/'+id,'写代码 '+I('code'),'btn sm primary')}</div></div>
 <div class="learn"><div class="panel side"><h4>专题目录</h4>${idList.map((k,j)=>a('learn/'+k,`<span class="mono">${st.solved[k]?'✓':'0'+(j+1)}</span>${label(k)}${k=='heap'?' · 选学':''}`,k==id?'active':'')).join('')}<div class="divider"></div>${b("start('all')","练全部 36 题","btn sm")}</div>
 <article class="panel article"><div class="eyebrow">第 ${i+1} 讲　·　${times[i]} 分钟${id=='heap'?'　/　选学':''}</div><h1 class="tinygap">${l.title}</h1><p>${fmt(l.goal)}</p>${a('guide',I('book')+' '+esc(l.from))}<div class="divider gap"></div>
 ${l.steps.map((v,j)=>`<section><h2><span class="numtag">0${j+1}</span>${esc(v.title)}</h2><p>${fmt(v.text)}</p>${v.code?code(v.code):''}${v.note?`<div class="note">${fmt(v.note)}</div>`:''}</section>${trace&&j==({ptr:1,recur:1,matrix:2}[id])?'<div class="trace mb"></div>':''}`).join('')}
 <div class="spread wrap gap"><button id="readbtn" class="link" onclick="markRead('${id}')" ${st.read[id]?'disabled':''}>${st.read[id]?'✓ 已读完':'标记已读'}</button><div class="flex">${b(`start('${id}')`,'4 题自测')}${a('solve/'+id,'动手写代码 '+I('arrow'),'btn primary')}</div></div></article></div>`;
 if(trace)window.mountTrace($('.trace'),id);
 let x=$('.side .active');if(x) x.parentElement.scrollLeft=x.offsetLeft-30
}
function miss(){
 let wrong=st.wrong,failed=Object.keys(st.failed).filter(k=>st.failed[k]);
 main.innerHTML=`<div class="narrow">${head("错题本",`待重练 ${wrong.length} 题，待调试 ${failed.length} 题。答对或通过后自动移出。`,wrong.length?b("start('wrong')","重练错题 "+I('arrow'),'btn primary'):b("start('all')","练全部 36 题"))}
 <div class="stack">${failed.map(id=>`<section class="panel spread"><div><small>编程题 · ${st.failed[id]}</small><h3>${get(id).task.title}</h3></div>${a('solve/'+id,'继续调试','btn')}</section>`).join('')}${wrong.map(k=>{let q=qFor(k),id=k.slice(0,-1);return `<section class="panel stack"><div class="spread"><span class="badge">${label(id)}</span>${a('learn/'+id,'复习精讲 '+I('arrow'))}</div><h4>${fmt(q.q)}</h4>${q.code?code(q.code):''}${details("查看上次答案与解析",`<p class="failed">上次选择　${esc(q.opts[st.answers[k]])}</p><p class="passed">正确选项　${esc(q.opts[q.a])}</p><p class="gap">${fmt(q.why)}</p>`)}</section>`}).join('')}${!wrong.length&&!failed.length?`<div class="panel"><h3>暂时没有错题</h3><p class="gap mb">摸底和各讲小测共用题库。编程题点击「全部测试」后，未通过的题也会记在这里。</p>${a("home","返回复习路线 "+I('arrow'))}</div>`:''}</div></div>`
}
function sheet(){
 main.innerHTML=head("考前速查","49 条写法，按函数名或关键词搜索。　<a class=link href=../cheatsheet.pdf target=_blank rel=noopener>下载 PDF</a>",`<div class="flex noprint"><input type="search" placeholder="搜 scanf、指针、递归…" aria-label="搜索速查条目" class="input" oninput="filterSheet(this.value)">${b('print()','打印')}</div>`)+`<div class="sheet"></div>`;filterSheet('')
}
function filterSheet(k){k=k.trim().toLowerCase();
 $('.sheet').innerHTML=cheat.map(s=>{let rows=s.rows.filter(r=>(s.title+r.join('')).toLowerCase().includes(k));return rows.length?`<section class="panel"><h3>${s.title}</h3>${rows.map(([x,y])=>`<div class="entry"><b>${fmt(x)}</b><div>${fmt(y)}</div></div>`).join('')}</section>`:''}).join('')||'<p>没有匹配项，试试更短的关键词。</p>'
}
function guide(){
 let banks=[[250,"实验十一 · 指针与结构体","A #480 先统一长宽，按三个字段排序再去重。B #467 的学号样例含字母。D #538 按长度和逐位票数比较，题目给出主函数，只补 compare。建议先拿 D 练指针，再独立写 A。"],[214,"字符数组题库","C #501 的平均值包含重复段。A #503 只在出现过的字母中找最小频数，再判断频数差是否为素数。"],[248,"函数题库","A #421 要一次带回 float 数组的最大值与最小值。再练 B 删除字符和 V 矩阵转置，题单里也有引用字样，写 C 时用指针传址。"],[249,"递归题库","B #431 要求递归补函数，不能用全局变量。学会后挑战 A #432 的降序组合枚举。N 皇后可留到有余力时。"],[259,"指针题库","A #464 禁用 strlen。再练 F 子串统计、Q 指针数组与 R 矩阵左转。题库还含动态矩阵、链表创建和删除，可选学。"],[213,"二维数组题库","D #331 要行最大、列最小。先拿非方阵检查下标，再练数独验证。数独求解、背包、最长公共子序列涉及更多算法，时间短可后放。"],[212,"一维数组题库","从 C 删除、F 插入到 N 约瑟夫问题，练好下标移动。A #301 要大写优先、同类字母序靠前优先。"],[211,"循环结构题库","B 素数和、D 完数和 Y 公约数与公倍数适合恢复手感。数位题先处理 0、末尾零和固定宽度。"]];
 main.innerHTML=`<div class="narrow stack">${a('home',I('back')+' 复习路线')}${head("题源与取舍","2026 年 12 月 20 日抽查班级 OJ。题号供回看，请在自己的课程平台内查找。")}
 <div class="note accent">复习顺序依据抽样题目和知识之间的联系安排。没有看到正式试卷或考试大纲。本站题意经改写，数据范围、格式和主函数以本站练习为准。模拟卷为原创，限时和分值供自测。</div>
 ${banks.map(([n,t,d])=>`<div class="panel"><div class="spread mb"><h3>${t}</h3><span class="badge noshrink">题库 ${n}</span></div><p>${d}</p></div>`).join('')}
 <section class="panel"><h3>用什么标准写</h3><p class="gap">这里使用 Clang 22、C11、wasm32-wasi，int、long、指针均为 4 字节。学校编译选项未核实。想兼顾较老的课程环境，可把声明放在各语句块开头，使用固定容量数组、标准头文件、int main(void) 和 /* 注释 */。long long、%zu、负数整除向零截断按 C99 及以后讲。题面给了函数原型时要原样保留。</p><p class="gap">编译、运行都在浏览器本地完成。每例最多 3 秒，内存上限 128 MiB，输出上限 64 KiB。超时优先查循环和递归。自动测试保留行内和行尾空格，只统一换行符并允许省略最后一个换行。通过自测不代表通过学校隐藏数据，指定算法、指针、递归和内存释放要自己检查。</p><p class="gap">登录云同步后，学习记录、代码草稿与测试输入在浏览器加密后上传。访客记录只留在本机。公用电脑请在离开前确认已同步并退出账号。代码可下载为 .c 文件。第三方许可见仓库 assets 目录。</p></section></div>`
}


const sandbox={title:'自由编程区',desc:'用自己的输入运行完整 C 程序。可以在这里验证讲义中的片段，记得把变量声明和语句放进函数。',prefix:'',starter:'#include <stdio.h>\n\nint main(void)\n{\n    int x;\n    while (scanf("%d", &x) == 1)\n        printf("%d\\n", x * 2);\n    return 0;\n}\n',cases:[['3 5 7\n']]};
const active=()=>!!st.attempt&&!st.attempt.end,clock=()=>`<span class="flex ticker">${I('clock')}<span id="clock"></span></span>`,
score=()=>exam.reduce((sum,e,i)=>sum+(st.attempt?.results[e.id]?weights[i]:0),0);
function begin(){
 let init=()=>{for(let e of exam){delete st.drafts[e.id];delete st.failed[e.id];delete st.inputs[e.id];delete st.solved[e.id]}
 st.attempt={start:Date.now(),results:{}};save();go('solve/exam1')};
 if(st.attempt||exam.some(e=>st.drafts[e.id]))confirmDo('开启新一轮模考','这会重置四道模拟题的代码与成绩。请先下载想要保留的代码。专题练习进度不变。',init,'重新开始');else init()
}
function finish(){if(active())confirmDo('结束本次模考','按计时内最近一次「全部测试」的结果计分，保留草稿。结束后可看讲评和继续练习。',()=>endExam(false),'结束计时')}
function endExam(auto){
 st.attempt.end=Date.now();st.attempt.timeout=auto;save();if($('dialog').open) $('dialog').close();if(!auto||route=='exam')go('exam');else if(route==='progress')progressPage();else if(route=='solve'&&arg?.startsWith('exam')){if($('#clock'))$('#clock').textContent="已到时";$('#examTop').innerHTML=a('exam','已到时 · 查看成绩 '+I('arrow'),'btn primary');$('#help').innerHTML=helpHtml(arg)}toast(auto?"模考时间到，成绩已保留":"模考已结束")
}
function tick(){
 if(!active())return;
 let seconds=Math.ceil((st.attempt.start+4500000-Date.now())/1000);if(seconds<=0){endExam(true);return}
 if($('#clock'))$('#clock').textContent=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function examPage(){
 let on=active(),d=st.attempt;
 main.innerHTML=`<div class="narrow stack">${head('75 分钟编程模考','4 道原创练习 · 100 分 · 按班级 OJ 的常见题型编排')}
 <section class="panel stack"><div class="spread wrap"><div>${d?`<div class="flex"><span class="score">${score()} / 100</span>${on?clock():`<span class="badge">${d.timeout?'时间到':'已结束'} · ${Math.min(75,Math.ceil((d.end-d.start)/60000))} 分钟</span>`}</div>`:`<h2>一次完成四道程序题</h2>`}</div>${on?b("finish()","结束模考"):b("begin()",(d?"重新模考":"开始计时")+" "+I('arrow'),'btn orange')}</div><p class="muted">${on?'倒计时会持续到结束，切换页面或关闭也不停表。请在时间内点击「全部测试」。':d?'成绩已固定。现在可逐题调试、看参考解。':'先浏览题目也可以。开始后会从空白模板计时，隐藏提示和题解。'}</p><small>每题以计时内最后一次完成的「全部测试」为准，全过才计该题分数。单独运行样例不计分。写法要求请对照讲评另查。</small></section>
 <section class="panel rows">${exam.map((e,i)=>`<div class="lessonrow"><div class="rowicon">${letters[i]}</div><div class="spacer"><h3>${e.title}</h3><small>${weights[i]} 分 · 建议 ${examTimes[i]} 分钟 · ${d?.results[e.id]?'已通过':d?.results[e.id]===false?'未通过':d?'未评测':e.task.prefix?'补函数':'完整编程'}</small></div>${a('solve/'+e.id,(on?'作答':d?'复盘':'练习')+' '+I('right'),'btn sm')}</div>`).join('')}</section>
 ${d?.end?`<div class="panel"><h3>复盘路线</h3><div class="flex wrap gap">${['loop','matrix','str','record'].map((k,i)=>a('learn/'+k,letters[i]+' · '+label(k)+' '+I('up'),'pill')).join('')}</div></div>`:''}</div>`
}
const block=(title,value)=>`<div><small>${title}</small><pre class="io">${esc(value)}</pre></div>`,
helpHtml=id=>{
 let t=get(id)?.task;if(!t)return '';
 if(id.startsWith('exam')&&active())return `<p class="note">计时中，结束模考后可看提示和参考解。</p>`;
 return t.hints.map((h,i)=>details("提示 "+(i+1),fmt(h))).join('')+details("参考解与讲评",`<div class="stack"><p>${fmt(t.explain)}</p>${code(t.solution)}<div class="spread wrap">${b("showRef()","载入参考解")}${b("downloadC(true)",I("down")+" 下载完整代码","link")}</div></div>`)
};
let taskNow,taskId;
function solve(id){
 let free=id=='free',e=exam.findIndex(v=>v.id==id),mock=e>=0,l=get(id),t=free?sandbox:l.task,sub=!!t.prefix;
 taskNow=t;taskId=id;
 if(!mock&&!free&&!studyCloud.silent()&&st.last!==id){st.last=id;st.day=days.findIndex(arr=>arr.includes(id));save()}
 let back=mock?'exam':free?'home':'learn/'+id;
 main.innerHTML=`<div class="spread wrap mb">${a(back,I('back')+(mock?'模考总览':free?'复习路线':'返回精讲'))}
 ${mock?`<div class="tabs">${exam.map((v,i)=>a('solve/'+v.id,letters[i]+(active()&&st.attempt.results[v.id]?' ✓':''),id==v.id?'active':'')).join('')}</div><div class="flex" id="examTop">${active()?clock()+b("finish()","结束模考","btn sm"):'<span class="badge">自由练习</span>'}</div>`:`<div class="flex wrap"><select class="input" aria-label="切换编程题" onchange="go('solve/'+this.value)">${[...lessons,{id:'free',task:sandbox}].map(v=>`<option value="${v.id}" ${v.id==id?'selected':''}>${esc(v.task.title)}</option>`).join('')}</select></div>`}</div>
 <div class="labgrid"><div class="stack"><div class="task panel"><span class="badge">${mock?letters[e]+' · '+weights[e]+' 分　':free?'本地运行':label(id)+'　'}${free?'':sub?'补全函数':'完整编程'}</span><h1 class="tinygap">${esc(t.title)}</h1><p class="tinygap">${fmt(t.desc)}</p>
 ${free?`<div class="note gap">试着把模板中的 x * 2 改成 x / 2，再把 2 改成 2.0，同时把输出的 %d 改成 %.1f。对比奇数的计算结果。</div>`:`<h4>输入</h4><p>${fmt(t.input)}</p><h4>输出</h4><p>${fmt(t.output)}</p>
 <div class="two gap">${block('样例输入',t.cases[0][0])}${block('样例输出',t.cases[0][1])}</div>${sub?`<div class="gap">${details('查看已给出的主函数',code(t.prefix))}</div><p class="tinygap small muted">只写缺少的函数。编译时自动拼接上方代码，报错行号对应编辑器。</p>`:''}`}
 </div><div class="stack" id="help">${helpHtml(id)}</div></div>
 <div class="stack"><section class="panel editor"><div class="spread editbar"><span class="mono flex">${I('code')} main.c</span><small>Clang · C11</small><div class="flex">${b("downloadC(false)","下载 .c","")}${b("resetEditor()","恢复模板","")}</div></div>
 <textarea id="src" aria-label="C 代码编辑器"></textarea>
 <div class="spread wrap editbot"><small>Ctrl + Enter 运行</small><div class="flex wrap">${b('run(false)',I('start')+' 运行输入',free?'btn primary':'btn')}${free?'':b('run(true)','全部测试 · '+t.cases.length,'btn primary')}</div></div>
 <div class="result" id="result" aria-live="polite"></div><div class="pad"><div class="spread mb"><label for="stdin"><b>标准输入</b></label>${b("sample()","恢复样例输入","link")}</div><textarea id="stdin" rows="4" class="input mono stdin" spellcheck="false"></textarea><small>首次运行需联网加载约 25.6 MB 编译器。${free?'输入结束后自动遇到 EOF。':'全部测试使用内置数据，按输出判定。'} ${a('guide','环境说明')}</small></div>
 </section></div></div>`;
 $('#src').value=st.drafts[id]??t.starter;$('#stdin').value=st.inputs[id]??t.cases[0][0];
 $('#stdin').oninput=()=>{st.inputs[id]=$('#stdin').value;save()};
 cm=CodeMirror.fromTextArea($('#src'),{mode:'text/x-csrc',theme:'material-darker',lineNumbers:true,lineWrapping:true,indentUnit:4,tabSize:4,matchBrackets:true,autoCloseBrackets:true,screenReaderLabel:'C 代码编辑器',extraKeys:{'Ctrl-Enter':()=>run(false),'Cmd-Enter':()=>run(false),Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection("    ")}});
 cm.on('change',()=>{st.drafts[id]=cm.getValue();save();if($('#result').innerHTML)$('#result').innerHTML=''});
}
function sample(){$('#stdin').value=taskNow.cases[0][0];$('#stdin').oninput()}
function showRef(){let set=()=>{cm.setValue(taskNow.solution);cm.focus()}; if(cm.getValue()===taskNow.starter)set();else confirmDo("载入参考解","当前编辑内容会被替换，可在编辑器里按 Ctrl + Z 撤销。",set,'载入')}
function resetEditor(){if(cm.getValue()!==taskNow.starter)confirmDo('恢复本题模板','这会替换当前代码。可在编辑器内按 Ctrl + Z 撤销。',()=>cm.setValue(taskNow.starter),'恢复')}
function downloadC(ref){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([(taskNow.prefix||'')+(ref?taskNow.solution:cm.getValue())],{type:'text/plain;charset=utf-8'}));link.download=taskId+(ref?'-answer':'')+'.c';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)}
function norm(x){return x.replace(/\r\n?/g,'\n').replace(/\n$/,'')}
function diff(x,y){
 let r=norm(x),s=norm(y);if(r===s)return '';
 let i=0;while(i<r.length&&i<s.length&&r[i]===s[i])i++;
 let p=r.slice(0,i).split('\n'),read=c=>c==null?'结束':c==' '?'空格':c=='\n'?'换行':c=='\t'?'制表符':esc(c);
 return `<div class="note bad gap">第 ${p.length} 行，第 ${p.at(-1).length+1} 列，期望「${read(r[i])}」，实际「${read(s[i])}」。</div>`
}
async function run(all){
 if(!cm||$('.editbot button').disabled)return;
 let t=taskNow,id=taskId,src=cm.getValue(),version=++runId,shown=$('#result'),input=$('#stdin').value;
 let mock=id.startsWith('exam'),wasExam=mock&&active(),attempt=st.attempt;
 let setBusy=v=>document.querySelectorAll('.editbot button').forEach(el=>el.disabled=v);
 setBusy(true);shown.innerHTML='<div class="pad"><div class="note">正在准备本地编译环境并运行，首次加载约 25.6 MB，请稍候…</div></div>';
 try{
 let cases=all?t.cases:[[input]],results=await runCases((t.prefix?t.prefix+'\n#line 1 "answer.c"\n':'')+src,cases.map(c=>c[0]));
 if(version!=runId)return;
 if(src!=cm.getValue()){toast('代码已变更，请重新运行');return}
 let ok=results.map((r,i)=>r.exitCode==0&&(!all||norm(r.stdout)==norm(cases[i][1]))),passed=ok.filter(Boolean).length,ac=passed===cases.length,r=results[0];
 let err=r.stderr||'',failure=r.exitCode&&results.every(v=>v.exitCode===r.exitCode&&v.stderr===err&&v.stdout==='')&&err;
 let summary=all?(ac?'全部通过':failure?'未能运行':`通过 ${passed} / ${cases.length} 组`):r.exitCode?'运行失败':'运行结束';
 let output=`<div class="spread wrap"><h4 class="${ac?'passed':'failed'}">${ac?'✓':'×'} ${summary}</h4><small>${all?'本地测试':'自定义输入'}</small></div>`;
 if(err)output+=`<pre class="io error ${r.exitCode?'bad':''}">${esc(err)}</pre>`;
 if(!all&&!failure){
 output+=block('实际输出',r.stdout||'（没有输出）');
 if(id!='free'&&norm(input)==norm(t.cases[0][0])&&!r.exitCode)output+=diff(t.cases[0][1],r.stdout)||'<div class="passed small">与样例输出一致。再试试「全部测试」。</div>'
 }
 if(all){
 let errIdx=ok.indexOf(false);
 if(!failure)output+=cases.map(([stdin,exp,name],i)=>{let v=results[i];return details(`<span class="${ok[i]?'passed':'failed'}">${ok[i]?'✓':'×'} ${i+1}</span>　${esc(name)}`,block('输入',stdin)+`<div class="two gap">${block('预期',exp)}${block('实际',v.stdout||'（没有输出）')}</div>`+(v.exitCode?`<pre class="io bad">${esc(v.stderr||'程序退出码 '+v.exitCode)}</pre>`:diff(exp,v.stdout)),errIdx==i)}).join('');
 if(ac){st.solved[id]=true;delete st.failed[id];output+=`<p class="note ok">全部 ${passed} 组输出正确。若题目限定指针、递归或库函数，还需检查写法。</p>`;
 let next=mock?exam[exam.findIndex(v=>v.id===id)+1]?.id:idList[idList.indexOf(id)+1];
 output+=a(mock?(next?'solve/'+next:'exam'):id=='recur'?'exam':next?'learn/'+next:'home',(mock&&next?'下一题':id=='recur'?'开始模考':mock?'模考总览':next?'下一讲':'返回复习路线')+' '+I('arrow'))
 }else{delete st.solved[id];st.failed[id]=failure?"检查编译或运行错误":`通过 ${passed}/${cases.length} 组`;}
 if(wasExam&&attempt===st.attempt&&active()&&Date.now()<=attempt.start+4500000)st.attempt.results[id]=ac;
 save()
 }
 shown.innerHTML=`<div class="pad stack">${output}</div>`;
 if(shown.getBoundingClientRect().top>innerHeight-165)shown.scrollIntoView({block:'center'})
 }catch(e){if(version===runId)shown.innerHTML=`<div class="note bad">${esc(e.message)}。请在新版 Chrome 或 Edge 中打开本地文件。</div>`}
 finally{if(version===runId)setBusy(false)}
}
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{
 if(route!='q'||!session||session.done||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 let n=letters.indexOf(e.key.toUpperCase());
 if(n>=0){e.preventDefault();answer(n)}
 if(e.key=='Enter'&&session.answers.length>session.pos){e.preventDefault();nextQ()}
});
setInterval(tick,1000);studyCloud.init();


function bridge(){
 const pairs=[
 ['读一项','input() / cin >> n','int n;\nif (scanf("%d", &n) != 1) return 0;','数值写入地址。若是 char s[21]，则用 scanf("%20s", s)。'],
 ['保留空格','getline(cin, s)','char s[102];\nif (fgets(s, sizeof s, stdin))\n    s[strcspn(s, "\\r\\n")] = \'\\0\';','假定最多 99 字节正文。刚用 scanf 读完数字时，处理完该行残余再读下一行。'],
 ['固定精度','f"{total / n:.2f}"','printf("%.2f\\n", (double)total / n);','先判断 n 非零，类型转换放在除号左边。scanf 读 double 才用 %lf。'],
 ['添加元素','v.push_back(x)','if (n < CAP) a[n++] = x;','数组声明时已分配 CAP 个位置。n 记录用了多少格，作为参数单独传入。'],
 ['去掉指定字符','s.replace("x", "")',`int i, k = 0;
for (i = 0; s[i]; ++i)
    if (s[i] != 'x') s[k++] = s[i];
s[k] = '\\0';`,'对可写字符数组原地操作，别忘了截断旧尾巴。'],
 ['比较内容','s == t','if (strcmp(s, t) == 0) puts("same");','需 <string.h>。如果题面另定义胜负规则，如实验十一 D，就手写比较。'],
 ['按值计数','Counter(s)','int cnt[26] = {0};\nfor (i = 0; s[i]; ++i)\n    ++cnt[s[i] - \'a\'];','限小写英文字母。只在出现过的字母里取最小值，就跳过计数为零的格子。'],
 ['函数改外部变量','void add(int &x)','void add(int *x) { ++*x; }\n/* 调用时写 add(&n); */','地址本身也是传值。只给函数里的 x 赋新地址，无法修改调用者的指针。'],
 ['开一段数组','new int[n] / vector<int>(n)','int *a = calloc((size_t)n, sizeof *a);\nif (!a) return 1;\n/* 使用 a[0] 到 a[n-1] */\nfree(a);','这里假设 n 为正且大小合适。calloc 把内存清零，malloc 不初始化。需要 <stdlib.h>。'],
 ['多关键字排序','sorted(rows, key=lambda x: (x.id, -x.score))',`int cmp(const void *x, const void *y)
{
    const Row *a = x, *b = y;
    if (a->id != b->id)
        return a->id < b->id ? -1 : 1;
    return (a->score < b->score) -
           (a->score > b->score);
}
/* qsort(rows, n, sizeof rows[0], cmp); */`,'假设 Row 有整数 id、score。先按编号升序，同编号分数降序。qsort 比较函数需给出负、零、正三种结果。']
 ];
 main.innerHTML=`<div class="narrow stack">${a('home',I('back')+' 复习路线')}${head('从 Python、C++ 切到 C','只剩两小时，先读 10 分钟对照表，再关掉讲义独立写。')}
 <div class="panel"><h3 class="flex">${I('clock')} 两小时快练</h3><p class="muted tinygap mb">每题卡住 8 分钟就看第一条提示。最后留 10 分钟遮住答案，重写第一次出错的部分。</p><div class="stack">${[['io','15','传地址，写回两个结果'],['ptr','25','读清比较规则，补指针函数'],['str','25','连续分段，显示与统计分开'],['record','35','统一字段，排序，去重']].map(([id,t,v])=>`<div class="spread"><div><b class="mono">${t} min</b>　${v}</div>${a('solve/'+id,'去写 '+I('right'),'btn sm')}</div>`).join('')}</div></div>
 <div class="note accent">C 源文件用 .c。没有 cin、string、vector、引用参数或函数重载。把下列代码片段放进对应函数，按需包含 stdio.h、string.h、stdlib.h。默认 i 等下标已声明。</div>
 <article class="article panel">${pairs.map(([tag,old,now,extra],i)=>`<section><h2><span class="numtag">${String(i+1).padStart(2,'0')}</span>${tag}</h2><p class="muted small">熟悉的写法　<code>${esc(old)}</code></p>${code(now)}<p>${esc(extra)}</p></section>`).join('')}<div class="flex wrap">${a('solve/io','开始第一题 '+I('arrow'),'btn primary')}${a('guide','查看题源与编译环境')}</div></article></div>`
}
