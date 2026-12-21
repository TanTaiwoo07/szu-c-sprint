'use strict';
// Same cloud transport as C. All state handling below belongs to the current math course.
let mathReady=false;
const safeProgress=mathRules.clean;
const dateText=n=>n?new Date(n).toLocaleString('zh-CN',{hour12:false}):'尚无学习记录';
function loadProgress(){
  st=safeProgress({});
  try{const stored=localStorage.getItem(key);if(stored)st=safeProgress(JSON.parse(stored))}
  catch{persist=false}
  mathReady=true
}
function save(){
  if(!mathReady||studyCloud.silent())return;
  st.savedAt=Date.now();
  if(studyCloud.signed()){studyCloud.changed();return}
  try{localStorage.setItem(key,JSON.stringify(st));persist=true}
  catch{persist=false;toast('无法保存在本机，请检查浏览器存储空间。')}
}
function refreshMathView(){
  if($('dialog').open)return;
  const y=scrollY,el=document.activeElement,field=el?.matches('textarea,input')?el:null;
  const fields=[...main.querySelectorAll('textarea,input')],i=fields.indexOf(field);
  const a=field?.selectionStart,z=field?.selectionEnd;
  const opened=[...main.querySelectorAll('details')].map(d=>d.open);
  render();
  main.querySelectorAll('details').forEach((d,n)=>{if(opened[n])d.open=true});
  const next=main.querySelectorAll('textarea,input')[i];
  if(next&&next.tagName===field?.tagName){
    next.focus({preventScroll:true});
    if(a!=null&&next.selectionStart!=null)next.setSelectionRange(a,z)
  }
  scrollTo(0,y)
}
function mathLatest(){
  if(!st.resume||!mathRules.valid(st.resume))return '';
  let title=mathRules.describe(st.resume);
  const q=st.resume==='q'?st.session:st.resume.startsWith('quiz/')?st.sessions?.[st.resume.slice(5)]:null;
  if(q)title+=' · '+(q.done?'报告':'第 '+(q.pos+1)+' / '+q.keys.length+' 题');
  return `<div class="math-resume"><div><small>上次学到</small><b>${esc(title)}</b></div>${b('go(st.resume)','继续学习 '+I('arrow'),'btn sm primary')}</div>`
}
function mathAfter(){
  const path=location.hash.slice(1);
  if(route==='home'||!route)main.querySelector('.hero')?.insertAdjacentHTML('afterend',mathLatest());
  else if(!studyCloud.silent()&&path!==st.resume&&mathRules.valid(path)&&
    !(['sheet','guide','miss'].includes(route)&&st.resume)&&
    (route!=='q'||st.session)&&(route!=='quiz'||st.sessions?.[arg])){
    st.resume=path;save()
  }
  studyCloud.header()
}
function mathProgress(){
  const calc=courseNav.course==='calc';
  const numbers=[
    ['已读专题',(calc?st.read:Object.values(st.read).filter(Boolean)).length+' / '+ids.length],
    ['已答小测',Object.keys(st.answers).filter(k=>!calc||ids.some(id=>k.startsWith(id+'_'))).length+' / '+ids.length*4],
    calc?['掌握大题',st.ok.filter(k=>!k.startsWith('ex')).length+' / 24']:['掌握真题',Object.values(st.past.marks).filter(v=>v==='ok').length+' / '+Past.all.length]
  ];
  const files=[['cheatsheet','考前速查'],['mock','模拟卷']];
  if(!calc)files.push(['practice','真题六题对练']);
  main.innerHTML=`<div class="narrow stack">${a('home',I('back')+' 复习路线')}
    ${head('学习进度',studyCloud.signed()?'在其他电脑上登录同一账号即可继续。':persist?'访客进度保存在本浏览器 · '+dateText(st.savedAt):'浏览器未能保存访客进度。')}
    ${courseNav.tabs()}${studyCloud.card()}${mathLatest()}
    <section class="panel stack"><div class="course-metrics">${numbers.map(([caption,num])=>`<div><small>${caption}</small><b>${num}</b></div>`).join('')}</div>
    <div class="flex wrap">${a('miss','错题本 '+I('right'),'btn sm')}${a('exam',active()?'返回模考':'模拟考试','btn sm')}${a(calc?'hand':'past',calc?'大题训练':'历年真题','btn sm')}</div></section>
    ${studyCloud.conflicts()}
    <section class="panel stack"><h3>纸质复习资料</h3><div class="pdf-list">${files.map(([f,t])=>`<a class="link" target="_blank" rel="noopener" href="./${f}.pdf">${t} PDF ↗</a>`).join('')}</div></section></div>`;
}
// Three-way merge across independent exercises. A quiz attempt stays atomic.
function mergeStudy(base,local,remote){
  if(!remote)return local;
  const v=base||safeProgress({}),l=local,r=remote;
  const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
  const choose=(b,x,y)=>same(x,b)?y:x;
  const extra=[];
  function byKey(b={},x={},y={},kind=''){
    const map={};
    for(const k of new Set([...Object.keys(x),...Object.keys(y)])){
      const val=choose(b[k],x[k],y[k]);
      if(val!==undefined)map[k]=val;
      if(kind&&y[k]!=null&&!same(val,y[k])&&!same(y[k],b[k])){
        const code=kind==='计算练习'?y[k].raw.join('  '):y[k];
        if(code)extra.push({id:kind+' · '+k,code})
      }
    }
    return map
  }
  const flags=(b,x,y)=>[...new Set([...x,...y])].filter(k=>choose(b.includes(k),x.includes(k),y.includes(k)));
  const out={...l};
  for(const field of ['day','resume','last','latest','session','check','exam']){
    if(field in l)out[field]=choose(v[field],l[field],r[field])
  }
  if(l.exam&&r.exam&&l.exam.start===r.exam.start&&v.exam?.start===l.exam.start){
    const b=v.exam,x=l.exam,y=r.exam;
    const e=out.exam={...((!x.end&&y.end)?y:x)};
    if(x.ans){
      e.ans=byKey(b.ans,x.ans,y.ans);
      e.grades=byKey(b.grades,x.grades,y.grades);
    }else{
      for(const f of ['texts','marks','answers'])e[f]=x[f].map((val,i)=>choose(b[f][i],val,y[f][i]));
      e.flag=Array.from({length:Math.max(x.flag.length,y.flag.length)},(_,i)=>choose(b.flag[i],x.flag[i],y.flag[i]));
    }
  }
  out.answers=byKey(v.answers,l.answers,r.answers);
  out.wrong=flags(v.wrong,l.wrong,r.wrong);
  if(courseNav.course==='calc'){
    for(const f of ['ok','flags','read'])out[f]=flags(v[f],l[f],r[f]);
    out.drafts=byKey(v.drafts,l.drafts,r.drafts,'高数大题');
    out.sessions=byKey(v.sessions,l.sessions,r.sessions)
  }else{
    for(const f of ['seeds','fail','read'])out[f]=byKey(v[f],l[f],r[f]);
    out.drill=byKey(v.drill,l.drill,r.drill,'计算练习');
    out.notes=byKey(v.notes,l.notes,r.notes,'例题笔记');
    const recent=choose(v.past.last,l.past.last,r.past.last)===r.past.last?r.past:l.past;
    out.past={...recent,
      marks:byKey(v.past.marks,l.past.marks,r.past.marks),
      notes:byKey(v.past.notes,l.past.notes,r.past.notes,'真题笔记')}
  }
  out.savedAt=Math.max(l.savedAt,r.savedAt);
  out.alternates=[...extra,...l.alternates,...r.alternates].filter((item,i,a)=>a.findIndex(o=>same(item,o))===i).slice(0,20);
  return safeProgress(out)
}
studyCloud.init().then(()=>setInterval(tick,1000));
