const $=s=>document.querySelector(s), main=$('main'), ids=lessons.map(x=>x.id), lesson=id=>lessons[ids.indexOf(id)], letters='ABCD',
short=['行列式与逆序数','行列式的化简','矩阵与运算','求逆与分块','初等变换与秩','方程组解的判定','线性相关性','秩、基与维数','方程组解的结构','内积与正交化','特征值与特征向量','相似与对角化','对称矩阵对角化'],
unit=['1.1 – 1.3','1.4 – 1.5','2.1 – 2.2','2.3 – 2.5','3.1 – 3.2','3.3','4.1 – 4.2','4.3 – 4.4','4.4','5.1','5.2','5.3','5.4'],
wk=['5','6','7','8','9','10','11–12','12–13','14','15','15–16','17','17'],
mins=[18,25,18,30,20,25,20,20,25,25,20,25,25],
icons=['|A|','A_{ij}','AB','A^{-1}','r(A)','A\\boldsymbol x','\\sum','\\dim','\\eta','\\bot','\\lambda','P^{-1}','Q^T'],
days=[ids.slice(0,4),ids.slice(4,9),ids.slice(9)],
chapters=['行列式与矩阵','秩与方程组','特征值与正交'],
labNames=['行消元','线性变换','施密特正交化','重根对角化'],labKeys=['row','map','gs','repeat'],
labFor=[1,0,1,0,0,0,1,0,0,2,3,3,3],
label=k=>short[ids.indexOf(k)],idx=k=>ids.indexOf(k),num=i=>String(i+1).padStart(2,'0'),
esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),
K=(m,displayMode=false)=>m?katex.renderToString(m,{throwOnError:true,displayMode,strict:false,trust:false,output:'htmlAndMathml'}):'',
fmt=v=>String(v??'').split('$').map((t,i)=>i%2?`<span class="inline">${K(t)}</span>`:esc(t).replaceAll('\n','<br>')).join(''),
eq=m=>m?`<div class="equation">${K(m,true)}</div>`:'',
a=(url,text,cls="link")=>`<a class="${cls}" href="#${url}">${text}</a>`,
b=(onclick,text,cls="btn")=>`<button type="button" class="${cls}" onclick="${esc(onclick)}">${text}</button>`,
meter=(x,n)=>`<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${x}"><i style="width:${x/n*100}%"></i></div>`,
details=(title,body,open=false)=>`<details ${open?'open':''}><summary>${title}</summary><div>${body}</div></details>`,
head=(title,desc,more='')=>`<div class="spread wrap subhead"><div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>${more}</div>`;
const key='szu-la-sprint-v1';
let st={day:0,answers:{},wrong:[],read:{},seeds:{},drill:{},fail:{},check:null,exam:null,latest:null},persist=true,route,arg,toastTid;
function toast(msg){let n=$('#toast');n.textContent=msg;n.hidden=false;clearTimeout(toastTid);toastTid=setTimeout(()=>n.hidden=true,2600)}
function go(s){if(location.hash=='#'+s)render();else location.hash=s}
function confirmDo(title,body,action,yes='确定'){
 let d=$('dialog');d.innerHTML=`<h2>${title}</h2><p class="gap mb">${body}</p><div class="flex"><span class="spacer"></span>${b("document.querySelector('dialog').close()","取消")}<button class="btn primary" id="agree">${yes}</button></div>`;$('#agree').onclick=()=>{d.close();action()};d.showModal()
}
function render(){
 if(!mathReady)return;
 [route,arg]=location.hash.slice(1).split('/');route=route||'home';
 const act={past:'past',learn:'learn',practice:'learn',example:'learn',exam:'exam',review:'exam',miss:'miss',sheet:'sheet',q:'learn',lab:'lab'}[route]||'home';
 $('nav').innerHTML=[['home','复习路线'],['learn','专题精讲'],['past','历年真题'],['lab','推演实验室'],['exam','闭卷模考'],['miss','错题本'],['sheet','公式速查']].map(([k,v])=>a(k,v,k==act?'active':'')).join('');
 $('.bar .status').innerHTML=active()&&route!='exam'?a('exam',I('clock')+'<span class="time"></span>'):'';
 let id=ids.includes(arg)?arg:(ids.includes(st.latest)?st.latest:ids[0]);
 if(route==='progress')mathProgress();else if(route==='past')Past.view(arg);else if(route==='learn')learn(id);else if(route==='example')example(id);else if(route==='practice')practice(id);
 else if(route==='lab')lab(labKeys.includes(arg)?arg:'row');
 else if(route==='q'&&st.session)quizPage();else if(route==='sheet')sheet();else if(route==='exam')examPage();else if(route==='review')reviewSolutions();
 else if(route==='guide')guide();else if(route==='miss')miss();else home();
 mathAfter();scrollTo(0,0);tick()
}
function day(d){st.day=d;save();$('#day').innerHTML=dayBlock()}
function row(id){
 let i=idx(id),count=quiz[id].filter((q,j)=>st.answers[id+j]===q.a).length;
 return `<div class="lessonrow"><div class="rowicon ${st.read[id]?'done':''}">${st.read[id]?I('check'):K(icons[i])}</div><div class="spacer"><h3>${a('learn/'+id,short[i],'')}</h3><small>${unit[i]} · ${mins[i]} 分钟 · ${count?`小测 ${count}/4`:`第 ${wk[i]} 周`}</small></div><div class="flex">${a('practice/'+id,'计算练习')}${a('learn/'+id,`${st.read[id]?'回顾':'精讲'} ${I('right')}`,'btn sm')}</div></div>`
}
function dayBlock(){
 const d=st.day;
 return `<div class="days">${chapters.map((n,i)=>b('day('+i+')',`<span class="mono">DAY 0${i+1}</span><span>${n}</span>`,d==i?'active':'')).join('')}</div>
 <div class="panel rows shadow">${days[d].map(row).join('')}</div>
 <div class="spread wrap gap">${a('guide',I('book')+' 教学计划对照表')}${b(`start('day${d}')`, `第 ${d+1} 天专题测验 ${I('arrow')}`,'link')}</div>
 <div class="note gap">${['先辨认矩阵乘积的尺寸，再算数值。化行列式时，在每一步旁边写清交换了几次、提出了什么因子。','把行化简当作今天的主线。对同一个阶梯形，分别读出主元列、秩、自由变量与基础解系。','先练一般矩阵的判定，再练实对称矩阵的正交对角化。做完这四讲，留出 90 分钟闭卷自测。'][d]}</div>`
}
let warmAnswer;
function home(){
 let n=ids.filter(id=>st.read[id]).length,d=st.check;
 main.innerHTML=`<section class="hero"><div><div class="eyebrow">深圳大学 · 同济第七版</div><h1>线性代数<span class="stroke">期末速通</span></h1><p>按教学周进度表复习，从行列式到正交对角化。</p><div class="flex actions">${b("start('check')",(!d?'开始 13 题摸底':d.done?'查看摸底报告':'继续摸底')+' '+I('arrow'),'btn orange')}${a(st.latest?'learn/'+st.latest:'lab/row',(st.latest?'继续上次精讲':'试试行消元')+' '+I('up'))}</div></div><div class="art">${art}</div></section>
 <div class="homegrid"><div><div class="spread"><h2>三天复习路线</h2><div class="flex"><span class="small muted">已读专题</span><b class="count">${n} / 13</b>${meter(n,13)}</div></div><div id="day">${dayBlock()}</div></div><div class="stack">${Past.entry()}<section class="panel quick shadow" id="warm"></section><a class="bridge spread" href="#lab/map"><div><b>矩阵把平面变成了什么？</b><br><small>拖动向量，观察面积和方向的变化</small></div>${I('arrow')}</a>${d?.done?report():''}<a class="panel spread examcard" href="#exam"><div><b>期末综合模拟卷</b><br><small>90 分钟 · 100 分 · 原创自测</small></div>${I('clock')}</a></div></div>`;
 warm(warmAnswer)
}
function warm(choice){
 warmAnswer=choice;let v=choice!=null;
 $('#warm').innerHTML=`<div class="spread"><h3 class="flex">${I('bolt')}一分钟热身</h3><span class="badge">重根判定</span></div><p class="prompt">这两个矩阵的特征值都是二重根 2。哪个可以对角化？</p><div class="board">${eq(String.raw`A=\begin{pmatrix}2&1\\0&2\end{pmatrix}\quad B=\begin{pmatrix}2&0\\0&2\end{pmatrix}`)}</div><div class="options half gap">${['只有 $A$','只有 $B$','都可以','都不可以'].map((opt,i)=>option(i,opt,v,choice,1,'warm')).join('')}</div>${v?`<div class="note gap ${choice==1?'ok':'bad'}"><b>${choice==1?'答对了':'只有 B 可以'}。</b>${fmt('解 $(A-2I)x=0$ 只能得到一个独立方向，而 $B=2I$ 有两个线性无关的特征向量。重根时要数特征空间的维数。')}</div><div class="spread gap">${b('warm()','重试','link')}${a('lab/repeat','调参数验证 '+I('arrow'))}</div>`:''}`
}
function subBar(id){
 return `<div class="spread wrap mb">${a('home',I('back')+' 复习路线')}<div class="tabs">${[['learn','精讲'],['example','大题拆解'],['practice','计算练习']].map(([k,v])=>a(k+'/'+id,v,k===route?'active':'')).join('')}${b(`start('${id}')`,'4 题小测','testTab')}</div></div>`
}
function sidebar(id){
 return `<div class="panel side"><h4>专题目录</h4>${ids.map((k,j)=>a('learn/'+k,`<span class="mono">${st.read[k]?'✓':num(j)}</span>${label(k)}`,k==id?'active':'')).join('')}<div class="divider"></div>${b("start('all')","练全部 52 题","btn sm")}</div>`
}
function alignSide(){let x=$('.side .active');if(x){x.parentElement.scrollLeft=x.offsetLeft-23;x.parentElement.scrollTop=x.offsetTop-150}}
function mark(id){st.read[id]=!st.read[id];save();let pos=scrollY;learn(id);scrollTo(0,pos)}
function learn(id){
 st.latest=id;st.day=days.findIndex(d=>d.includes(id));save();
 let l=lesson(id),i=idx(id),j=labFor[i];
 main.innerHTML=`${subBar(id)}<div class="learn">${sidebar(id)}
 <article class="panel article"><div class="eyebrow">第 ${wk[i]} 周　·　${unit[i]}　/　${mins[i]} 分钟</div><h1 class="tinygap">${esc(l.title)}</h1><p>${fmt(l.goal)}</p>
 <div class="flex wrap mb">${a('example/'+id,'直接看大题 '+I('arrow'),'pill')}${a('lab/'+labKeys[j],'动手推演 · '+labNames[j]+' '+I('up'),'pill')}${Past.related(id)}</div>
 ${l.steps.map((v,j)=>`<section class="divider"><h2><span class="numtag">${num(j)}</span>${fmt(v.title)}</h2><p>${fmt(v.text)}</p>${eq(v.math)}${v.note?`<div class="note">${fmt(v.note)}</div>`:''}</section>`).join('')}
 <div class="spread wrap gap">${b(`mark('${id}')`,st.read[id]?'✓ 已读完，点击撤销':'标记已读','link')}<div class="flex">${b(`start('${id}')`,'4 题自测')}${a('example/'+id,'大题拆解 '+I('arrow'),'btn primary')}</div></div>
 <div class="divider gap"></div><div class="spread gap">${i?a('learn/'+ids[i-1],I('back')+' 上一讲'):'<span></span>'}${i<12?a('learn/'+ids[i+1],'下一讲 · '+short[i+1]+I('arrow')):a('exam','开始模考 '+I('arrow'))}</div></article></div>`;
 alignSide()
}
function example(id){
 const x=lesson(id).example;st.latest=id;st.day=days.findIndex(d=>d.includes(id));save();
 main.innerHTML=`${subBar(id)}<div class="learn">${sidebar(id)}<article class="panel article"><div class="eyebrow">${label(id)} · 大题拆解</div><h1 class="tinygap">先在纸上试一遍</h1><p class="question">${fmt(x.q)}</p>
 ${details("展开草稿区",`<textarea aria-label="大题草稿" placeholder="写下你的思路，或只记录卡住的步骤。登录后自动同步草稿。" rows="5" class="input" oninput="st.notes['${id}']=this.value;save()">${esc(st.notes[id]||'')}</textarea>`)}
 <div class="spread wrap gap"><b>解题步骤</b>${b(`unfold('${id}',${x.steps.length})`,'全部展开','link')}</div><div id="steps"></div></article></div>`;unfold(id,0);alignSide()
}
function unfold(id,n){
 const v=lesson(id).example,m=v.steps.length;
 $('#steps').innerHTML=`<div class="tinygap mb">${meter(n,m)}</div>${v.steps.slice(0,n).map(([title,txt,math],i)=>`<section class="divider"><h2><span class="numtag">${num(i)}</span>${fmt(title)}</h2><p>${fmt(txt)}</p>${eq(math)}</section>`).join('')}
 ${n<m?`<div class="note mb">下一步　${fmt(v.steps[n][0])}</div>`:`<div class="note ok mb"><b>结论　</b>${fmt(v.answer)}</div>`}
 <div class="spread wrap">${n?b(`unfold('${id}',${n-1})`,I('back')+' 收起一步','link'):'<span></span>'}${n<m?b(`unfold('${id}',${n+1})`,(n?'展开下一步':'展开第一步')+` · ${n+1}/${m} `+I('arrow'),'btn primary'):a('practice/'+id,'换一道自己算 '+I('arrow'),'btn primary')}</div>`
}


