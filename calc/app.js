"use strict";
const $=s=>document.querySelector(s),main=$('main'),ids=lessons.map(v=>v.id),get=id=>lessons.find(v=>v.id===id),
days=[ids.slice(0,4),ids.slice(4,8),ids.slice(8)],
chapters=['函数、极限、连续性','导数与微分','微分中值定理与导数的应用','一元函数积分学','定积分的应用','微分方程初步'],
secs=['1.1 – 1.4','1.5','2.1 – 2.5','3.1','3.2 – 3.3','3.4 – 3.8','4.3 – 4.5','4.1 – 4.2、4.6','4.7','5.1 – 5.3','6.1 – 6.4','6.5 – 6.9'],
names=['函数与极限','连续与间断','求导与微分','中值定理','洛必达与泰勒','函数图形与曲率','不定积分','定积分','反常积分','定积分应用','一阶与降阶','二阶线性方程'],
glyphs=['lim','f(x)','dy','ξ','o(x)','f′′','∫','∑','∞','π','y′','y′′'],
times=[30,20,35,30,30,30,40,30,20,30,30,30],letters='ABCD',nameOf=id=>names[ids.indexOf(id)],num=i=>String(i+1).padStart(2,'0'),
graphs=['diff','shape','taylor','def','ode1'],
paths={arrow:'M4 12h16m-7-7 7 7-7 7',right:'m9 5 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',up:'M5 19 19 5M6 5h13v13',check:'m4 12 5 5L20 6',bolt:'m14 2-11 12h8l-1 8 11-13h-8z',clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 6v6l4 2',chart:'M3 3v18h18M6 16C13-4 14 23 21 5',start:'m6 3 14 9-14 9z',book:'M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16',pen:'M4 16 17 3l4 4L8 20l-5 1zM13 7l4 4'},
I=k=>`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`,
esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),
a=(url,text,cls="link")=>`<a class="${cls}" href="#${url}">${text}</a>`,
b=(onclick,text,cls="btn",other='')=>`<button type="button" class="${cls}" onclick="${esc(onclick)}" ${other}>${text}</button>`,
meter=(x,n)=>`<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${x}"><i style="width:${x/n*100}%"></i></div>`,
details=(label,body,open=false)=>`<details ${open?'open':''}><summary>${label}</summary><div>${body}</div></details>`,
head=(title,desc,more='')=>`<div class="spread wrap subhead"><div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>${more}</div>`,
cache=new Map();
window.tex=(s,display=false)=>{
 let k=String(display)+s;if(!cache.has(k))cache.set(k,`<span class="math${display?' big':''}">`+katex.renderToString(s,{displayMode:display,throwOnError:true,strict:'ignore',trust:false})+'</span>');return cache.get(k)
};
const fmt=str=>String(str).split('$').map((s,j)=>j%2?tex(s):esc(s).replaceAll('\n','<br>')).join(''),equation=s=>s?`<div class="formula">${tex(s,true)}</div>`:'';
const key='szu-calc-a1-2026-v1',pool={},hand={};
for(let l of lessons){
 l.quiz.forEach((q,i)=>pool[l.id+'_'+i]={...q,id:l.id,type:'mc'});
 l.tasks.forEach((q,i)=>hand[l.id+'_'+i]={...q,id:l.id})
}
extra.forEach((q,i)=>pool['mix'+i]=q);
exam.forEach((q,i)=>{if(i<10)pool['ex'+i]=q;else hand['ex'+i]={...q,ans:q.a,hint:'先圈出已知条件，在纸上写下使用的方法。',title:'模拟卷 · 第 '+(i+1)+' 题'}});
const ks=id=>get(id).quiz.map((_,i)=>id+'_'+i),types={mc:'单选',multi:'多选',tf:'判断',num:'数值填空',long:'解答题'};
let st={day:0,answers:{},wrong:[],flags:[],read:[],ok:[],drafts:{},sessions:{},exam:null},persist=true,route,arg,idx,toastid,chosen=[],step=0;
function toast(msg){let n=$('#toast');n.textContent=msg;n.hidden=false;clearTimeout(toastid);toastid=setTimeout(()=>n.hidden=true,2400)}
function go(hash){if(location.hash=='#'+hash)render();else location.hash=hash}
function confirmDo(title,body,action,yes='确定'){
 let d=$('dialog');d.innerHTML=`<h2>${title}</h2><p class="gap mb">${body}</p><div class="flex"><span class="spacer"></span>${b("document.querySelector('dialog').close()","取消")}<button type="button" class="btn primary" id="agree">${yes}</button></div>`;$('#agree').onclick=()=>{d.close();action()};d.showModal()
}
function editSet(key,k,add){st[key]=st[key].filter(x=>x!==k);if(add)st[key].push(k)}
function render(){
 if(!mathReady)return;
 [route,arg,idx]=location.hash.slice(1).split('/');route=route||'home';chosen=[];step=0;
 let act={learn:'learn',hand:'hand',exam:'exam',test:'exam',review:'exam',miss:'miss',sheet:'sheet',quiz:arg=='wrong'?'miss':ids.includes(arg)?'learn':'home'}[route]||'home';
 $('nav').innerHTML=[['home','复习路线'],['learn','专题精讲'],['hand','大题训练'],['exam','限时模考'],['miss','错题本'],['sheet','公式速查']].map(([k,v])=>a(k,v,k==act?'active':'')).join('');
 $('.bar .status').innerHTML='';
 if(active())$('.bar .status').innerHTML=a('test/'+st.exam.pos,I('clock')+'<span class="clock"></span> 回到模考');
 if(route==="progress"){mathProgress();mathAfter();scrollTo(0,0);tick();return}
 switch(route){
 case 'learn':learn(get(arg)||lessons[0]);break;
 case 'hand':Object.hasOwn(hand,arg)?taskPage(arg):tasksPage();break;
 case 'quiz':if(Object.hasOwn(st.sessions,arg))quizPage();else home();break;
 case 'miss':miss();break;
 case 'sheet':sheets();break;
 case 'guide':guide();break;
 case 'exam':examPage();break;
 case 'test':if(active())testPage(+arg);else examPage();break;
 case 'review':if(st.exam?.end)review(+arg);else examPage();break;
 default:home()
 }
 mathAfter();scrollTo(0,0);tick()
}
function changeDay(i){st.day=i;save();$('#day').innerHTML=dayBlock()}
function dayBlock(){
 return `<div class="days">${['极限与导数','泰勒与积分','应用与方程'].map((n,i)=>b('changeDay('+i+')',`<span class="mono">DAY 0${i+1}</span><span>${n}</span>`,st.day==i?'active':'')).join('')}</div>
 <section class="panel rows shadow">${days[st.day].map(id=>{
 let i=ids.indexOf(id),l=get(id),ok=st.read.includes(id),count=ks(id).filter(key=>isRight(pool[key],st.answers[key])).length;
 return `<div class="lessonrow"><div class="rowicon ${ok?'done':''}">${ok?I('check'):glyphs[i]}</div><div class="spacer"><h3>${a('learn/'+id,l.title,'')}</h3><small>${times[i]} 分钟 · ${secs[i]} ${count?' · 已答对 '+count+'/4':graphs.includes(id)?' · 交互图解':''}</small></div><div class="flex">${b(`start('${id}')`,'小测','link')}${a('learn/'+id,`${ok?'回顾':'精讲'} ${I('right')}`,'btn sm')}</div></div>`
 }).join('')}</section>
 <div class="spread wrap gap">${a('guide',I('book')+' 课程对照与两小时快练')}${a('exam',I('clock')+' 90 分钟模考')}</div>`
}
function home(){
 let n=st.read.length,d=st.sessions.diag;
 main.innerHTML=`<section class="hero"><div><div class="eyebrow">深圳大学 · 高等数学 A(1)</div><h1>高数<span class="stroke">期末速通</span></h1><p>三天复习六章。先判断用哪种方法，再动笔算。</p><div class="flex actions">${b("start('diag')",(!d?'开始 12 题摸底':d.done?'查看摸底报告':'继续摸底')+' '+I('arrow'),'btn orange')}${a(st.last?'learn/'+st.last:'hand',(st.last?'继续上次学习':'直接练大题')+' '+I('up'))}</div></div><div class="art">${art}</div></section>
 <div class="homegrid"><div><div class="spread"><h2>三天复习路线</h2><div class="flex"><span class="small muted">已读专题</span><b class="count">${n} / 12</b>${meter(n,12)}</div></div><div id="day">${dayBlock()}</div></div><div class="stack"><section class="panel quick shadow" id="warm"></section>${b("start('mix')",`<div><b>七个易错点，混合练一遍</b><br><small>初等函数、拐点、伯努利方程等</small></div>${I('arrow')}`,'bridge spread')}${d?.done?report(d):''}</div></div>`;
 warm()
}
function warm(choice){
 let q=extra[7],given=choice!=null;
 $('#warm').innerHTML=`<div class="spread"><h3 class="flex">${I('bolt')}一分钟热身</h3><span class="badge">泰勒展开</span></div><p class="prompt">两个一次项相消，下面的极限是多少？</p><div class="chalk">${tex(q.q.split('$')[1],true)}</div><div class="options half gap">${q.opts.map((opt,i)=>option(i,opt,given,choice,q.a,'warm')).join('')}</div>${given?`<div class="note gap ${choice==q.a?'ok':'bad'}"><b>${choice==q.a?'答对了':'正确选项为 '+letters[q.a]}。</b>${fmt(q.why)}</div><div class="spread gap">${b('warm()','重试','link')}${a('learn/taylor','看泰勒图解 '+I('arrow'))}</div>`:''}`;
 if(given)record('mix7',choice)
}
function learn(l){
 let id=l.id,i=ids.indexOf(id),isRead=st.read.includes(id),plotHere=graphs.includes(id);
 st.last=id;st.day=Math.floor(i/4);save();
 main.innerHTML=`<div class="spread mb wrap">${a('home',I('back')+' 复习路线')}<div class="flex">${b(`start('${id}')`,'4 题小测','btn sm')}${a('hand/'+id+'_0','练大题 '+I('pen'),'btn sm primary')}</div></div>
 <div class="learn"><div class="panel side"><h4>专题目录</h4>${ids.map((k,j)=>a('learn/'+k,`<span class="mono">${st.read.includes(k)?'✓':num(j)}</span>${nameOf(k)}`,k==id?'active':'')).join('')}<div class="divider"></div>${b("start('all')","综合练习 · 48 题","btn sm")}</div>
 <article class="panel article"><div class="eyebrow">第 ${i+1} 讲　·　${times[i]} 分钟</div><h1 class="tinygap">${l.title}</h1><p>${fmt(l.goal)}</p><div class="spread wrap">${a('guide',I('book')+' UOOC '+secs[i]+' · '+chapters[+secs[i][0]-1])}${plotHere?b("document.querySelector('.graphbox').scrollIntoView({block:'center'})",I('chart')+' 看图解','link'):''}</div><div class="divider gap"></div>
 ${l.steps.map((v,j)=>`<section><h2><span class="numtag">${num(j)}</span>${fmt(v.title)}</h2><p>${fmt(v.text)}</p>${equation(v.math)}${v.note?`<div class="note">${fmt(v.note)}</div>`:''}</section>${plotHere&&j==({diff:0,shape:1,taylor:1,def:0,ode1:l.steps.length-1}[id])?'<div class="graphbox mb"></div>':''}`).join('')}
 <div class="spread wrap gap">${b(`markRead('${id}')`,isRead?'✓ 已读完':'标记已读','link','id="mark"')}<div class="flex">${b(`start('${id}')`,'4 题小测')}${a('hand/'+id+'_0','练两道大题 '+I('arrow'),'btn primary')}</div></div>
 ${i<11?`<div class="gap right">${a('learn/'+ids[i+1],'下一讲 · '+names[i+1]+' '+I('arrow'))}</div>`:''}</article></div>`;
 if(plotHere)window.plot($('.graphbox'),id);
 let x=$('.side .active');if(x) x.parentElement.scrollLeft=x.offsetLeft-30
}
function markRead(id){editSet('read',id,!st.read.includes(id));save();$('#mark').textContent=st.read.includes(id)?'✓ 已读完':'标记已读';$('.side .active .mono').textContent=st.read.includes(id)?'✓':num(ids.indexOf(id))}


