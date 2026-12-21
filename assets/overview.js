// Only coarse counts and the location label are rendered. Keep personal text in the course itself.
window.overview=(()=>{
 'use strict';
 const specs={
  c:{title:'C 语言程序设计',key:'szu-c-sprint-v2',hint:'指针推演 · 在线编程',
    ids:'io loop array matrix str ptr record recur heap',names:'输入与函数 循环与数位 一维数组 二维矩阵 字符串 指针 结构体 递归 动态内存'},
  calc:{title:'高等数学 A(1)',key:'szu-calc-a1-2026-v1',hint:'函数图解 · 大题训练',
    ids:'lim cont diff mvt taylor shape anti def improper area ode1 ode2',names:'函数与极限 连续与间断 求导与微分 中值定理 洛必达与泰勒 函数图形与曲率 不定积分 定积分 反常积分 定积分应用 一阶与降阶 二阶线性方程'},
  la:{title:'线性代数',key:'szu-la-sprint-v1',hint:'矩阵推演 · 历年真题',
    ids:'det expand matrix inv rank system dep space solution orth eigen diag sym',names:'行列式与逆序数 行列式的化简 矩阵与运算 求逆与分块 初等变换与秩 方程组的判定 线性相关性 秩、基与维数 方程组解的结构 内积与正交化 特征值与特征向量 相似与对角化 对称矩阵对角化'},
  ielts:{title:'大学英语',key:'ielts.studyroom.v1',hint:'听说读写 · 单词听写'}
 };
 const total=items=>Object.keys(items||{}).length;
 const marked=items=>Object.values(items||{}).filter(Boolean).length;
 function numbers(k,s){
   if(k==='ielts')return [['完成练习',total(s.done),38],['掌握词条',marked(s.vocab?.known),316],['辨析答对',marked(s.vocab?.answers),86]];
   const ids=specs[k].ids.split(' ');
   const answers=new Set(Object.keys(s.answers||{}));
   let n=0;
   for(const id of ids)for(let i=0;i<4;i++)if(answers.has(id+(k==='calc'?'_':'')+i))n++;
   return [['已读专题',marked(s.read),ids.length],['小测作答',n,ids.length*4],
     k==='c'?['编程通过',marked(s.solved),13]:
     k==='calc'?['大题掌握',(s.ok||[]).filter(x=>!x.startsWith('ex')).length,24]:
     ['真题掌握',Object.values(s.past?.marks||{}).filter(x=>x==='ok').length,165]]
 }
 const place=(title,i,n)=>!n?title:`${title} · 第 ${Math.min(n,(Number(i)||0)+1)}/${n} 题`;
 function english(s){
   const run=s.vocab?.run;
   const path=s.resume||(run&&!run.done?'vocab/'+run.mode:s.last||(!s.diag?.done&&s.diag?'diag':''));
   if(!path)return '';
   const [r,x,y]=path.split('/');
   if(r==='diag')return s.diag?.done?'摸底报告':place('英语摸底',s.diag?.i,10);
   if(r==='peel')return '写作结构练习';
   if(r==='vocab'){
     if(['listen','cards'].includes(x)){
       const kind=x==='listen'?'单词听写':'单词翻卡';
       return run?.mode===x&&!run.done?`${kind} · 第 ${run.i+1}/${run.ids.length} 个`:kind
     }
     return x==='links'?'关联记忆 · 第 '+((s.vocab?.group||0)+1)+' 组':x==='wrong'?'听写错词':'单词表速通'
   }
   const title={s:'口语',r:'阅读',l:'听力',t1:'小作文',t2:'大作文'}[r];
   return title?title+' · 练习 '+(+x+1)+(r==='s'?' · Part '+(+y+1):''):''
 }
 function locationLabel(k,s){
   if(k==='ielts')return english(s);
   if(!s.resume)return '';
   const [page,id]=s.resume.split('/');
   const {ids,names}=specs[k],topic=x=>names.split(' ')[ids.split(' ').indexOf(x)]||'';
   if(page==='learn')return topic(id)||'专题精讲';
   if(page==='solve')return id==='free'?'自由编程区':topic(id)?topic(id)+' · 编程练习':'模考编程题 '+id.slice(-1);
   if(page==='q'||page==='quiz'){
     const q=k==='c'?s[s.currentQuiz]||s.diag||s.practice:k==='la'?s.session:s.sessions?.[id];
     const label=({diag:'摸底测试',check:'摸底测试',wrong:'错题重练',mix:'易错点',all:'综合练习'})[q?.type]||topic(q?.type)||'专题小测';
     return q?.done?label+' · 报告':place(label,q?.pos,q?.keys?.length)
   }
   if(page==='hand'&&id)return id.startsWith('ex')?'模考重练 · 第 '+(+id.slice(2)+1)+' 题':topic(id.split('_')[0])+' · 大题 '+(+id.split('_')[1]+1);
   if(page==='practice'||page==='example')return (topic(id)||'专题')+(page==='practice'?' · 计算练习':' · 例题');
   if(page==='past'){
     const ref=s.past?.last?.split('-');
     return id?.startsWith('train')&&ref?'历年真题 · '+ref[0].toUpperCase()+' 卷 · 第 '+ref[1]+' 题':'历年真题'
   }
   if(page==='test')return '模考 · 第 '+(+id+1)+' 题';
   if(page==='exam'&&s.exam&&!s.exam.end)return '模考 · 第 '+(s.exam.pos+1)+' 题';
   return {exam:k==='c'?'编程模考':'模拟考试',hand:'大题训练',lab:'推演实验室',sheet:'考前速查',miss:'错题本',guide:'复习说明',bridge:'两小时快练',review:'模考讲评'}[page]||''
 }
 function info(k,s={}){
   const metrics=numbers(k,s);
   const time=Number(s.savedAt);
   return {metrics,place:locationLabel(k,s),time:Number.isSafeInteger(time)&&time>1?time:0}
 }
 function guest(k){
   const state=JSON.parse(localStorage.getItem(specs[k].key)||'{}')||{};
   if(k==='ielts')state.vocab=JSON.parse(localStorage.getItem('ielts.lexicon.v2')||'{}');
   return info(k,state)
 }
 return {specs,info,guest}
})();