const qFor=k=>quiz[k.slice(0,-1)][+k.slice(-1)];
function option(i,opt,answered,choice,ans,fn){
 let flag=answered?(ans===i?'ok':choice===i?'bad':''):'';
 return `<button type="button" class="opt ${flag}" ${answered?'disabled':''} onclick="${fn}(${i})"><b>${letters[i]}</b><span class="opttext">${fmt(opt)}</span>${flag=='ok'?I('check'):flag=='bad'?'<strong>×</strong>':''}</button>`
}
function start(t,fresh=false){
 if(t=='check'&&st.check&&!fresh)st.session=st.check;
 else{
 let list=t==='all'||t==='check'?ids:t.startsWith('day')?days[+t.at(-1)]:[t];
 let keys=t==='check'?list.map(id=>id+'0'):t==='wrong'?[...st.wrong]:list.flatMap(k=>quiz[k].map((_,i)=>k+i));
 if(!keys.length)return;
 st.session={type:t,keys,answers:[],pos:0,done:false}
 }
 syncQuiz();go('q')
}
function syncQuiz(){if(st.session.type==='check')st.check=st.session;save()}
function answer(i){
 let s=st.session;if(s.answers.length>s.pos)return;
 s.answers.push(i);let k=s.keys[s.pos];st.answers[k]=i;st.wrong=st.wrong.filter(v=>v!==k);if(i!==qFor(k).a)st.wrong.push(k);
 syncQuiz();quizPage();let target=$('#judge');if(target&&target.getBoundingClientRect().bottom>innerHeight)target.scrollIntoView({block:'center'})
}
function nextQ(){let s=st.session;if(s.pos>=s.keys.length-1)s.done=true;else s.pos++;syncQuiz();quizPage();scrollTo(0,0)}
function report(){let s=st.check,missed=s.keys.filter((k,i)=>qFor(k).a!==s.answers[i]);
 return `<section class="panel"><h3>摸底结果　${13-missed.length} / 13</h3><p class="tinygap muted">${missed.length?'建议先补以下专题，再关掉讲义独立算一题。':'基础题已通过，接下来试试闭卷模考。'}</p><div class="flex wrap gap">${missed.length?missed.map(k=>a('learn/'+k.slice(0,-1),label(k.slice(0,-1))+' '+I('right'),'pill')).join(''):a('exam','进入模拟卷 '+I('arrow'))}</div></section>`
}
function quizPage(){
 let s=st.session,t=s.type,id=s.keys[s.pos].slice(0,-1),q=qFor(s.keys[s.pos]),choice=s.answers[s.pos],n=s.keys.length,given=choice!=null;
 let title=t=='check'?'13 题摸底':t=='wrong'?'重练错题':t=='all'?'综合练习':t.startsWith('day')?chapters[+t.at(-1)]:label(t)+'小测';
 let before=`<div class="spread mb">${a(t=='wrong'?'miss':ids.includes(t)?'learn/'+t:'home',I('back')+' 返回')}<b>${title}</b></div>`;
 if(s.done){
 let failed=s.keys.filter((k,i)=>qFor(k).a!==s.answers[i]);
 main.innerHTML=`<div class="narrow stack">${before}${t=='check'?report():`<div class="panel"><h2>${title} · ${n-failed.length} / ${n}</h2><p class="tinygap">${failed.length?'本次答错的题已加入错题本。':'全部答对了，可以试试计算练习。'}</p></div>`}<div class="flex wrap">${ids.includes(t)?a('practice/'+t,'计算练习 '+I('arrow'),'btn primary'):a('home','复习路线','btn primary')}${st.wrong.length?b("start('wrong')","重练错题"):''}${t=='wrong'?'':b(`start('${t}',true)`,'再做一轮')}</div>${s.keys.map((k,i)=>{let v=qFor(k);return details(`<span class="${v.a==s.answers[i]?'passed':'failed'}">${i+1}. ${v.a==s.answers[i]?'✓':'×'}</span>　${fmt(v.q)}`,`${eq(v.math)}<p class="gap">你的选择 ${letters[s.answers[i]]}　正确选项 ${letters[v.a]} · ${fmt(v.opts[v.a])}</p><p class="note gap">${fmt(v.why)}</p>`)}).join('')}</div>`;return
 }
 main.innerHTML=`<div class="narrow">${before}<div class="panel quiz"><div class="stack"><div class="spread"><span class="badge">${label(id)}</span><div class="flex">${meter(s.pos+(given?1:0),n)}<span class="count">${s.pos+1} / ${n}</span></div></div><h2 class="prompt">${fmt(q.q)}</h2>${eq(q.math)}<div class="options">${q.opts.map((x,i)=>option(i,x,given,choice,q.a,'answer')).join('')}</div>${given?`<div class="note ${choice===q.a?'ok':'bad'}" id="judge" role="status"><b>${choice===q.a?'正确':'正确答案为 '+letters[q.a]}。</b>${fmt(q.why)}</div><div class="spread">${a('learn/'+id,'回看精讲')}${b("nextQ()",(s.pos==n-1?'看结果':'下一题')+' '+I('arrow'),'btn primary')}</div>`:'<small>选中即显示解析。也可以按 A、B、C、D 作答，回车进入下一题。</small>'}</div></div></div>`
}
function miss(){
 let wrong=st.wrong,failed=Object.keys(st.fail);
 main.innerHTML=`<div class="narrow">${head("错题本",`待重练 ${wrong.length} 道单选，${failed.length} 道计算。答对后自动移出。`,wrong.length?b("start('wrong')","重练单选 "+I('arrow'),'btn primary'):b("start('all')","练全部 52 题"))}
 <div class="stack">${Past.missed()}${failed.map(k=>{let [id,seed]=k.split('_');return `<section class="panel spread"><div><small>计算练习 · 第 ${+seed+1} 组</small><h3>${label(id)}</h3></div>${b(`restore('${id}',${seed})`,'重做原题','btn')}</section>`}).join('')}${wrong.map(k=>{let q=qFor(k),id=k.slice(0,-1);return `<section class="panel stack"><div class="spread"><span class="badge">${label(id)}</span>${a('learn/'+id,'复习精讲 '+I('arrow'))}</div><h4>${fmt(q.q)}</h4>${eq(q.math)}${details("查看上次答案与解析",`<p class="failed">上次选择　${fmt(q.opts[st.answers[k]])}</p><p class="passed">正确选项　${fmt(q.opts[q.a])}</p><p class="note tinygap">${fmt(q.why)}</p>`)}</section>`}).join('')}${!wrong.length&&!failed.length&&!Past.retry()?`<div class="panel"><h3>暂时没有错题</h3><p class="gap mb">摸底和各讲小测共用题库。计算练习答错后会保留原题。模拟卷在闭卷模考里单独复盘。</p>${a("home","返回复习路线 "+I('arrow'))}</div>`:''}</div></div>`
}
function sheet(){
 main.innerHTML=head("公式速查","按概念搜索，用前先看成立条件。",`<div class="flex noprint"><input type="search" placeholder="搜逆矩阵、施密特、重根…" aria-label="搜索速查条目" class="input" oninput="filterSheet(this.value)">${b('print()','打印')}</div>`)+`<div class="sheet"></div>`;filterSheet('')
}
function filterSheet(k){k=k.trim().toLowerCase();
 $('.sheet').innerHTML=lessons.map((s,i)=>{let rows=s.cheat.filter(r=>(short[i]+s.title+r.join('')+s.goal).toLowerCase().includes(k));return rows.length?`<section class="panel"><h3>${a('learn/'+s.id,`<span class="numtag">${num(i)}</span>${short[i]}`,'')}</h3>${rows.map(([x,y])=>`<div class="entry"><b>${fmt(x)}</b><div>${fmt(y)}</div></div>`).join('')}</section>`:''}).join('')||'<p>没有匹配项，试试更短的关键词。</p>'
}
function guide(){
 const weeks=[
 ['9.30','1.1–1.3　低阶计算、全排列、对换与 n 阶定义','每行每列各选一个元素，先定排列，再数逆序。',0],
 ['10.10','1.4–1.5　性质与按行列展开','作业一 · 用行列变换造零，识别抽象行列式。',1],
 ['10.14','2.1–2.2　方程组与矩阵运算','看清矩阵尺寸，注意乘法次序。',2],
 ['10.21','2.3–2.5　逆矩阵、克拉姆法则与分块','作业二 · 先判可逆，分块要匹配尺寸。',3],
 ['10.28','3.1–3.2　初等变换与秩','把非零行、主元数、无关列数串起来。',4],
 ['11.04','3.3　方程组解的判定','作业三 · 比较系数矩阵和增广矩阵的秩。',5],
 ['11.11','4.1–4.2　线性组合与线性相关','把“能否表示”翻译成方程组。',6],
 ['11.18','4.2–4.3　相关性与向量组的秩','作业四 · 用定义证明抽象向量命题。',6],
 ['11.25','4.3–4.4　向量组的秩、向量空间','找极大无关组，识别基与维数。',7],
 ['12.02','4.4　方程组解的结构','作业五 · 先找齐次基础解系，再加一个特解。',8],
 ['12.09','5.1–5.2　内积、正交性与特征值','施密特正交化，正交变换保持长度与夹角。',9],
 ['12.16','5.2　特征值和特征向量','作业六 · 区分特征值重数与特征空间维数。',10],
 ['12.23','5.3–5.4　相似与对称矩阵对角化','先判重根有多少独立特征向量，再构造变换矩阵。',11],
 ['12.30','期末综合复习','串联大题步骤，做整套限时练习。',13]];
 main.innerHTML=`<div class="narrow stack">${a('home',I('back')+' 复习路线')}${head('教学计划对照表','深圳大学 · 2026–2027 学年秋季学期 · 同济《工程数学·线性代数》第七版')}
 <div class="note accent">依据朱本聪老师 2026 年 9 月 28 日的《线性代数课程教学周进度表》。平时 30%，期末闭卷 70%。第 13、14 周的 4.4 分开讲。12 月 30 日是综合复习课，进度表没有注明考试日期、时长和题型分值。</div>
 <div class="panel rows">${weeks.map(([date,t,h,j],i)=>`<div class="lessonrow"><div class="week"><b>第 ${i+5} 周</b><small>${date}</small></div><div class="spacer"><h3>${t}</h3><small>${h}</small></div><div class="flex wrap">${[j,...(i===12?[12]:i===10?[10]:i===7?[7]:[])].map(k=>a(k===13?'exam':'learn/'+ids[k],k===13?'模考':`第 ${k+1} 讲`,'btn sm')).join('')}</div></div>`).join('')}</div>
 <div class="note">本页周次与章节对应原表，练法和三天用时为复习建议。专题例题、变式练习和模拟卷均为自编。历年真题来自所给试卷，解析另行推导，默认实数域。记号 I 与 E 均指单位矩阵。使用自习室账号同步线代进度。访客记录只保存在当前浏览器。公式由内嵌 KaTeX 排版。</div></div>`
}
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{
 if(route!='q'||!st.session||st.session.done||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 let n=letters.indexOf(e.key.toUpperCase());
 if(n>=0){e.preventDefault();answer(n)}
 if(e.key=='Enter'&&st.session.answers.length>st.session.pos){e.preventDefault();nextQ()}
});