const numValue=x=>{
 let s=String(x??'').trim().replace(/[−－]/g,'-').replace(/[／÷]/g,'/').replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248));
 let m=s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)))?$/);
 if(!m)return NaN;
 let den=Number(m[2]??1);return Number.isFinite(den)&&den!==0?Number(m[1])/den:NaN
},
isRight=(q,x)=>q.type==='num'?Math.abs(numValue(q.a)-numValue(x))<1e-6:q.type==='multi'?Array.isArray(x)&&x.join('')===q.a.join(''):x===q.a,
ansTxt=(q,x)=>x==null||x===''?'未作答':q.type=='multi'?x.map(i=>letters[i]).join('、'):q.type=='num'?esc(x):letters[x]+'　'+fmt(q.opts[x]),
qTitle=t=>({diag:'12 题摸底',all:'综合练习',mix:'七个易错点',wrong:'重练错题'})[t]||nameOf(t)+'小测',
keysFor=t=>t=='diag'?ids.map(id=>id+'_0'):t=='mix'?extra.slice(0,7).map((_,i)=>'mix'+i):t=='wrong'?[...st.wrong]:t=='all'?ids.flatMap(ks):ks(t);
function option(i,opt,done,x,ans,fn){
 let has=v=>Array.isArray(v)?v.includes(i):v===i,
 mark=done?(has(ans)?'ok':has(x)?'bad':''):has(x)?'picked':'';
 return `<button type="button" class="opt ${mark}" ${done?'disabled':''} aria-pressed="${!!has(x)}" onclick="${fn}(${i})"><b>${letters[i]}</b><span>${fmt(opt)}</span>${mark=='ok'?I('check'):mark=='bad'?'<strong>×</strong>':''}</button>`
}
function record(k,x){st.answers[k]=x;editSet('wrong',k,!isRight(pool[k],x));save()}
function start(t,fresh=false){
 const old=st.sessions[t],keys=keysFor(t);
 if(!keys.length)return;
 if(!old||fresh||t=='wrong'||(old.done&&t!='diag'))st.sessions[t]={type:t,keys,answers:[],pos:0,done:false};
 save();go('quiz/'+t)
}
function report(s){
 let missed=s.keys.filter((k,i)=>!isRight(pool[k],s.answers[i])),topics=[...new Set(missed.map(k=>pool[k].id))];
 return `<section class="panel stack"><h3>${qTitle(s.type)}　${s.keys.length-missed.length} / ${s.keys.length}</h3><p class="muted">${missed.length?'这轮建议优先复习以下专题，点名称回到讲义。':'全部答对。试试在白纸上完整写出解题过程。'}</p><div class="flex wrap">${topics.length?topics.map(id=>a('learn/'+id,nameOf(id)+' '+I('right'),'pill')).join(''):a('hand','挑一道大题 '+I('arrow'))}</div></section>`
}
function resultText(q,x){
 return `<div class="note ${isRight(q,x)?'ok':'bad'}" role="status"><b>${isRight(q,x)?'回答正确。':'正确答案　'+ansTxt(q,q.a)}</b><div class="tinygap">${fmt(q.why)}</div></div>`
}
function quizPage(){
 let s=st.sessions[arg],k=s.keys[s.pos],q=pool[k],x=s.answers[s.pos],done=x!=null,n=s.keys.length;
 let top=`<div class="spread mb">${a(arg=='wrong'?'miss':get(arg)?'learn/'+arg:'home',I('back')+' 返回')}<b>${qTitle(arg)}</b></div>`;
 if(s.done){
 main.innerHTML=`<div class="narrow stack">${top}${report(s)}<div class="flex wrap">${get(arg)?a('hand/'+arg+'_0','写大题 '+I('arrow'),'btn primary'):a('home','复习路线','btn primary')}${st.wrong.length?b("start('wrong')","重练错题"):''}${arg=='wrong'?'':b(`start('${arg}',true)`,'再做一轮')}</div>
 ${s.keys.map((key,i)=>{let q=pool[key],ok=isRight(q,s.answers[i]);return details(`<span class="${ok?'passed':'failed'}">${i+1}. ${ok?'✓':'×'}</span>　${fmt(q.q)}`,`<div class="stack">${answerReview(q,s.answers[i])}</div>`)}).join('')}</div>`;return
 }
 let numq=q.type=='num',multi=q.type=='multi';
 main.innerHTML=`<div class="narrow">${top}<section class="panel quiz"><div class="stack">
 <div class="spread"><span class="badge">${q.tag||nameOf(q.id)} · ${types[q.type]}</span><div class="flex">${meter(s.pos+(done?1:0),n)}<span class="count">${s.pos+1} / ${n}</span></div></div>
 <div class="prompt">${fmt(q.q)}</div>${numq?`<input class="input" id="number" autocomplete="off" aria-label="数值答案" placeholder="填整数、小数或分数，例如 -2/3" value="${esc(x)}" ${done?'disabled':''}>`:`<div class="options">${q.opts.map((opt,i)=>option(i,opt,done,done?x:chosen,q.a,'answer')).join('')}</div>`}
 ${done?`${resultText(q,x)}<div class="spread">${a('learn/'+q.id,'回看精讲')}${b("nextQ()",(s.pos==n-1?'看结果':'下一题')+' '+I('arrow'),'btn primary')}</div>`:numq||multi?`<div class="spread wrap"><small>${multi?'选全才算答对。':'允许小于 0.000001 的绝对误差。'}</small>${b("answer()", "确认答案","btn primary")}</div>`:'<small>点击选项查看解析，或按 A、B、C、D 作答。回车进入下一题。</small>'}</div></section></div>`;
 if(numq&&!done)$('#number').focus()
}
function answer(i){
 let s=st.sessions[arg],key=s.keys[s.pos],q=pool[key];
 if(s.done||s.answers.length>s.pos)return;
 if(q.type=='multi'){
 if(i!=null){chosen=chosen.includes(i)?chosen.filter(x=>x!=i):[...chosen,i].sort();quizPage();return}
 if(!chosen.length)return toast("请至少选一项");i=chosen
 }else if(q.type=='num'){
 i=$('#number').value.trim();if(!Number.isFinite(numValue(i)))return toast('请填数字或分数，分母不能为零')
 }else if(i==null||i>=q.opts.length)return;
 s.answers.push(i);record(key,i);quizPage()
}
function nextQ(){let s=st.sessions[arg];if(s.pos===s.keys.length-1)s.done=true;else s.pos++;chosen=[];save();quizPage();scrollTo(0,0)}
function answerReview(q,x){
 return `${q.opts?.length?`<div class="options">${q.opts.map((opt,i)=>option(i,opt,true,x,q.a,'answer')).join('')}</div>`:''}<div><b>你的答案</b>　${ansTxt(q,x)}</div>${resultText(q,x)}`
}
function tasksPage(){
 main.innerHTML=head("大题训练","先独立列式。卡住时只展开下一步，最后对照答案自评。",`<div class="flex"><span class="count">已掌握 ${st.ok.filter(k=>!k.startsWith('ex')).length} / 24</span>${meter(st.ok.filter(k=>!k.startsWith('ex')).length,24)}</div>`)+`<div class="two assignments">${lessons.map((l,i)=>`<section class="panel"><div class="spread mb"><h3><span class="numtag">${num(i)}</span>${names[i]}</h3>${a('learn/'+l.id,'精讲 '+I('up'))}</div>${l.tasks.map((t,j)=>{let k=l.id+'_'+j;return a('hand/'+k,`<span class="${st.ok.includes(k)?'passed':''}">${st.ok.includes(k)?'✓':st.flags.includes(k)?'↻':j?'B':'A'}　${fmt(t.title)}</span>${I('right')}`,'spread tasklink')}).join('')}</section>`).join('')}</div>`
}
const draft=(val,action,placeholder='可以在纸上写，也可以在这里记录关键等式、思路和答案。')=>`<textarea class="input draft" aria-label="解题草稿" placeholder="${placeholder}" oninput="${action}" spellcheck="false">${esc(val)}</textarea>`,
stepsHtml=steps=>steps.map((s,j)=>`<div class="proof"><b>${j+1}</b><div>${fmt(s)}</div></div>`).join(''),
finalAns=s=>`<div class="note ok"><b>参考结论</b><div class="tinygap">${fmt(s)}</div></div>`;
function taskPage(k){
 let q=hand[k],j=+k.split('_')[1],id=q.id,full=step===q.steps.length;
 main.innerHTML=`<div class="narrow stack"><div class="spread">${a('hand',I('back')+' 大题训练')}${a('learn/'+id,'复习 '+nameOf(id)+' '+I('up'))}</div>
 <section class="panel stack"><div class="spread wrap"><span class="badge">${k.startsWith('ex')?'模拟题重练':nameOf(id)+(j?' · 第 2 题':' · 第 1 题')}</span><small>${st.ok.includes(k)?'已掌握':st.flags.includes(k)?'待重做':'草稿自动保存'}</small></div>
 <h2>${fmt(q.title)}</h2><div class="problem">${fmt(q.q)}</div>${draft(st.drafts[k],`st.drafts['${k}']=this.value;save()`)}
 <div class="spread wrap">${b("flagTask()",st.flags.includes(k)?'从错题本移出':'加入错题本','link')}${b('taskStep(1)',step?(full?'收起解答':'下一步 '+I('arrow')):'看第一步 '+I('arrow'),'btn primary')}</div></section>
 ${details('提示 · 先想想从哪里下手',fmt(q.hint))}
 <section id="proof" class="panel stack"><div class="spread"><h3>分步解答</h3><span class="count">${step} / ${q.steps.length}</span></div>
 ${step?stepsHtml(q.steps.slice(0,step)):'<p class="muted">每展开一步，先试着推导下一行，再继续。</p>'}
 ${full?finalAns(q.ans):''}
 <div class="spread wrap">${full?b('taskStep(1)','收起解答','link'):b('taskStep(99)','展开全部','link')}${full?`<div class="flex wrap">${b('gradeTask(false)','还需重做')}${b('gradeTask(true)','我已掌握 '+I('check'),'btn primary')}</div>`:b("taskStep(1)",'下一步 '+I('arrow'),'btn primary')}</div></section>
 <div class="spread">${a('miss','查看错题本')}${j===0?a('hand/'+id+'_1','下一道大题 '+I('arrow')):a('hand','选择其他题 '+I('arrow'))}</div></div>`
}
function taskStep(n){let len=hand[arg].steps.length;step=step===len?0:Math.min(len,step+n);taskPage(arg);if(step)$('#proof').scrollIntoView({block:'end'})}
function flagTask(){let add=!st.flags.includes(arg);editSet('flags',arg,add);if(add)editSet('ok',arg,false);save();taskPage(arg);toast(add?'已加入错题本':'已移出错题本')}
function gradeTask(pass){editSet('ok',arg,pass);editSet('flags',arg,!pass);save();taskPage(arg);toast(pass?'已标记掌握':'已加入错题本，下次重做')}
function miss(){
 let bad=st.wrong;
 main.innerHTML=`<div class="narrow stack">${head("错题本",`有 ${bad.length} 道客观题和 ${st.flags.length} 道大题待复习。`,bad.length?b("start('wrong')","重练错题 "+I('arrow'),'btn primary'):b("start('mix')","易错点混合练习"))}
 ${st.flags.map(k=>`<section class="panel spread"><div><small>${nameOf(hand[k].id)} · 大题</small><h3>${fmt(hand[k].title)}</h3></div>${a('hand/'+k,'重做','btn')}</section>`).join('')}
 ${bad.map(k=>{let q=pool[k];return `<section class="panel stack"><div class="spread"><span class="badge">${q.tag||nameOf(q.id)} · ${types[q.type]}</span>${a('learn/'+q.id,'复习精讲 '+I('arrow'))}</div><div class="problem">${fmt(q.q)}</div>${details("查看上次答案与解析",answerReview(q,st.answers[k]))}</section>`}).join('')}
 ${!bad.length&&!st.flags.length?`<section class="panel stack"><h3>暂无待重练题目</h3><p>做错的客观题会自动出现在这里。大题可手动标记，模考大题按评分点自评后，未得满分的也会加入。重练答对或标记掌握即可移出。</p>${a('home','回到复习路线 '+I('arrow'))}</section>`:''}</div>`
}


