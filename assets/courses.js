window.courseNav=(()=>{
 'use strict';
 const course=document.documentElement.dataset.course;
 const root=new URL('../',location.href);
 const subjects={c:['C 语言','C_','c/'],calc:['高数 A(1)','∫','calc/'],la:['线性代数','λ','la/'],ielts:['大英','Aa','ielts/']};
 const name=subjects[course][0];
 const links=()=>Object.entries(subjects).map(([k,[txt,mark,url]])=>
   `<a href="${new URL(url,root).href}" data-subject="${k}" ${course===k?'aria-current="page"':''}><span aria-hidden="true">${mark}</span>${txt}</a>`).join('');
 const logo=document.querySelector('header .logo');
 logo.insertAdjacentHTML('beforebegin',`<a class="hub-link" href="${root.href}" data-hub aria-label="返回四科首页" title="返回四科首页"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="6" height="6" rx="1.5"/><rect x="12" y="2" width="6" height="6" rx="1.5"/><rect x="2" y="12" width="6" height="6" rx="1.5"/><rect x="12" y="12" width="6" height="6" rx="1.5"/></svg><span>首页</span></a>`);
 logo.insertAdjacentHTML('afterend',`<div class="switcher"><button id="course-toggle" aria-controls="course-list" aria-expanded="false">换课 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2 4 4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
 <div id="course-list" hidden>${links()}<small>同一账号 · 四科进度独立</small></div></div>`);
 const toggle=document.querySelector('#course-toggle'),list=document.querySelector('#course-list');
 function display(show){list.hidden=!show;toggle.setAttribute('aria-expanded',String(show))}
 toggle.onclick=()=>display(list.hidden);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){display(false);toggle.focus()}});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.switcher'))display(false)});
 document.addEventListener('click',async e=>{
   if(!e.target.closest('.switcher'))display(false);
   const a=e.target.closest('a[data-subject],a[data-hub]');
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
   e.preventDefault();display(false);
   if(a.dataset.subject===course)return;
   if(!window.studyCloud||await studyCloud.leave())location.assign(a.href);
 });
 const tabs=()=>`<div class="course-tabs" aria-label="切换课程">${links()}</div>`;
 return {course,name,tabs};
})();