const L=String.raw,mat=(rows,env='pmatrix')=>`\\begin{${env}}${rows.map(row=>row.join('&')).join('\\\\')}\\end{${env}}`,
tabs=(keys,names,current,fn)=>`<div class="tabs wrap">${keys.map((k,i)=>b(fn+`('${k}')`,names[i],k===current?'active':'')).join('')}</div>`;
function lab(mode){
 main.innerHTML=`${head('推演实验室','改一处数字，看看哪一步的结论会变。')}<div class="tabs labnav mb">${labKeys.map((k,i)=>a('lab/'+k,labNames[i],mode==k?'active':'')).join('')}</div><div id="demo"></div>`;
 if(mode==='row')rowLab();if(mode==='map')mapLab();if(mode==='gs')gsLab();if(mode==='repeat')repeatLab()
}
function F(n,d=1){
 n=BigInt(n);d=BigInt(d);if(!d)throw Error("分母不能是 0");if(d<0n){n=-n;d=-d}
 let a=n<0n?-n:n,z=d;while(z)[a,z]=[z,a%z];return {n:n/a,d:d/a}
}
function parseF(t){
 let s=String(t).trim().replaceAll('−','-').replaceAll('／','/').replace(/\s*\/\s*/g,'/');
 if(s.length>25)throw Error("输入过长");
 if(/^[+-]?\d+(\/[+-]?\d+)?$/.test(s))return F(...s.split('/'));
 if(/^[+-]?(?:\d+\.\d*|\.\d+)$/.test(s))return F(s.replace('.',''),10n**BigInt(s.split('.')[1].length));
 throw Error('请填整数、分数（如 -2/3）或有限小数。')
}
const addF=(x,y)=>F(x.n*y.d+x.d*y.n,x.d*y.d),mulF=(x,y)=>F(x.n*y.n,x.d*y.d),negF=x=>F(-x.n,x.d),absF=x=>x.n<0n?negF(x):x,
texF=x=>x.d===1n?String(x.n):`${x.n<0n?'-':''}\\frac{${absF(x).n}}{${x.d}}`,
coeff=x=>x.n===x.d?'':x.n===-x.d?'-':texF(x),signF=x=>x.n<0n?'-':'+';
function gauss(arr,n){
 let A=arr.map(r=>r.slice()),frames=[],pivots=[],k=0,det=F(1);
 function frame(desc,why,rows=[],col=-1){frames.push({A:A.map(r=>r.slice()),desc,why,rows,col,piv:[...pivots]})}
 frame('初始矩阵','从左到右找主元。优先用 1 或 −1，让后面的分数尽量少。');
 for(let j=0;j<n&&k<A.length;j++){
 let row=-1;
 for(let r=k;r<A.length;r++)if(A[r][j].n){if(row<0)row=r;if(absF(A[r][j]).n===A[r][j].d){row=r;break}}
 if(row===-1){frame(`跳过第 ${j+1} 列`,'当前行和它下方在这一列全为零，这一列没有新主元。',[],j);continue}
 if(row!==k){
 [A[k],A[row]]=[A[row],A[k]];det=negF(det);
 frame(`$R_{${k+1}}\\leftrightarrow R_{${row+1}}$`,'把非零主元换到当前行。交换两行会改变方阵行列式的符号。',[k,row],j)
 }
 let p=A[k][j];det=mulF(det,p);pivots.push(j);
 if(p.n!==p.d){
 let scale=F(p.d,p.n);A[k]=A[k].map(x=>mulF(x,scale));
 frame(`$R_{${k+1}}\\gets ${coeff(scale)}R_{${k+1}}$`,'整行同乘主元的倒数，把主元化成 1。',[k],j)
 }else frame(`第 ${k+1} 行，第 ${j+1} 列`,'这一格已经是 1。固定这一行，用它清掉同列其余元素。',[k],j);
 for(let r=0;r<A.length;r++){
 if(r===k||!A[r][j].n)continue;
 let c=negF(A[r][j]);A[r]=A[r].map((x,i)=>addF(x,mulF(c,A[k][i])));
 frame(`$R_{${r+1}}\\gets R_{${r+1}}${signF(c)}${coeff(absF(c))}R_{${k+1}}$`,`只改第 ${r+1} 行。把第 ${j+1} 列的对应元素消成 0，整行其他元素一起变。`,[r],j);
 }
 k++
 }
 frame('化简完成','主元列数就是左侧矩阵的秩。对照下面的结论，再回头检查每个主元的位置。');
 return {A,frames,pivots,rank:k,det:k===n?det:F(0)}
}
let rowMode='system',rowVals='1 2 1 4\n2 4 3 9\n1 2 2 5',historyLA,ri=0;
const presets={
 system:[['无穷多解','1 2 1 4\n2 4 3 9\n1 2 2 5'],['唯一解','1 2 1 4\n2 5 3 11\n1 2 2 5'],['无解','1 2 1 4\n2 4 3 9\n1 2 2 6']],
 inv:[['三阶可逆','1 2 0\n2 5 1\n1 2 1'],['奇异矩阵','1 2 3\n2 4 6\n4 5 6']],
 rank:[['非方阵','1 2 1 4\n2 4 3 9\n1 2 2 5'],['需要换行','0 2 2\n1 0 2\n1 1 3'],['含分数','1/2 1 2\n1/3 1 0\n1 2 1']]
};
function modeSwitch(t){rowMode=t;rowVals=presets[t][0][1];rowLab()}
function rowLab(){
 $('#demo').innerHTML=`<div class="labgrid"><div class="panel stack"><h3>把纸上的矩阵输进来</h3>${tabs(['system','inv','rank'],['解方程','求逆','求秩'],rowMode,'modeSwitch')}
 <p class="muted">${{system:'每行一个方程，最后一列填常数。系数是 0 也要写。',inv:'只填方阵。右侧会自动补上单位矩阵。',rank:'可输入方阵或长方形矩阵，找原矩阵的线性无关列。'}[rowMode]}</p>
 <textarea class="input mono" id="rawmatrix" aria-label="输入矩阵" rows="5" spellcheck="false" maxlength="800">${esc(rowVals)}</textarea>
 <small>按行输入，数字用空格或逗号隔开。支持分数与有限小数，最多 5 行、5 个系数列。</small>
 <div class="flex wrap">${presets[rowMode].map(([n],i)=>b(`preset(${i})`,n,'pill')).join('')}</div>
 ${b('solveRow()','开始推演 '+I('arrow'),'btn primary')}<div class="failed" role="alert" id="row-error"></div>${a('learn/'+({system:'system',inv:'inv',rank:'rank'}[rowMode]),'复习相关讲义 '+I('up'))}</div>
 <div id="frames" class="panel"></div></div>`;
 $('#rawmatrix').oninput=()=>{$('#frames').innerHTML='<p class="muted">矩阵已修改。点击「开始推演」重新计算。</p>';$('#row-error').textContent=''};
 solveRow()
}
function preset(i){$('#rawmatrix').value=presets[rowMode][i][1];solveRow()}
function solveRow(){
 let raw=$('#rawmatrix').value;
 try{
 if(!raw.trim())throw Error('请输入矩阵。');
 let rows=raw.trim().split(/[\n;；]+/).filter(x=>x.trim()).map(r=>r.trim().split(/[\s,，]+/).map(parseF));
 if(!rows.length||rows.some(r=>r.length!==rows[0].length))throw Error('每行需要相同个数的数字。');
 let n=rows[0].length-(rowMode==='system'?1:0);
 if(n<1||rows.length>5||n>5)throw Error('需要 1～5 行、1～5 个系数列。解方程还需要最后一列常数。');
 if(rowMode==='inv'){
 if(n!==rows.length)throw Error('只有方阵能求逆，请检查行列数。');
 rows=rows.map((r,i)=>r.concat(r.map((_,j)=>F(i===j?1:0))))
 }
 rowVals=raw;historyLA={...gauss(rows,n),n};
 $('#row-error').textContent='';showFrame(0)
 }catch(e){$('#row-error').textContent=e.message;$('#frames').innerHTML='<p>修改输入后重新推演。</p>'}
}
function gaussResult(h,mode){
 let {rank:r,pivots:p,A,n,det}=h;
 let o=`$r(A)=${r}$`+(n===A.length?`，$\\det A=${texF(det)}$`:'')+'。';
 if(mode==='rank')return o+(p.length?`原矩阵的第 ${p.map(x=>x+1).join('、')} 列组成列向量组的一个极大线性无关组。`:'所有列均为零向量。');
 if(mode==='inv')return o+(r===n?'左侧已化成单位矩阵，右侧就是逆矩阵。':'左侧不能化成单位矩阵，原矩阵不可逆。');
 let inconsistent=A.some(row=>row.slice(0,n).every(x=>!x.n)&&row[n].n);
 if(inconsistent)return o+`出现矛盾行，$r([A\\mid b])=${r+1}>r(A)$，方程组无解。`;
 let free=Array.from({length:n},(_,i)=>i).filter(i=>!p.includes(i)),terms=[];
 for(let i=0;i<n;i++){
 let j=p.indexOf(i),s='';
 if(j===-1)s=`t_{${free.indexOf(i)+1}}`;
 else{
 if(A[j][n].n)s=texF(A[j][n]);
 free.forEach((f,a)=>{let x=negF(A[j][f]);if(x.n)s+=((s&&x.n>0n)?'+':'')+coeff(x)+`t_{${a+1}}`})
 }
 terms.push(`x_{${i+1}}&=${s||'0'}`)
 }
 return o+`$r([A\\mid b])=${r}$。`+(free.length?`${free.length} 个自由变量，参数取任意实数，方程组有无穷多解。`:'主元数等于未知数个数，方程组有唯一解。')+`$\\begin{aligned}${terms.join('\\\\')}\\end{aligned}$`
}
function showFrame(i){
 let h=historyLA,max=h.frames.length-1;ri=Math.max(0,Math.min(i,max));let f=h.frames[ri];
 let m=`\\left[\\begin{array}{${'c'.repeat(h.n)+(f.A[0].length>h.n?'|'+('c'.repeat(f.A[0].length-h.n)):'')}}`+f.A.map((r,j)=>r.map((x,k)=>{let v=texF(x);return f.rows.includes(j)?`\\textcolor{#c84513}{${v}}`:f.piv[j]===k?`\\textcolor{#167753}{${v}}`:v}).join('&')).join('\\\\')+'\\end{array}\\right]';
 $('#frames').innerHTML=`<div class="spread"><h3>高斯–约旦消元</h3><span class="count">${ri} / ${max}</span></div><div class="gap">${meter(ri,max)}</div><div class="large-mat">${eq(m)}</div>
 <div class="flex wrap small"><span class="failed">橙色为本步操作行</span><span class="passed">绿色为已确定的主元</span></div>
 <div class="note gap"><h3>${fmt(f.desc)}</h3><p class="tinygap">${fmt(f.why)}</p></div>
 <div class="spread gap wrap">${b('showFrame(0)','重来','link')}<div class="flex wrap"><button class="btn" onclick="showFrame(ri-1)" ${!ri?'disabled':''}>上一步</button><button class="btn primary" onclick="showFrame(ri+1)" ${ri===max?'disabled':''}>下一步 ${I('right')}</button></div></div>
 <div class="gap">${ri===max?`<div class="note ok conclusion">${fmt(gaussResult(h,rowMode))}</div>`:b('showFrame(999)','直接看结果 '+I('arrow'),'link')}</div>`
}