function sheets(){
 main.innerHTML=head("公式速查","按题型、方法或定理搜索，注意每条公式的使用条件。",`<div class="flex noprint"><input type="search" placeholder="搜换元、余项、曲率…" aria-label="搜索公式" class="input" oninput="filterSheet(this.value)">${b('print()','打印')}</div>`)+`<div class="sheet"></div>`;filterSheet('')
}
function filterSheet(key){
 let k=key.trim().toLowerCase();
 $('.sheet').innerHTML=lessons.map((l,i)=>{
 let rows=l.sheet.filter(r=>(l.title+names[i]+r.join('')).toLowerCase().includes(k));
 return rows.length?`<section class="panel"><div class="spread mb"><h3><span class="numtag">${num(i)}</span>${names[i]}</h3>${a('learn/'+l.id,'精讲 '+I('up'),'link noprint')}</div>${rows.map(([x,y])=>`<div class="entry"><b>${fmt(x)}</b><div>${fmt(y)}</div></div>`).join('')}</section>`:''}).join('')||'<p>没找到相符条目，试试更短的关键词。</p>'
}
function guide(){
 let topics=['先看定义域、复合与反函数。数列先证收敛再求值，无穷小比较看第一个非零项，间断点分别看左右极限。','从差商、复合求导到参数方程，留意高阶导数与微分近似。2.5 还有相关变化率，代入具体数值前先对时间求导。','证明题要写清定理的前提。3.8 曲率也有单独的作业，拐点必须检查两侧凹凸性。','课堂先定积分后不定积分。复习时先练找原函数，再练上下限变化、积分近似和反常积分。','用元素法确定小条的宽、高和距离。几何部分练面积、体积与弧长，物理部分练变力做功和液体侧压力。','6.2.2 一阶齐次和 6.3.2 伯努利是单独的闯关主题。6.6、6.7 对应常系数方程。6.8 数值法和 6.9 建模作为拓展。'];
 main.innerHTML=`<div class="narrow stack">${a("home",I("back")+" 复习路线")}${head('只剩两小时，先做什么','每一段都留几分钟，把错的那一步关掉答案再写一遍。')}
 <section class="panel stack">${[['10','做 12 题摸底，记下卡住的题型。',b("start('diag')",'去摸底','link')],['20','极限的等价代换与泰勒抵消。',a('hand/taylor_0','练极限')],['20','中值定理构造与证明书写。',a('hand/mvt_1','练证明')],['25','换元、分部、变限积分。',a('hand/anti_1','练积分')],['15','画小条，确定积分方向和半径。',a('hand/area_0','练应用')],['20','一阶积分因子、二阶重根与共振。',a('hand/ode2_0','练方程')],['10','回到错题或扫一遍容易忘的公式。',a('sheet','看公式')]].map(([n,s,u])=>`<div class="flex"><strong class="numtag noshrink">${n}′</strong><div class="spacer">${s}</div><span class="noshrink">${u}</span></div>`).join('')}</section>
 <h2 class="gap">课程对照</h2><section class="note">深圳大学 2026 年秋季《高等数学 A(1)》。核对了 UOOC 六章目录、课程文档、公告和考核清单。页面显示 90 个测验、33 份作业，第十七周安排总结复习。未见正式期末试卷与具体题型配分。本站训练题、时间和分值均为复习设计。</section>
 ${chapters.map((x,i)=>`<section class="panel stack"><h3><span class="numtag">${num(i)}</span>${x}</h3><p>${topics[i]}</p><div class="flex wrap">${lessons.filter((l,j)=>Number(secs[j][0])==i+1).map(l=>a('learn/'+l.id,nameOf(l.id)+' '+I('right'),'pill')).join('')}</div></section>`).join('')}
 <div class="panel stack"><h3>回到优课在线</h3><div class="flex wrap">${[['notice','公告'],['document','课程文档'],['assessment','测验与作业']].map(([k,t])=>`<a class="btn sm" href="https://www.uooc.net.cn/home/course/new/2050667701#/${k}" target="_blank" rel="noreferrer">${t} ${I('up')}</a>`).join('')}</div><small>课程资料需登录优课在线。使用自习室账号可单独同步高数进度。公式由网页内嵌的 KaTeX 排版。</small></div></div>`
}
const active=()=>!!st.exam&&!st.exam.end,mins=90;
const validPos=n=>Number.isInteger(n)&&n>=0&&n<exam.length?n:0,
objScore=()=>exam.slice(0,10).reduce((n,q,i)=>n+4*Number(isRight(q,st.exam.ans[i])),0),
rubScore=i=>exam[i].rubric.reduce((n,r,j)=>n+(st.exam.grades[i]?.includes(j)?r[1]:0),0),
longScore=()=>exam.slice(10).reduce((n,_,j)=>n+rubScore(j+10),0),
assessed=()=>Object.keys(st.exam.grades).length,
filled=(v)=>v!=null&&String(v).trim()!=='',
nFilled=()=>Object.values(st.exam.ans).filter(filled).length;
function startExam(timed=true){
 const init=()=>{for(let k of Object.keys(pool).filter(x=>x.startsWith('ex'))){editSet('wrong',k,false);delete st.answers[k]}
 for(let k of Object.keys(hand).filter(x=>x.startsWith('ex'))){editSet('flags',k,false);editSet('ok',k,false);delete st.drafts[k]}
 st.exam={pos:0,start:Date.now(),timed,ans:{},grades:{}};save();go('test/0')};
 if(st.exam)confirmDo("重新练习同一份试卷","将替换上次模考的答案、评分和这份试卷的错题记录。专题练习的进度会保留。",init,'重新开始');
 else init()
}
function tick(){
 if(!active())return;
 let d=st.exam,secsLeft=Math.ceil((d.start+mins*60000-Date.now())/1000);
 if(d.timed&&secsLeft<=0){finishNow(true);return}
 let s=d.timed?[Math.floor(secsLeft/60),secsLeft%60].map(x=>('0'+x).slice(-2)).join(':'):'不限时';
 document.querySelectorAll('.clock').forEach(e=>{e.textContent=s;if(d.timed&&secsLeft<300)e.classList.add('failed')})
}
function finishNow(auto=false){
 if(!active())return;
 if($('dialog').open)$('dialog').close();
 let d=st.exam;d.end=Date.now();d.timeout=auto;
 exam.slice(0,10).forEach((q,i)=>{st.answers['ex'+i]=d.ans[i]??null;editSet('wrong','ex'+i,!isRight(q,d.ans[i]))});
 save();if(['test','exam'].includes(route))go('exam');else render();
 if(auto)toast('模考已到时，已记录作答。')
}
function askFinish(){
 confirmDo('完成本次模考',`已填写 ${nFilled()} / 16 题。结束后按当前答案判客观题，未答的计零分。大题可对照得分点自评。`,()=>finishNow(),'结束并核对')
}
function examGrid(sel,reviewMode){
 let d=st.exam;
 return `<div class="tiles">${exam.map((q,i)=>{
 let state=reviewMode?(i<10?(isRight(q,d.ans[i])?'ok':'bad'):d.grades[i]?(rubScore(i)==10?'ok':'bad'):''):(filled(d.ans[i])?'ok':'');
 return a((reviewMode?'review/':'test/')+i,num(i),`tile ${state} ${i===sel?'selected':''}`)
 }).join('')}</div>`
}
function examPage(){
 let d=st.exam,on=active(),end=!!d?.end;
 main.innerHTML=`<div class="narrow stack">${head('高数 A(1) 模拟卷','原创自测 · 16 题 · 100 分 · 建议 90 分钟')}
 <section class="panel stack">
 ${end?`<div class="spread wrap"><h2>${d.timeout?'已到时':'已结束'} · ${assessed()==6?'总分':'当前得分'}</h2><span class="score">${objScore()+longScore()} / 100</span></div>
 <div class="note">客观题 ${objScore()} / 40　·　大题自评 ${longScore()} / 60<br>已自评 ${assessed()} / 6 道大题。${assessed()<6?'尚未自评的题暂按 0 分显示。':'如需调整，可再次打开各题。'}</div>
 <div class="flex wrap">${a('review/'+(exam.findIndex((_,i)=>i>=10&&!d.grades[i])<0?10:exam.findIndex((_,i)=>i>=10&&!d.grades[i])),'核对大题 '+I('arrow'),'btn primary')}${a('review/0','查看全部解析','btn')}</div>
 ${examGrid(-1,true)}<small>绿色为答对或满分，橙色为失分，白色为待自评。</small>`:on?`<div class="spread"><h2>已填 ${nFilled()} / 16</h2><span class="clock ticker"></span></div>${examGrid(-1,false)}<div class="flex">${a('test/'+d.pos,'继续模考 '+I('arrow'),'btn primary')}${b("askFinish()","结束模考")}</div>`:`<h2>准备好纸笔，再开始</h2><p>建议先用 30 分钟做完选择和填空，再给每道解答题留 10 分钟。可以把长过程写在纸上，在网页里只记关键等式。</p>`}
 ${on?'':`<div class="flex wrap">${b('startExam(true)',(end?'重新计时':'开始 90 分钟模考')+' '+I('arrow'),'btn orange')}${b('startExam(false)','不限时练习')}</div>`}
 <small>计时模式切换页面或关闭网页也不停表，到时按已保存答案结算。不限时模式适合纸质卷做完后录入答案。登录后成绩会自动同步。</small></section>
 <section class="panel stack">${[['01 – 06','单项选择','6 × 4 分'],['07 – 10','数值填空','4 × 4 分'],['11 – 16','计算与证明','6 × 10 分']].map(([i,k,v])=>`<div class="spread"><b><span class="numtag">${i}</span>${k}</b><span>${v}</span></div>`).join('')}</section>
 <div class="note">选择题与填空题自动判分。数值可填整数、分数或小数，绝对误差须小于 0.000001。大题要自己核对步骤，网页不会自动判定推导过程是否正确。</div></div>`
}
function testPage(n){
 if(!active())return examPage();
 let i=validPos(n),d=st.exam,q=exam[i],x=d.ans[i];d.pos=i;save();
 main.innerHTML=`<div class="narrow stack"><div class="spread">${a('exam',I('back')+' 模考总览')}<span class="clock ticker"></span>${b('askFinish()','结束模考','btn sm')}</div>
 <section class="panel stack"><div class="spread"><div class="badge">第 ${i+1} 题 · ${types[q.type]} · ${i<10?4:10} 分</div><span class="count" id="filled">${nFilled()} / 16 已填</span></div>
 <div class="problem">${fmt(q.q)}</div>
 ${i<6?`<div class="options">${q.opts.map((opt,j)=>option(j,opt,false,x,null,'examAnswer')).join('')}</div>`:i<10?`<input class="input" placeholder="整数、分数或小数" aria-label="数值答案" value="${esc(x)}" oninput="examAnswer(this.value)"><small class="failed" id="invalid"></small>`:draft(x,'examAnswer(this.value)','在纸上作答或写下推导。结束后按评分点核对。')}
 <div class="spread">${i?a('test/'+(i-1),'上一题','btn'):'<span></span>'}${i<15?a('test/'+(i+1),'下一题 '+I('arrow'),'btn primary'):b('askFinish()','结束并核对','btn primary')}</div></section>
 <section class="panel stack"><h4>答题卡</h4><div id="answerCard">${examGrid(i,false)}</div><small>绿色表示已填写。点击题号可以检查和修改。</small></section></div>`
}
function examAnswer(x){
 if(!active())return;let d=st.exam,i=d.pos;d.ans[i]=x;save();
 if(i<6)testPage(i);else{$('#answerCard').innerHTML=examGrid(i,false);$('#filled').textContent=nFilled()+' / 16 已填';if($('#invalid'))$('#invalid').textContent=filled(x)&&!Number.isFinite(numValue(x))?'格式无法识别。请写成 3、-2/3 或 0.25 这样的数值。':''}
}
function evaluateStep(j){
 let d=st.exam,i=validPos(+arg),arr=d.grades[i]||[];
 d.grades[i]=j<0?[]:arr.includes(j)?arr.filter(v=>v!==j):arr.concat(j);
 editSet('flags','ex'+i,rubScore(i)<10);editSet('ok','ex'+i,rubScore(i)==10);
 save();review(i)
}
function review(n){
 let i=validPos(n),d=st.exam,q=exam[i],x=d.ans[i];
 main.innerHTML=`<div class="narrow stack"><div class="spread">${a('exam',I('back')+' 模考成绩')}${a('learn/'+q.id,nameOf(q.id)+' 精讲 '+I('up'))}</div>${examGrid(i,true)}
 <section class="panel stack"><div class="spread"><span class="badge">第 ${i+1} 题 · ${types[q.type]}</span><strong>${i<10?(isRight(q,x)?4:0)+' / 4 分':d.grades[i]?rubScore(i)+' / 10 分':'待自评'}</strong></div>
 <div class="problem">${fmt(q.q)}</div>${i<10?answerReview(q,x):`<div class="note"><b>你的记录</b><p style="white-space:pre-wrap">${esc(x||'未填写。可对照纸面过程自评。')}</p></div>${stepsHtml(q.steps)}${finalAns(q.a)}
 <div class="spread wrap"><h3>勾选写对的步骤</h3>${b('evaluateStep(-1)','本题记 0 分','link')}</div><div>${q.rubric.map(([text,pt],j)=>`<label class="rubric"><input type="checkbox" onchange="evaluateStep(${j})" ${d.grades[i]?.includes(j)?'checked':''}><span class="spacer">${fmt(text)}</span><b>${pt} 分</b></label>`).join('')}</div>
 <div class="spread"><small>每次勾选后自动保存</small><b>已得 ${rubScore(i)} / 10 分</b></div>`}
 <div class="spread">${i?a('review/'+(i-1),'上一题','btn'):'<span></span>'}${i<15?a('review/'+(i+1),'下一题 '+I('arrow'),'btn primary'):a('exam','返回成绩','btn primary')}</div></section></div>`
}
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||$('dialog').open)return;
 if(route=='quiz'&&st.sessions[arg]&&!st.sessions[arg].done){
 let s=st.sessions[arg],q=pool[s.keys[s.pos]],n=letters.indexOf(e.key.toUpperCase());
 if(e.key=='Enter'&&(s.answers.length>s.pos||q.type=='num'||q.type=='multi')){e.preventDefault();if(s.answers.length>s.pos)nextQ();else answer()}
 else if(n>=0&&q.type!='num'){e.preventDefault();answer(n)}
 }
});