const round=x=>Math.abs(x)<.00001?'0':String(+x.toFixed(3)),pair=v=>`(${v.map(round).join(', ')})`,projMul=(s,[x,y])=>[s*x,s*y],
plus=([x,y],[p,q])=>[x+p,y+q], dot=([x,y],[p,q])=>x*p+y*q,scaleUnit=v=>projMul(1/Math.hypot(...v),v),
map2=([a,b,c,d],[x,y])=>[a*x+b*y,c*x+d*y];
function vectors(data,poly=[],lines=[],extent=4){
 let scale=172/extent,position=([x,y])=>[200+scale*x,200-scale*y],point=v=>position(v).join(',');
 let html='<svg viewBox="0 0 400 400" class="plot" aria-label="二维向量坐标系">';
 for(let i=-Math.floor(extent);i<=extent;i++){
 let t=200+scale*i,color=i?'#dfe3da':'#727c73';html+=`<path d="M${t} 12V388M12 ${t}H388" stroke="${color}" stroke-width="${i?1:1.6}"/>`;
 if(i!==0)html+=`<text x="${t-4}" y="217">${i}</text><text x="182" y="${403-t}">${i}</text>`
 }
 html+='<path d="M383 196l6 4-6 4m-187-187 4-6 4 6" stroke="#46544a" fill="none" stroke-width="2"/><text x="385" y="190">x</text><text x="211" y="17">y</text>';
 for(let [vs,fill,edge] of poly)html+=`<polygon points="${vs.map(point).join(' ')}" fill="${fill}" stroke="${edge}" stroke-width="1.8"/>`;
 for(let [x,y] of lines)html+=`<polyline points="${point(x)} ${point(y)}" stroke="#6e716a" stroke-width="1.6" stroke-dasharray="6 5"/>`;
 data.forEach(([v,name,c,start=[0,0]],i)=>{
 let [x,y]=position(v),[a,b]=position(start),angle=Math.atan2(y-b,x-a);
 if(Math.hypot(y-b,x-a)<1)return;
 let wing=t=>`${x-10*Math.cos(angle+t)},${y-10*Math.sin(angle+t)}`;
 html+=`<g stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="M${a} ${b}L${x} ${y}" stroke-width="${i?3:4}"/><polygon points="${wing(.43)} ${x},${y} ${wing(-.43)}" fill="${c}" stroke-width="2"/></g><text x="${Math.min(368,Math.max(9,x+(x<a?-20:8)))}" y="${Math.max(16,Math.min(389,y+(i%2?-10:17)))}" style="fill:${c};font-size:16px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px">${name}</text>`
 });
 return html+'<circle cx="200" cy="200" r="3" fill="#242924"/></svg>'
}
const colors=['#db4821','#14704a','#5d57ac','#935619'];
let mapA=[2,1,1,2],theta=0;
function mapLab(){
 $('#demo').innerHTML=`<div class="labgrid"><div class="panel stack"><h3>从面积看行列式</h3><div class="flex wrap">${['拉伸','剪切','压扁','翻转','旋转'].map((n,i)=>b(`setMap(${i})`,n,'pill')).join('')}</div>
 <div class="matInputs">${mapA.map((n,i)=>`<input aria-label="矩阵第${Math.floor(i/2)+1}行第${i%2+1}列" type="number" min="-4" max="4" step="1" value="${n}" oninput="editMap(this,${i})">`).join('')}</div><small>输入 −4 到 4 的整数。两列给出两个标准基向量的去向。</small>
 <label for="angle">单位向量 v 的方向　<b id="ang"></b></label><input type="range" id="angle" min="0" max="360" step="1" value="${theta}" oninput="theta=+this.value;drawMap()"><div id="mapText"></div>${a('learn/eigen','复习特征向量 '+I('up'))}</div>
 <div class="panel stack"><div id="mapGraph" aria-label="拖动改变向量方向"></div><div class="legend"><span>原向量 v</span><span>变换后 Av</span></div><small>浅灰方形的面积为 1，绿色区域是变换后的图形。可在坐标系内拖动橙色向量。若箭头重合，可从坐标核对。</small></div></div>`;
 const g=$('#mapGraph');let update=e=>{let r=g.querySelector('svg').getBoundingClientRect();theta=(360+Math.round(Math.atan2(r.top+r.height/2-e.clientY,e.clientX-r.left-r.width/2)*180/Math.PI))%360;$('#angle').value=theta;drawMap()};
 g.onpointerdown=e=>{g.setPointerCapture(e.pointerId);update(e)};g.onpointermove=e=>{if(g.hasPointerCapture(e.pointerId))update(e)};drawMap()
}
function setMap(i){mapA=[[2,1,1,2],[1,1,0,1],[1,2,1,2],[-1,0,0,1],[0,-1,1,0]][i];theta=0;mapLab()}
function editMap(el,i){if(el.value===''||!el.validity.valid){el.setAttribute('aria-invalid','true');$('#mapText').innerHTML='请把矩阵填完整，使用 −4 到 4 的整数。';return}
 el.removeAttribute('aria-invalid');mapA[i]=Number(el.value);drawMap()
}
function drawMap(){
 if($('.matInputs [aria-invalid]'))return;
 let [x,y,z,w]=mapA,det=x*w-y*z,rad=theta*Math.PI/180,v=[Math.cos(rad),Math.sin(rad)],u=map2(mapA,v),base=[[0,0],[1,0],[1,1],[0,1]],p=base.map(t=>map2(mapA,t)),scale=Math.max(3,Math.ceil(Math.max(...[...p.flat(),...u].map(Math.abs))));
 $('#ang').textContent=theta+'°';
 $('#mapGraph').innerHTML=vectors([[v,'v',colors[0]],[u,'Av',colors[1]]],[[base,'#e6e6dd99','#8c908a'],[p,'#49ae812e','#619e7e']],[],scale);
 let aligned=Math.abs(v[0]*u[1]-v[1]*u[0])<1e-8;
 $('#mapText').innerHTML=`<div class="note"><b>${fmt(`$\\det A=${det}$`)}　面积 ${Math.abs(det)}</b><p>${det===0?'图形被压成一条线或一个点，矩阵不可逆。':det<0?'面积取绝对值，负号表示定向被翻转。':'面积变为原来的 '+det+' 倍，定向保持。'}</p></div>
 <p class="mono gap">v = ${pair(v)}<br>Av = ${pair(u)}</p><p class="tinygap">${aligned?`这是特征方向，特征值约为 ${round(dot(v,u))}。`:'两向量不共线，因此 v 不是特征向量。试试拉伸预设下的 45°。'}</p>`
}
let gsV=[[2,1],[1,3]],gstep=0;
function gsLab(){
 $('#demo').innerHTML=`<div class="labgrid"><div class="panel stack"><h3>把第二个方向变垂直</h3>
 <p class="muted">修改两个列向量，从第二个向量中减去它沿第一个方向的分量。</p>
 ${gsV.map((v,i)=>`<div class="flex"><b>${K('a_'+(i+1))}</b>${v.map((x,j)=>`<input class="input gsinput" type="number" min="-6" max="6" aria-label="向量${i+1}第${j+1}项" value="${x}" oninput="changeGS()">`).join('')}</div>`).join('')}
 <small>每格填 −6 到 6 的整数。也可以选择下列例子。</small><div class="flex wrap">${['一般情况','平行','已垂直'].map((v,i)=>b(`gsV=[[[2,1],[1,3]],[[2,1],[4,2]],[[2,1],[-1,2]]][${i}];gstep=0;gsLab()`,v,'pill')).join('')}</div>
 <div id="gsBody"></div>${a('learn/orth','复习施密特正交化 '+I('up'))}</div><div class="panel stack"><div id="gsGraph"></div><div class="legend"><span>第一向量</span><span>第二向量</span><span>投影 p</span><span>正交分量 u</span></div><small>虚线把向量分解连成平行四边形。图中数值按需要近似到三位小数。</small></div></div>`;drawGS()
}
function changeGS(){
 let els=[...document.querySelectorAll('.gsinput')];
 if(els.some(x=>!x.validity.valid||!x.value)){$('#gsBody').textContent='每格都要填 −6 到 6 的整数。';$('#gsGraph').innerHTML='';return}
 let v=els.map(x=>+x.value);gsV=[v.slice(0,2),v.slice(2)];gstep=0;drawGS()
}
function drawGS(){
 let [v,w]=gsV,den=dot(v,v),c=den?dot(v,w)/den:0,p=projMul(c,v),u=plus(w,projMul(-1,p)),dep=Math.hypot(...u)<1e-8;
 let items=[[v,'a₁',colors[0]],[w,'a₂',colors[1]]],lines=[];
 if(gstep>=1){items.push([p,'p',colors[2]]);lines.push([p,w])}
 if(gstep>=2){items.push([u,'u',colors[3]]);lines.push([u,w])}
 if(gstep===3)items=[[scaleUnit(v),'q₁',colors[0]],[scaleUnit(u),'q₂',colors[3]]];
 $('#gsGraph').innerHTML=vectors(items,[],gstep===3?[]:lines,gstep===3?1.5:Math.max(3,Math.ceil(Math.max(...[...v,...w,...p,...u].map(Math.abs)))));
 let label=['算内积','求投影','减去投影','单位化'],texts=[
 `先算 $a_1^Ta_2=${dot(v,w)}$，再算 $a_1^Ta_1=${den}$。`,
 `投影系数为 $${den?texF(F(dot(v,w),den)):0}$。$p=\\frac{a_1^Ta_2}{a_1^Ta_1}a_1$，坐标约为 ${pair(p)}。`,
 `令 $u=a_2-p$，坐标约为 ${pair(u)}。验算 $a_1^Tu=0$。${dep?'剩下的是零向量，原向量组线性相关，无法得到两个单位正交向量。':''}`,
 `分别除以各自的长度。$q_1$ 与 $q_2$ 的坐标约为 ${pair(scaleUnit(v))} 和 ${pair(scaleUnit(u))}。`];
 $('#gsBody').innerHTML=den?`<div class="note"><b>${gstep+1}. ${label[gstep]}</b><p>${fmt(texts[gstep])}</p></div><div class="spread gap">${b('gstep=0;drawGS()','重来','link')}<div class="flex"><button class="btn" onclick="--gstep;drawGS()" ${!gstep?'disabled':''}>上一步</button><button class="btn primary" onclick="++gstep;drawGS()" ${gstep===3||(gstep===2&&dep)?'disabled':''}>下一步</button></div></div>`:'<p class="note bad">第一个向量是零向量，不能作投影基准，换一个非零向量。</p>'
}
let repeatT=1;
function repeatLab(){
 $('#demo').innerHTML=`<div class="labgrid"><div class="panel stack"><h3>重根到底能不能对角化？</h3>${eq(L`A(t)=\begin{pmatrix}2&t\\0&2\end{pmatrix}`)}<p>${fmt('对每一个实数 $t$，特征多项式都是 $(\\lambda-2)^2$。计算 $A-2I$ 的秩，看看独立的特征向量有几个。')}</p>
 <label for="tv">参数 t　<b id="tval"></b></label><input type="range" min="-3" max="3" id="tv" value="${repeatT}" oninput="repeatT=+this.value;repeatDraw()"><div class="spread">${[-2,0,2].map(t=>b(`repeatT=${t};repeatDraw()`,'t = '+t,'btn sm')).join('')}</div>${a('learn/diag','复习对角化判定 '+I('up'))}</div><div class="panel stack" id="rOut"></div></div>`;repeatDraw()
}
function repeatDraw(){
 let t=repeatT;$('#tv').value=t;$('#tval').textContent=t;
 $('#rOut').innerHTML=`<h3>${t?'只有一个独立的特征方向':'整个平面都是特征空间'}</h3>${eq(`A-2I=${mat([[0,t],[0,0]])}`)}
 <p>${fmt(t?`方程 $${t===1?'':t===-1?'-':t}x_2=0$ 强制 $x_2=0$。特征空间是横轴，基为 $(1,0)^T$。`:'现在方程只剩下 $0=0$，两个分量都可以自由取值。任选两个线性无关向量即可。')}</p>
 ${eq(`\\dim\\ker(A-2I)=2-${t?1:0}=${t?1:2}`)}
 <div class="note ${t?'bad':'ok'}">${t?'维数 1 小于代数重数 2，无法对角化。把 t 拖到 0 看看。':'维数与代数重数均为 2，矩阵本身就是对角阵。'}</div>
 <p>${fmt('推广到 $n$ 阶实矩阵时，先确认特征多项式能在实数域完全分解，再对每个重根做同样的检查。')}</p>`
}



const matchF=(raw,expected)=>{
 try{const x=parseF(raw),y=parseF(expected);return x.n===y.n&&x.d===y.d}catch{return false}
};
function restore(id,seed){st.seeds[id]=seed;save();go('practice/'+id)}
function practice(id){
 st.latest=id;st.day=days.findIndex(d=>d.includes(id));save();
 let seed=st.seeds[id]||0,k=id+'_'+seed,d=makeDrill(id,seed),memo=st.drill[k]||{raw:[]};
 main.innerHTML=`${subBar(id)}<div class="learn">${sidebar(id)}<div class="panel stack article"><div class="spread wrap"><span class="eyebrow">${label(id)} · 第 ${seed+1} 组</span><div class="flex">${seed?b(`restore('${id}',${seed-1})`,'上一组','link'):''}${b(`restore('${id}',${seed+1})`,'换一组 '+I('arrow'),'btn sm')}</div></div><h2>独立计算</h2><div>${fmt(d.q)}</div>${eq(d.math)}
 <div class="fields">${d.fields.map(([name,v],i)=>`<label><span>${fmt(name)}</span><input type="text" class="input mono answer" autocomplete="off" maxlength="25" value="${esc(memo.raw[i]||'')}"></label>`).join('')}</div>
 <small>支持整数、分数和有限小数。请填精确值，例如 −2/3，避免四舍五入。</small>
 <div class="spread wrap"><button id="judgeD" class="btn primary">检查答案 ${I("check")}</button>${b("revealDrill()","看解法","link")}</div>
 <div id="feedback" aria-live="polite"></div>${details('卡住了？看一条提示',fmt(d.hint))}
 <div id="proof" class="note" hidden>${fmt(d.why)}<div class="tinygap">${d.fields.map(([t,v])=>fmt(t)+'　'+K(texF(parseF(v)))).join('　')}</div></div>
 <div class="spread wrap">${a('example/'+id,'看本讲例题')}${b(`start('${id}')`,'做 4 题小测 '+I('arrow'),'link')}</div></div></div>`;
 let inputs=[...document.querySelectorAll('.answer')];
 function judge(){
 let values=inputs.map(el=>el.value.trim());
 let valid=values.map(v=>{try{parseF(v);return true}catch{return false}});
 if(valid.includes(false)){$('#feedback').innerHTML='<div class="note accent">请完整填写每个数字，分母不能是 0。</div>';inputs[valid.indexOf(false)].focus();return}
 let marks=values.map((v,i)=>matchF(v,d.fields[i][1])),n=marks.filter(Boolean).length,pass=n===marks.length;
 inputs.forEach((el,i)=>el.classList.add(marks[i]?'ok':'bad'));
 $('#feedback').innerHTML=`<div class="note ${pass?'ok':'bad'}"><b>${pass?'全部正确':'答对 '+n+' / '+marks.length+' 项'}</b>　${pass?'对照解法，看看能不能省一步。':'再检查第 '+marks.flatMap((v,i)=>v?[]:[i+1]).join('、')+' 项。此题已加入错题本。'}</div>`;
 st.drill[k]={raw:values,pass};if(pass){delete st.fail[k];revealDrill()}else st.fail[k]=true;save()
 }
 $('#judgeD').onclick=judge;
 inputs.forEach(el=>{el.oninput=()=>{inputs.forEach(e=>e.classList.remove('ok','bad'));$('#feedback').innerHTML='';$('#proof').hidden=true;st.drill[k]={raw:inputs.map(v=>v.value)};save()};el.onkeydown=e=>{if(e.key==='Enter')judge()}});
 if(memo.pass)judge();alignSide()
}
function revealDrill(){$('#proof').hidden=false}
const active=()=>!!st.exam&&!st.exam.end,points=q=>q.fields.reduce((s,v)=>s+v[2],0)+q.rubric.reduce((s,v)=>s+v[1],0);
function begin(){
 let init=()=>{st.exam={start:Date.now(),end:0,answers:exam.map(q=>q.fields.map(()=>'')),texts:exam.map(()=>''),marks:exam.map(q=>q.rubric.map(()=>false)),pos:0,flag:[]};save();render()};
 if(st.exam)confirmDo('重新模考','当前成绩、答题记录和自评分将被替换，其他专题练习不变。',init,'重新开始');else init()
}
function taskScore(i){
 let e=st.exam,q=exam[i];return q.fields.reduce((s,[t,v,p],j)=>s+(matchF(e.answers[i][j],v)?p:0),0)+q.rubric.reduce((s,[t,p],j)=>s+(e.marks[i][j]?p:0),0)
}
function finish(){if(active())confirmDo('结束模考',`还有 ${st.exam.answers.flat().filter(t=>!t.trim()).length} 个数值空未填。交卷后自动核对前六题，后两题对照纸上步骤自评。`,()=>endExam(false),'交卷')}
function endExam(auto){
 if(!active())return;
 st.exam.end=Math.min(Date.now(),st.exam.start+5400000);st.exam.timeout=auto;st.exam.pos=-1;save();
 if($('dialog').open)$('dialog').close();
 render();toast(auto?'90 分钟已到，请在模考中查看结果':'已交卷，请对照评分点复盘')
}
function tick(){
 if(!active())return;
 let seconds=Math.ceil((st.exam.start+5400000-Date.now())/1000);if(seconds<=0){endExam(true);return}
 document.querySelectorAll('.time').forEach(el=>el.textContent=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':'))
}
function navigateExam(i){
 st.exam.pos=i;save();examPage();tick();scrollTo(0,0)
}
function toggleFlag(i){let e=st.exam;e.flag[i]=!e.flag[i];save();examPage();tick()}
function examPage(){
 const e=st.exam,on=active();
 let header=head('期末闭卷模考','8 道综合题 · 90 分钟 · 满分 100 分。题型、分值与时长均为自测设计。',e?on?`<div class="flex"><div class="ticker flex">${I('clock')}<span class="time"></span></div>${b('finish()','交卷','btn primary')}</div>`:b("begin()","重新模考"):b("begin()","开始计时 "+I('arrow'),'btn orange'));
 if(!e||e.pos===-1){
 let s=e?exam.map((q,i)=>taskScore(i)):[],pointsPaper=s.reduce((x,y)=>x+y,0);
 main.innerHTML=`<div class="narrow stack">${header}<div class="spread wrap">${b("printPaper()","打印空白卷 · A4","btn sm")}${a("review","纸质卷核对 "+I("arrow"))}</div>${!e?`<section class="panel stack"><h3>准备纸笔，完整写出过程</h3><p>前六题共 80 分，在纸上推导，再把指定的结果填进网页。后两题共 20 分，闭卷完成证明和构造，交卷后按给分点自行勾选。</p><div class="note">开始后切换页面或关闭浏览器，计时仍会继续。草稿随输入自动保存。限时内可标记待查题，倒计时结束自动交卷。</div></section>`:
 `<section class="panel stack"><div class="spread wrap"><h2>${e.timeout?'时间到':'已交卷'} · 用时 ${Math.ceil((e.end-e.start)/60000)} 分钟</h2><b class="score">${pointsPaper} / 100</b></div>
 <p>自动核对 ${s.slice(0,6).reduce((a,b)=>a+b,0)} / 80 分，按步骤自评 ${s[6]+s[7]} / 20 分。</p>
 <div class="note">先对照第 7、8 题的解法勾选得分点，分数会随勾选更新。前六题按结果给分，过程分请自行参考步骤复盘。</div>
 <div class="flex wrap">${b('navigateExam(6)','自评第 7 题','btn primary')}${b('navigateExam(7)','自评第 8 题')}${b('navigateExam(0)','逐题复盘','link')}</div></section>`}
 <div class="panel rows">${exam.map((q,i)=>`<div class="lessonrow"><div class="rowicon">${num(i)}</div><div class="spacer"><h3>${esc(q.title)}</h3><small>${i<6?q.fields.length+' 个填空':'书面作答'} · ${points(q)} 分</small></div>${e?b(`navigateExam(${i})`,`${s[i]} / ${points(q)} ${I('right')}`,'btn sm'):`<small>${label(q.topic)}</small>`}</div>`).join('')}</div>
 ${e?`<div class="flex wrap">${s.flatMap((v,i)=>v<points(exam[i])?[a('learn/'+exam[i].topic,'补习 · '+label(exam[i].topic),'pill')]:[]).join('')}</div>`:''}</div>`;return
 }
 let i=e.pos,q=exam[i];
 main.innerHTML=`<div class="narrow">${header}<div class="flex spread wrap mb"><div class="examNums">${exam.map((v,j)=>b(`navigateExam(${j})`,(j+1)+(e.flag[j]?'•':''),`btn sm ${i===j?'primary':on?(v.fields.length?e.answers[j].every(x=>x.trim()):e.texts[j].trim())?'ok':'':taskScore(j)===points(v)?'ok':''}`)).join('')}</div>${on?b(`toggleFlag(${i})`,e.flag[i]?'取消标记':'标记待查','link'):b('navigateExam(-1)','返回成绩单','link')}</div>
 <article class="panel stack examQ"><div class="spread"><h2>${i+1}. ${q.title}</h2><span class="badge noshrink">${on?'':taskScore(i)+' / '}${points(q)} 分</span></div>
 <p>${fmt(q.q)}</p>${eq(q.math)}
 ${q.fields.length?`<div class="fields">${q.fields.map(([t,v,p],j)=>`<label><span>${fmt(t)} <small>(${p} 分)</small></span><input class="input mono ${on?'':matchF(e.answers[i][j],v)?'ok':'bad'}" value="${esc(e.answers[i][j])}" maxlength="25" ${on?'':'readonly'} autocomplete="off" oninput="st.exam.answers[${i}][${j}]=this.value;save()">${on?'':`<small>正确值 ${K(texF(parseF(v)))}</small>`}</label>`).join('')}</div><small>填写精确的整数、分数或有限小数，如 1/2。等值分数可判对。</small>`:''}
 <label>${q.fields.length?'草稿（可选）':'证明与构造（可写在纸上）'}<textarea class="input gap" rows="${q.fields.length?3:7}" placeholder="留存关键步骤，交卷后对照讲评。" ${on?'':'readonly'} oninput="st.exam.texts[${i}]=this.value;save()">${esc(e.texts[i])}</textarea></label>
 ${on?'':`<section class="stack divider review"><h3>解法与结论</h3>${q.steps.map(([t,x,m],j)=>`<div><b>${j+1}. ${fmt(t)}</b><p class="tinygap">${fmt(x)}</p>${eq(m)}</div>`).join('')}<div class="note ok">${fmt(q.answer)}</div>
 ${q.rubric.length?`<h3>对照书面作答勾选得分点</h3>${q.rubric.map(([t,p],j)=>`<label class="rubric"><input type="checkbox" ${e.marks[i][j]?'checked':''} onchange="markPoint(${i},${j},this.checked)"><span>${fmt(t)}</span><b>${p} 分</b></label>`).join('')}<b id="selfScore">本题自评 ${taskScore(i)} 分</b>`:''}${a('learn/'+q.topic,'复习本题知识 '+I('up'))}</section>`}
 <div class="spread">${i?b(`navigateExam(${i-1})`,I('back')+' 上一题','link'):'<span></span>'}${i===7?on?b('finish()','检查并交卷','btn primary'):b('navigateExam(-1)','返回成绩单','btn primary'):b(`navigateExam(${i+1})`,'下一题 '+I('arrow'),'btn primary')}</div></article></div>`
}
function markPoint(i,j,c){
 st.exam.marks[i][j]=c;save();document.querySelectorAll('.examNums button')[i].classList.toggle('ok',taskScore(i)===points(exam[i]));$('#selfScore').textContent='本题自评 '+taskScore(i)+' 分';$('.examQ .badge').textContent=taskScore(i)+' / '+points(exam[i])+' 分'
}



function paperMarkup(){
 return `<div id="paper" aria-hidden="true">${[0,1,2,3].map(n=>`<section class="paperPage"><div class="paperTitle"><h2>线性代数 · 期末模拟卷</h2><b>${n+1} / 4</b></div>
 <div class="spread paperTop"><span>自主练习　｜　闭卷 90 分钟　｜　满分 100 分</span><span>姓名 _______________　得分 ______</span></div>
 ${exam.slice(2*n,2*n+2).map((q,j)=>`<section class="paperQ"><div class="spread"><h3>${n*2+j+1}. ${q.title}</h3><b>${points(q)} 分</b></div><p>${fmt(q.q)}</p>${eq(q.math)}
 ${q.fields.length?`<div class="paperFields">${q.fields.map(([name,v,p])=>`<div>${fmt(name)}　<span class="blankline"></span> <small>(${p} 分)</small></div>`).join('')}</div>`:''}
 <div class="answerSpace"><small>${q.fields.length?'演算过程':'完整作答'}</small></div></section>`).join('')}
 <div class="paperFooter">深大线性代数期末速通　·　原创练习，题型和分值仅供自测<span>${n===3?'全卷结束，请检查作答。':'请翻页继续作答。'}</span></div></section>`).join('')}</div>`
}
function printPaper(){
 let old=$('#paper');if(old)old.remove();
 document.body.insertAdjacentHTML('beforeend',paperMarkup());
 document.body.classList.add('printing');window.print()
}
window.addEventListener('afterprint',()=>{document.body.classList.remove('printing');$('#paper')?.remove()})
function reviewSolutions(){
 if(active()){go('exam');return}
 main.innerHTML=`<div class="narrow stack">${a('exam',I('back')+' 返回模拟卷')}${head('纸质卷核对','每题单独展开。先做完再对照答案和评分点。')}
 ${exam.map((q,i)=>details(`${i+1}. ${q.title}　·　${points(q)} 分`,`<div class="stack"><p>${fmt(q.q)}</p>${eq(q.math)}
 <div class="note ok">${fmt(q.answer)}</div>
 ${q.steps.map(([t,x,m],j)=>`<div><h4>${j+1}. ${fmt(t)}</h4><p class="tinygap">${fmt(x)}</p>${eq(m)}</div>`).join('')}
 ${q.rubric.length?`<div class="note">${q.rubric.map(([v,p])=>`${p} 分　${fmt(v)}`).join('<br>')}</div>`:''}
 ${a('learn/'+q.topic,'回看知识点 '+I('arrow'))}</div>`)).join('')}</div>`
}


const Past=(()=>{

 const papers=pastData, byKey=new Map(papers.map(p=>[p.key,p])), all=papers.flatMap(p=>p.qs), byId=new Map(all.map(q=>[q.uid,q])), book=q=>byKey.get(q.paper);
 const parts=[
 ['det expand','行列式','先找零多的行或列。提因子、换行、倍加三种操作，分别记账。'],
 ['matrix','矩阵运算','先标尺寸。转置会反转乘积的顺序，乘法一般不能交换。'],
 ['inv','求逆、伴随与矩阵方程','把 X 移到同一侧再提取，先查系数可逆性，最后代回原式。'],
 ['rank','初等变换与秩','从阶梯形数主元。乘可逆矩阵不改变秩。'],
 ['system solution','判解与通解','先比较两个秩，再算自由变量数。非齐次通解要加一个特解。'],
 ['dep space','向量组与空间','向量按列放，行化简后回原矩阵取主元列。'],
 ['orth','内积与正交化','先减投影再单位化，最后用两两内积验算。'],
 ['eigen diag sym','特征值与对角化','重根先数独立特征向量。实矩阵要求正交对角化，先验对称。'],
 ['extra','进度表外','教学计划止于 5.4。二次型、正定性等只做拓展。']
 ];
 const group=q=>parts.findIndex(([ts])=>ts.split(' ').includes(q.t)), name=t=>t==='extra'?'进度表外':label(t);
 const kind=['单选','填空','大题','附加'],points=qs=>qs.reduce((n,q)=>n+q.pts,0),count=(qs,f)=>qs.filter(f).length;
 const db=()=>st.past,mark=q=>db().marks[q.uid],retry=()=>count(all,q=>mark(q)==='redo'),done=qs=>count(qs,q=>mark(q)==='ok');
 const courses=[
 ['两卷对练 · 每卷 50 分','先把三类大题做熟','23 A 的四、五、六与 22 B 的四、六、五一一配对。做完一道就换卷，看看同一方法还能不能用。',[['23','四'],['22','四'],['23','五'],['22','六'],['23','六'],['22','五']]],
 ['矩阵方程','提取 X 后，能直接求逆吗？','两份 2019 卷的第六题都是 AX = A + X。先检验 A − I 是否可逆，再比较 3 学分卷的 AX − 2B = X。',[['19','六'],['19a','六'],['20b','四']]],
 ['方程组','从无参数练到参数分支','先做齐次通解，再加非齐次特解，最后练参数取特殊值。分母可能为零时回到原式核对。',[['23','六'],['22','五'],['19a','八'],['19','八'],['20b','七']]],
 ['行列式','四阶题如何少算一步','试着先制造三个零再展开。每行和相同时，把其余列加到第一列，往往就能提公因子。',[['22','三'],['19a','五'],['19','四'],['20b','三'],['20a','21']]],
 ['向量组','由主元列读出线性表示','19 A、19 B、同题 A 与 23 A 都要求取极大无关组。22 B 多问了一步表示的存在性和唯一性。',[['19a','七'],['19','七'],['20b','五'],['23','五'],['22','六']]],
 ['特征值与对角化','什么时候能正交对角化？','两张 2 学分卷没有单列这类大题，但你的计划明确列到 5.4。最后一道题的参考答案值得验算。',[['20a','25'],['20b','二.5'],['20b','二.6'],['20b','八']]]
 ];
 function pair([key,no]){
  let v=byKey.get(key)?.qs||[];
  return v.find(q=>q.no===no)||(key==='20a'?v[+no-1]:null)
 }
 const sets=courses.map(x=>x[3].map(pair).filter(Boolean));
 const paths=courses.slice(1);

 const repeatData=[
  ['求逆或解矩阵方程','22 B 与 23 A 直接求逆。其余四套换成求矩阵 X，移项后要先检查系数矩阵。','19a-17 19-18 20a-24 20b-14 22-13 23-13'],
  ['基础解系与通解','有的只求齐次组的基础解系，有的还要求参数分类或非齐次通解。列数减秩就是自由变量数。','20a-22 23-15 22-14 19a-19 19-20 20b-17'],
  ['极大无关组与线性表示','这五套都要求取极大无关组。22 B 的变体要求判断表示是否唯一，已放入向量组串练。','19a-18 19-19 20b-15 20a-23 23-14'],
  ['四阶行列式计算','五套各出一道独立计算大题。23 A 在基本题里考了行列式单选，另把 n 阶行列式放进附加题。','19a-16 19-15 20a-21 20b-13 22-12'],
  ['矩阵方程能否求逆','2019 两卷第六题都给 AX = A + X。看清矩阵元素，判断两题能不能同样处理。','19-18 19a-17'],
  ['行列式的数乘','22 B 与 23 A 的第三道单选都把行列式当成数乘因子。数一数这个因子一共出现几次。','22-3 23-3'],
  ['极大无关组的变化','20 上第 23 题的四个向量，正是 23 A 第五题的前四个。判断新增的向量是否改变秩。','20a-23 23-14'],
  ['代数余子式求和','2019 两卷填空第 5 题都把一行代数余子式相加。试着替换那一行，再按行展开。','19a-5 19-5'],
  ['对照原答案','这四题的附答有计算或条件问题，先独立算，再用回乘、代入或对称性核对。','20b-8 20b-9 20b-14 20b-18']
 ];
 const offset=courses.length;
 for(const [title,detail,uids] of repeatData){
  courses.push([title,title,detail]);sets.push(uids.split(' ').map(id=>byId.get(id)).filter(Boolean))
 }
 function matches(){
  return `<section class="panel gap pcompare"><div class="spread wrap"><h2>大题反复考什么？</h2><small>固定看主样本 6 套 · 仅基本题 · 每类每卷选 1 道</small></div><div class="pskills">${repeatData.slice(0,4).map(([title,why],i)=>{
   const s=sets[offset+i];
   return `<div><div class="spread"><h3>${title}</h3><b>${s.length} / 6 套</b></div><p>${why}</p><div class="flex wrap">${s.map(q=>link({set:offset+i},q,book(q).short+' '+q.no,'pill')).join('')}${link({set:offset+i},null,'连练 '+I('arrow'))}</div></div>`
  }).join('')}</div></section>
  <section class="panel gap"><div class="spread wrap"><h2>把两道题放一起，看看改了哪儿</h2>${link({set:offset+8},null,'核对 4 道附答有误的题 '+I('arrow'))}</div>
  <div class="pskills">${['移项都能提取 X，但不能直接写逆。对照两次求秩的结果，想想右端能不能落在列空间里。','把 |A| 暂时记成 k，再用 det(kA) = kⁿ det(A)。先判断 n 是几，最后才代数字。','先做四个向量的版本。沿用同一组行变换，把新增向量放在最后一列，观察有没有新主元。','一行代数余子式不依赖这一行的数。把要相加的那行换成全 1，沿该行展开一次即可。'].map((hint,i)=>{
   const k=i+offset+4,[title,why]=repeatData[i+4];
   return `<div><h3>${title}</h3><p>${why}</p><div class="flex wrap">${sets[k].map(q=>link({set:k},q,book(q).short+' '+q.no+' '+I('right'),'pill')).join('')}${b('this.nextElementSibling.hidden=!this.nextElementSibling.hidden','提示','link')}<p class="note" hidden>${hint}</p></div></div>`
  }).join('')}</div></section>`
 }


 const url=(obj={},q)=>'past/train?'+new URLSearchParams({...obj,...q?{q:q.uid}:{}}).toString();
 const link=(obj,q,txt,cls)=>a(esc(url(obj,q)),txt,cls);
 const nav=view=>`<div class="spread wrap mb"><h1>历年真题</h1><div class="tabs pnav">${[['','考点分析'],['library','按卷练习'],['train','专项刷题']].map(([r,v])=>a('past'+(r?'/'+r:''),v,r===view?'active':'')).join('')}${link({status:'redo'},null,`待重练 ${retry()}`,view==='redo'?'active':'')}</div></div>`;
 const svg=`<svg viewBox="0 0 160 116" width="110" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#152c25" stroke-width="2.4"><g transform="rotate(9 85 56)"><rect x="46" y="13" width="76" height="94" rx="7" fill="#ff885e"/></g><g transform="rotate(-8 73 56)"><rect x="33" y="8" width="78" height="96" rx="6" fill="#fff9e9"/><path d="M46 23h30m-30 8h48" stroke-width="3"/><path d="M46 77h45M46 86h34" stroke="#9eac98"/><path d="M54 42h-5v24h5m25-24h5v24h-5"/><path d="M59 48h1m14 0h1m-16 12h1m14 0h1" stroke-width="4"/><circle cx="97" cy="74" r="14" fill="#ffe086"/><path d="m90 74 5 5 10-11" stroke-width="3"/></g></g><path d="M18 24v12m-6-6h12m113 13 6-6m-6 15 10 2" stroke="#ffda83" stroke-width="3"/></svg>`;
 function entry(){
  return `<a href="#past" class="pentry spread">${svg}<div class="spacer"><b>历年真题与考点分析</b><p>去重后 ${papers.length} 套 · ${all.length} 题分步解析 · 可打印</p></div>${I('arrow')}</a>`
 }


 function dashboard(){
  const recent=byId.get(db().last);
  return nav('')+`<section class="phero"><div><div class="pcap">22 B　×　23 A　 /　两份 2 学分卷</div><h2>先练这 <em>50</em> 分，再补特征值</h2><p>求逆 15 分，向量组 15 分，方程组 20 分。两卷这三类大题的分值相同，题目换了问法。</p><div class="flex wrap">${link({set:0},null,'开始 6 题对练 '+I('arrow'),'btn orange')}${recent?link(db().lastOpts||{},recent,'继续上次 · '+book(recent).short+' '+recent.no,'link'):a('past/library','浏览全部试卷 '+I('arrow'))}</div></div><div class="pscore">${[['逆矩阵',15],['向量组',15],['方程组',20]].map(([t,n])=>`<div style="--h:${n*4.2}px"><span>${n}</span><small>${t}</small></div>`).join('')}</div></section>
   <div class="pdeck gap"><section class="panel"><div class="spread wrap"><h2>哪些考点反复出现？</h2><div class="tabs" id="pModes"></div></div><div id="heat"></div></section>
   <section class="stack ppaths"><div class="spread"><h2>按题型串练</h2>${link({},null,'全部 '+all.length+' 题 '+I('right'))}</div>${paths.map(([subtitle,title,desc],i)=>`<a href="#past/train?set=${i+1}"><div class="spread"><small>${subtitle} · ${sets[i+1].length} 题</small>${I('arrow')}</div><h3>${title}</h3><p>${desc}</p></a>`).join('')}</section></div>
   ${matches()}<section class="panel gap"><div class="spread wrap"><h2>卷型差异会影响复习顺序</h2>${a('past/library','看每套分值和来源 '+I('right'))}</div>
   <div class="pevidence">${[
   ['从 30 分单选看概念陷阱','22 B、23 A 都是 10 道单选共 30 分，余下 70 分是大题。注意充分与必要条件，或把“至少一个”改成“都”的干扰项。先写反例再看选项。',{type:'单选',sample:'two'},'对练 20 道单选'],
   ['用一套卷补第 5 章','同题 A 的第八题给了特征值与正交对角化 16 分。题中矩阵不对称，给出的正交矩阵无法满足要求。先自己做，再对照解析。',{set:5},'练特征值与纠错'],
   ['最后再碰附加题','两份 2019 卷、22 B、23 A 等卷在基本题外另列 30 分。证明题常用齐次解、秩和行列式展开。先把基础解系与极大无关组写完整。',{type:'附加'},'集中练附加题']
   ].map(([h,d,f,cta])=>`<div><h3>${h}</h3><p>${d}</p>${link(f,null,cta+I('arrow'))}</div>`).join('')}</div></section>
   <p class="small muted gap">依据所给 9 份资料，合并同题版本后共 ${papers.length} 套。年份、学分和卷型并不统一，频次只描述样本。复习范围仍以${a('guide','本学期教学计划')}为准。</p>`
 }
 let scope='core';
 function heat(which){
  scope=which;
  $('#pModes').innerHTML=[['core','主样本 6 套'],['all','全部 8 套'],['two','2 学分两套']].map(([k,v])=>b(`Past.heat('${k}')`,v,k===which?'active':'')).join('');
  const ps=sample(which), qs=ps.flatMap(p=>p.qs.filter(q=>!q.bonus)), ptotal=points(qs);
  const rows=parts.map(([ids,title,tip],g)=>{
   let pick=qs.filter(q=>group(q)===g), weights=ps.map(p=>points(pick.filter(q=>q.paper===p.key)));
   return {g,title,tip,weights,c:weights.filter(Boolean).length,pts:points(pick),n:pick.length}
  }).sort((x,y)=>y.c-x.c||y.pts-x.pts);
  $('#heat').innerHTML=`<p class="small muted tinygap">格内为基本题分值，窄屏可横滑。点数字看该卷原题，点考点名集中练习。</p>
   <div class="pscroll"><table class="pheat"><thead><tr><th>主考点</th><th>出现卷数</th>${ps.map(p=>`<th>${p.short}</th>`).join('')}<th>共计</th></tr></thead>
   <tbody>${rows.map(({g,title,weights,c,pts,n})=>{
    const opts={group:g,sample:which,base:1};
    return `<tr><th>${pts?link(opts,null,title):title}</th><td><strong>${c}</strong> / ${ps.length}</td>${weights.map((v,i)=>`<td>${v?link({group:g,paper:ps[i].key,base:1},null,v,'heat'+(v<10?1:v<20?2:3)):'<span>–</span>'}</td>`).join('')}<td>${pts} 分</td></tr>`
   }).join('')}</tbody></table></div>
   <div class="spread wrap pbelow"><span>${ps.length} 套 · ${qs.length} 道基本题 · 共 ${ptotal} 分</span><span>分值低 <i></i><i></i><i></i> 高</span></div>
   <p class="note gap">${which==='core'?'主样本排除符号残缺的 2017 A 和年份、答案有冲突的第二学期 A。':which==='all'?'含 2017 A 和年份存疑卷，缺字题按能识别的题型归类。':'只看课程编号与学分均相同的 22 B 和 23 A。'}同题 A 合并 2024 标注版与 2020–21 下。每题只记一个主考点，综合题按整题归类，附加题另列。横线表示没有以此为主的基本题。</p>
   <div class="pfocus">${rows.filter(x=>x.pts&&x.g!==8).sort((x,y)=>y.pts-x.pts).slice(0,3).map(({g,title,tip,pts,n})=>`<div><b>${title}</b><small>${n} 题 · 占总分 ${(100*pts/ptotal).toFixed(1)}%</small><p>${tip}</p></div>`).join('')}</div>`
 }
 function sample(k){return k==='two'?papers.slice(0,2):k==='core'?papers.slice(0,6):papers}
 function library(){
  return nav('library')+`<div class="note mb">9 份资料合为 8 套，可按卷序逐题作答。题干按原卷整理，58 道单选可直接点选判分，2017 A 第一大题第 2 小题的选项缺字，改为直接求解。网页版不附带原始扫描件。</div><div class="plib">${papers.map(p=>{
   const q=p.qs,scores=kind.map(k=>points(q.filter(x=>x.type===k)));
   return `<section class="panel stack"><div class="spread wrap"><h2>${p.name}</h2><span class="badge">${p.info}</span></div><div><div class="pbar">${scores.map((n,i)=>n?`<div style="flex:${n}"></div>`:'<div hidden></div>').join('')}</div><div class="plegend">${scores.map((n,i)=>n?`<span>${kind[i]} ${n}</span>`:'<span hidden></span>').join('')}</div></div>
    <div><p>${p.tips}</p><p class="muted small tinygap">${p.source}</p></div>
    <div class="spread wrap">${link({paper:p.key},null,`按卷练习 · ${done(q)}/${q.length} `+I('arrow'),'btn primary sm')}</div></section>`
  }).join('')}</div>`
 }


 let opts={},curr,subset,step=0,choice='';
 const getlist=o=>(sets[+o.set]||all).filter(q=>
 (!o.sample||sample(o.sample).includes(book(q)))&&(!o.paper||q.paper===o.paper)&&(!o.base||!q.bonus)&&
 (!o.type||q.type===o.type)&&(!o.t||q.t===o.t)&&(!o.group||group(q)===+o.group)&&
 (!o.status||(o.status==='new'?!mark(q):o.status==='notes'?db().notes[q.uid]?.trim():mark(q)===o.status))&&
 (!o.search||[q.q,q.tag,name(q.t),q.no,book(q).name].join(' ').toLowerCase().includes(o.search.toLowerCase())));
 const select=(k,placeholder,items)=>`<select aria-label="${placeholder}" onchange="Past.filter('${k}',this.value)"><option value="">${placeholder}</option>${items.map(([key,txt])=>`<option value="${key}" ${key==opts[k]?'selected':''}>${txt}</option>`).join('')}</select>`;
 function filter(key,v){
  let o={...opts};
  if(key==='paper'&&v)delete o.sample;
  if(key==='type'&&v==='附加')delete o.base;
  if(key==='t'&&v)delete o.group;
  if(v)o[key]=v;else delete o[key];
  go(url(o));
 }
 function filters(){
  const c=courses[+opts.set];
  const labels={set:c?.[0],base:opts.base?'仅基本题':'',sample:{core:'主样本 6 套',two:'两份 2 学分卷',all:'全部 8 套'}[opts.sample],group:parts[+opts.group]?.[1],search:opts.search};
  const chips=Object.entries(labels).filter(([k,v])=>v).map(([k,v])=>b(`Past.filter('${k}','')`,esc(v)+'　×','pill')).join('');
  return `<div class="pfilters mb">${select('paper','全部试卷',papers.map(p=>[p.key,p.name]))}${select('t','全部专题',[...ids,'extra'].map(t=>[t,name(t)]).filter(([t])=>all.some(q=>q.t===t)))}${select('type','全部题型',kind.map(k=>[k,k]))}${select('status','全部状态',[['new','还没标记'],['redo','待重练'],['ok','已掌握'],['notes','有笔记']])}<form onsubmit="event.preventDefault();Past.filter('search',this.elements.kw.value.trim())"><input name="kw" placeholder="搜题干、考点…" aria-label="搜索真题" type="search" value="${esc(opts.search)}">${b("Past.filter('search',this.form.elements.kw.value.trim())",'搜索','btn sm')}</form>${a('past/train','重置')}</div>
   ${chips?`<div class="flex wrap mb pchips">${chips}${c?`<span class="small muted">${c[2]}</span>`:''}</div>`:''}`
 }
 function index(){
  return `<div class="spread wrap ptotal"><b>${subset.length} 题 · ${points(subset)} 分</b><small>掌握 ${done(subset)} / ${subset.length}</small></div><div class="pindex">${subset.map(q=>link(opts,q,`<span><b>${book(q).short}　${q.no}</b><small>${q.pts} 分${mark(q)==='ok'?'　✓':mark(q)==='redo'?'　重练':''}</small></span><span>${q.tag}</span>`,'pitem '+(q===curr?'current ':'')+(mark(q)||''))).join('')}</div>`
 }
 function jump(){
  const box=$('.pindex'), item=$('.pitem.current');
  if(!box||!item)return;
  box.scrollTop=item.offsetTop-box.clientHeight/2+item.offsetHeight/2;box.scrollLeft=item.offsetLeft-box.clientWidth/2+item.offsetWidth/2;
 }
 function rating(){
  const k=mark(curr);
  return `<div class="flex wrap">${b(`Past.rate('redo')`,k==='redo'?'已加入待重练 ✓':'加入待重练','btn sm '+(k==='redo'?'bad':''))}${b(`Past.rate('ok')`,k==='ok'?'已掌握 ✓':'标记掌握','btn sm '+(k==='ok'?'ok':''))}${k?b("Past.rate('')",'撤销标记','link'):''}</div>`
 }
 function rate(v){
  if(v)db().marks[curr.uid]=v;else delete db().marks[curr.uid];
  save();
  $('#prating').innerHTML=rating();$('#pidx').innerHTML=index();jump();
  $('.pnav a:last-child').textContent='待重练 '+retry();
  if(opts.status&&opts.status!=='notes'&&!getlist(opts).includes(curr))$('#pstat').textContent='标记已更新，切换下一题后重新筛选。';
 }
 function solve(n){
  const q=curr,m=q.s.length;
  step=Math.min(m,Math.max(0,n));
  $('#psteps').innerHTML=`<div class="spread wrap"><h3>分步解析</h3><div class="flex">${step?b('Past.solve(0)','收起','link'):''}${step<m?b(`Past.solve(${m})`,'查看完整解析','link'):''}</div></div>
   ${step&&q.note?`<div class="note accent tinygap"><b>原卷说明　</b>${fmt(q.note)}</div>`:''}
   ${q.s.slice(0,step).map((s,i)=>`<div class="pstep"><b>${num(i)}</b><p>${fmt(s)}</p></div>`).join('')}
   ${step===m?`<div class="note ok gap"><b>答案　</b>${fmt(q.a)}</div>`:`<div class="gap">${b('Past.solve('+(step+1)+')',`${step?'展开下一步':'先看第一步'} · ${step+1}/${m} `+I('arrow'),'btn primary')}</div>`}`
 }

 function choose(v){
  choice=v;
  const good=curr.a[0];
  $('#pchoices').innerHTML=`<div class="options">${curr.choices.map((text,i)=>{
   let ch=letters[i];return `<button type="button" class="opt ${choice?(ch===good?'ok':ch===choice?'bad':''):''}" onclick="Past.choose('${ch}')" aria-label="${ch}" aria-describedby="past-choice-${ch}" aria-pressed="${choice===ch}"><b>${ch}</b><span class="opttext" id="past-choice-${ch}">${fmt(text)}</span>${choice&&ch===good?I('check'):''}</button>`
  }).join('')}</div>`+(choice?`<div class="spread tinygap"><span class="${v===good?'passed':'failed'}">${v===good?'答对了，已标记掌握。':'正确选项为 '+good+'，已加入待重练。'}</span>${b("Past.choose('');Past.solve(0)",'再做一次','link')}</div>`:'');
  if(v){rate(v===good?'ok':'redo');solve(curr.s.length)}
 }

 function booklet(qs){
  const heads=['两卷六题对练','求逆矩阵','向量组与线性表示','基础解系与通解'];
  const notes=['每卷各取 50 分，先在纸上独立作答，再按题型核对。2022 B 年份按文件名标注，解析为重新推导。','第一题看第一列里的 1，先换行省掉分数。第二题看第三列的两个 0，沿列展开更快。','一题用主元列定位极大无关组，一题用参数判断能否表示。两题都可以把原向量按列排成矩阵。','两题都有五个未知量和两个主元。齐次题写三个基础解向量，非齐次题还要给出原方程组的一个特解。'];
  const check=['','把逆矩阵右乘回原矩阵，乘积对角线上要全是 1。若用伴随矩阵法，先转置代数余子式矩阵。','在原矩阵中圈出主元列。遇到参数时，把导致主元为零的取值单独代回，比较表示是否唯一。','把每个基础解向量代入齐次方程，把特解代入非齐次方程。最后核对自由参数个数等于列数减秩。'];
  const header=(i)=>`<div class="btop"><b>线代自习室　/　深圳大学历年真题</b><b>${i?'逐题解析　0'+i:'2023 A　×　2022 B'}</b></div><h1>${heads[i]}</h1><div class="bintro">${notes[i]}</div>`;
  const footer=(i)=>`<div class="bfoot"><span>线性代数　·　两卷各 50 分　 /　 2 学分卷</span><b>0${i+1}　/　04</b></div>`;
  const label=(q,j)=>`<div class="btitle"><b>${num(j)}　${book(q).name}　·　第 ${q.no} 题</b><b>${q.pts} 分</b></div>`;
  return [0,1,2,3].map(i=>`<article class="bpage ${i?'':'bfirst'}">${header(i)}<div class="bmain">${i?qs.slice(2*i-2,2*i).map((q,j)=>`<div class="bsolution">${label(q,2*i-2+j)}${q.s.map((s,k)=>`<p><b>${k+1}</b><span>${fmt(s)}</span></p>`).join('')}<div class="bans">${fmt(q.a)}</div></div>`).join(''):qs.map((q,j)=>`<div class="btask">${label(q,j)}<p>${fmt(q.q)}</p></div>`).join('')}</div>${i?`<div class="bcheck"><b>交卷前检查　</b>${check[i]}</div>`:''}${footer(i)}</article>`).join('')
 }


 function printMenu(){
  const d=$('dialog');
  d.innerHTML=`<h2>打印当前题组</h2><p class="gap">将按列表顺序排版 ${subset.length} 道题。原卷缺字的题沿用网站标注的假设，选择题不显示作答记录。</p><div class="flex wrap gap">${b("document.querySelector('dialog').close()","取消")}${b("Past.printSet(true)","题目和解析")}${b("Past.printSet(false)","只打印题目","btn primary")}</div>`;
  d.showModal()
 }
 function printSet(withSolutions){
  $('dialog').close();
  const page=document.createElement('div');page.id='pastSheet';
  const title=byKey.get(opts.paper)?.name||courses[+opts.set]?.[0]||'专项练习';
  page.innerHTML=`<h1>线性代数　·　${title}</h1><p class="psub">深圳大学历年试卷整理　/　${subset.length} 题　/　${withSolutions?'题目与解析':'自测练习'}${subset.some(q=>q.paper==='17')?'　　2017 卷缺失的符号按推定条件处理。':''}</p>`+subset.map((q,i)=>`<section>
    <div class="ptask"><div><b>${num(i)}　${book(q).short}　${q.no}　·　${q.type} ${q.pts} 分</b>${q.t==='extra'?'　进度表外':''}</div><p>${fmt(q.stem||q.q)}</p>${q.choices?`<div class="pcopts">${q.choices.map((v,j)=>`<div>${letters[j]}．${fmt(v)}</div>`).join('')}</div>`:''}</div>
    ${withSolutions?`<div class="psol">${q.note?`<p><b>原卷说明　</b>${fmt(q.note)}</p>`:''}${q.s.map((s,j)=>`<p><b>${j+1}. </b>${fmt(s)}</p>`).join('')}<p><b>答案　</b>${fmt(q.a)}</p></div>`:''}</section>`).join('');
  if(withSolutions&&opts.set==='0'&&subset.length===6){page.classList.add('booklet');page.innerHTML=booklet(subset)}
  $('#pastSheet')?.remove();document.body.append(page);document.body.classList.add('pastprinting');window.print();
 }
 window.addEventListener('afterprint',()=>{document.body.classList.remove('pastprinting');$('#pastSheet')?.remove()})

 function work(){
  const q=curr,p=book(q),j=subset.indexOf(q),prev=subset[j-1],next=subset[j+1];
  const mc=q.choices;
  const nextline=`<div class="spread wrap pfoot">${prev?link(opts,prev,I('back')+' 上一题'):'<span></span>'}<small>${j+1} / ${subset.length}</small>${next?link(opts,next,'下一题 '+I('arrow'),'btn primary sm'):a('past/library','返回选卷 '+I('arrow'),'btn sm')}</div>`;
  return `<section class="panel pquestion">
  <div class="spread wrap"><div class="eyebrow">${p.name}　·　第 ${q.no} 题</div></div>
  <div class="flex wrap tinygap"><b>${q.type} · ${q.pts} 分</b><span class="badge">${q.tag}</span>${q.t==='extra'?'<span class="badge bad">进度表外</span>':a('learn/'+q.t,'复习精讲 '+I('up'))}${q.note?'<small>解析含原卷说明</small>':''}</div>
  ${q.paper==='17'?`<div class="note accent tinygap">原文件有缺字。补全的算式仅用于练习，请结合解析中的假设阅读。</div>`:''}
  <div class="pstem">${fmt(q.stem||q.q)}</div>
  ${mc?'<div id="pchoices" class="mb"></div>':q.type==='单选'?'<p class="small muted mb">此题选项缺少关键符号，请直接写出公式后对照解析。</p>':''}
  ${details(db().notes[q.uid]?'我的草稿与笔记':'写草稿或记下卡住的一步',`<textarea class="input" rows="4" aria-label="真题草稿" placeholder="草稿自动保存" oninput="Past.note(this.value)">${esc(db().notes[q.uid])}</textarea>`)}
  <div id="psteps"></div><div class="spread wrap gap"><div id="prating">${rating()}</div>${b("Past.printMenu()","打印这组题","link")}${link({t:q.t},null,'练同一专题 '+I('arrow'))}</div><p class="small muted" id="pstat"></p>${nextline}</section>`
 }
 function train(query){
  let {q,...f}=Object.fromEntries(new URLSearchParams(query));opts=f;
  subset=getlist(opts);curr=subset.find(v=>v.uid===q)||subset[0];step=0;choice='';
  main.innerHTML=nav(opts.status==='redo'?'redo':'train')+filters()+(!curr?`<div class="panel stack"><h3>${opts.status==='redo'?'当前没有待重练的真题':'没有符合条件的真题'}</h3><p>可以更换筛选条件，或从历年试卷开始。</p><div class="flex">${a('past/train','看全部真题','btn')}${a('past/library','选一套卷 '+I('arrow'),'btn primary')}</div></div>`:`<div class="pworkspace"><aside class="panel" id="pidx">${index()}</aside>${work()}</div>`);
  if(curr){
   db().last=curr.uid;db().lastOpts={...opts};delete db().lastOpts.status;save();solve(0);if($('#pchoices'))choose('');
   jump();requestAnimationFrame(()=>{jump();if(route==='past'&&curr&&innerWidth<=820&&$('#pidx')&&(q||opts.set||opts.paper||opts.t||opts.group||opts.search))$('#pidx').scrollIntoView({block:'start'})})
  }
 }


 function view(arg){
  let [v,query]=(arg||'').split('?');
  if(v==='train')return train(mathRules.valid('past/'+arg)?query:'');
  if(v==='library'){main.innerHTML=library();return}
  main.innerHTML=dashboard();heat(scope)
 }
 function related(t){const n=count(all,q=>q.t===t);return n?link({t},null,'相关真题 · '+n+' 题','pill'):''}
 function missed(){return retry()?`<div class="panel spread wrap"><div><h3>历年真题 · ${retry()} 题待重练</h3><small>复算后点击「标记掌握」移出。</small></div>${link({status:'redo'},null,'重练真题 '+I('arrow'),'btn primary')}</div>`:''}
 return {printMenu,printSet,entry,heat,view,related,missed,retry,choose,solve,filter,rate,note(s){db().notes[curr.uid]=s;save()},sets,all,group}

})();
