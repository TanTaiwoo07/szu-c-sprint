(() => {
  'use strict';
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const cells = (n, render) => Array.from({length:n}, (_,i) => render(i)).join('');

  // State at the end of each full expression. The pointer and the value
  // read by a post-increment do not necessarily refer to the same slot.
  const ptr = {
    title: '指针和数据，谁变了？',
    frames: [
      ['int a[] = {4, 8, 12}, *p = a;',
       '箭头标出 p 现在指向的位置。先预测下一句 *p++ 的结果，比较箭头和数组里各个数的变化。',
       0, [4,8,12], []],
      ['int x = *p++;',
       '按 *(p++) 读。旧指针指向 4，所以 x 得到 4。语句结束时 p 已指向下一格，数组原封不动。',
       1, [4,8,12], [4]],
      ['int y = (*p)++;',
       '括号让 ++ 作用于当前元素。先把旧值 8 交给 y，再把 a[1] 增到 9。p 留在原位。',
       1, [4,9,12], [4,8], 1],
      ['int z = *++p;',
       '按 *(++p) 读。前置自增先把 p 移到 a[2]，再读出 12，所以 z 等于 12。',
       2, [4,9,12], [4,8,12]],
      ['int w = ++*p;',
       '按 ++(*p) 读。先把 a[2] 从 12 改成 13，表达式也取新值 13。对比 y 的后置自增。',
       2, [4,9,13], [4,8,12,13], 2],
      ['p -= 2;',
       'p 从下标 2 退到 0，已写入的 9 和 13 仍在。此时 *p 为 4，p[1] 为 9，*(p+2) 为 13。',
       0, [4,9,13], [4,8,12,13]]
    ],
    view([,,p,a,vars,write]) {
      return `<div class="tr-array">${cells(3,i=>`
        <div class="tr-slot ${i===p?'tr-on':''}">
          <small>${i===p?'p ↓ ':''}a[${i}]</small>
          <b class="${i===write?'tr-saved':''}">${a[i]}</b>
        </div>`)}</div>
        <div class="tr-vars">${cells(4,i=>`<span class="${i===vars.length-1 && p!==0?'tr-saved':''}">${'xyzw'[i]}=${vars[i]??'·'}</span>`)}</div>`;
    }
  };

  const recur = {
    title: '递归如何拼出 −304',
    frames: [
      ['itostr(-304, str);',
       '从上往下看三层调用。先保留本层的余数 −4，把去掉个位的 −30 交给下一层。问号表示尚未写入。',
       0, '', 0],
      ['itostr(-30, str);',
       '本层余数为 0，这一位以后也要写。上一层的 −4 还保存在自己的局部变量里。',
       1, '', 0],
      ['itostr(-3, str);',
       '只剩一位，递归到此为止。这是唯一负责写负号的一层。三个调用都拿到了同一块数组的地址。',
       2, '', 0],
      [String.raw`str[0]='-'; str[1]='3'; str[2]='\0';`,
       '最深层写入负号、数字 3 和终止符，得到完整的短串。返回上一层后，应该从下标 2 接着写。',
       2, '-3', 0],
      [String.raw`str[2]='0'; str[3]='\0';`,
       '回到 −30 这一层，找到原终止符，用字符 0 覆盖它，再补新的终止符。字符 0 本身也占一格。',
       1, '-30', 2],
      [String.raw`str[3]='4'; str[4]='\0';`,
       '回到 −304 这一层。只对余数 −4 取反，写入字符 4，终止符移到下标 4。',
       0, '-304', 3],
      ['puts(str);',
       '所有调用都已返回。主函数从下标 0 读到终止符，输出 −304 并换行。下一次调用还能复用这个数组。',
       -1, '-304', 5]
    ],
    view([,,active,s,start],k) {
      const nums=[-304,-30,-3];
      return `<div class="tr-caption">调用层次<span>num 与原始余数</span></div>
        <div class="tr-frames">${cells(3,i=>{
          const future=i>k, returned=!future && i>active;
          const state=future?'未调用':returned?'已返回':i!==active?'等待':k<2?'下潜':k===2?'到达出口':'写入';
          return `<div class="${future?'tr-future':returned?'tr-saved':i===active?'tr-on':''}">
            <b>${future?'·':nums[i]}</b><small>${future?'·':'余 '+(nums[i]%10)}</small><span>${state}</span>
          </div>`;
        })}</div>
        <div class="tr-caption">str<span>只看前 5 格</span></div>
        <div class="tr-bytes">${cells(5,i=>{
          const c=!s||i>s.length?'?':i===s.length?'\\0':s[i];
          return `<div><small>[${i}]</small><b class="${c==='?'?'tr-future':i>=start?'tr-on':'tr-saved'}">${c}</b></div>`;
        })}</div>`;
    }
  };

  const grid=[[4,4,4],[2,3,7],[3,8,4]];
  const row=grid.map(r=>Math.max(...r));
  const col=grid[0].map((_,j)=>Math.min(...grid.map(r=>r[j])));
  const matrix = {
    title: '并列最大值里找鞍点',
    frames: [
      ['a[i][j] == rowMax[i] && a[i][j] == colMin[j]',
       '行最大、列最小，两个条件都要满足。这里下标从 0 开始。先看第 0 行，三个 4 都可能入选。'],
      ['int rowMax[] = {4, 7, 8};',
       '每行的最大值记在右边。第 0 行有三个并列最大值，保存最大值就好，别只存第一个最大值的列号。'],
      ['int colMin[] = {2, 3, 4};',
       '每列的最小值记在下边。下标为 2 的列也有两个并列最小值。接下来用两个边上的值核对每个候选格。'],
      ['a[0][0]    4 == 4 && 4 == 2',
       '第一个 4 虽然是行最大，但同列还有 2，所以它落选。如果每行只查第一个最大值，就会在这里错过答案。'],
      ['a[0][1]    4 == 4 && 4 == 3',
       '第二个 4 的正下方是 3。虽然同样是行最大，这个 4 也不能通过列最小的检查。'],
      ['a[0][2]    4 == 4 && 4 == 4',
       '第三个 4 同时等于右侧的行最大值和下方的列最小值。记下下标 (0, 2)。同列还有一个 4，不影响判定。'],
      ['a[1][2] = 7    a[2][1] = 8',
       '题面保证至多一个鞍点，找到后即可停。再核对一下其余两行。7 所在列最小值为 4，8 所在列最小值为 3，都落选。'],
      ['4 1 3',
       '鞍点的值是 4，数组下标为 (0, 2)。题面行号和列号从 1 开始，输出第 1 行、第 3 列。若扫完整个矩阵都未找到，才输出 null。']
    ],
    view(_,k) {
      const head=k>=3 && k<=5 ? k-3 : -1;
      const drawn = grid.map((r,i)=>`<tr><th scope="row">i=${i}</th>${r.map((x,j)=>{
        const max=x===row[i], min=x===col[j];
        const current=i===0 && j===head;
        const done=k>=6 || i===0 && k>=j+3;
        let cls='', label='';
        if(k===1 && max || k===2 && min) cls='tr-on';
        if(done && max){ cls=min?'tr-saved':'tr-no'; label=min?'✓':'×'; }
        if(current) cls+=' tr-focus';
        return `<td class="${cls}">${x}<span>${label}</span></td>`;
      }).join('')}<td class="tr-edge ${i===0 && head>=0 || i>0 && k===6?'tr-on':''}">${k>=1?row[i]:'·'}</td></tr>`).join('');
      return `<table class="tr-grid" aria-label="矩阵和各行各列的极值">
        <thead><tr><th></th>${cells(3,j=>`<th scope="col">j=${j}</th>`)}<th scope="col">行最大</th></tr></thead>
        <tbody>${drawn}<tr><th scope="row">列最小</th>${cells(3,j=>`<td class="tr-edge ${j===head||k===6&&j>0?'tr-on':''}">${k>=2?col[j]:'·'}</td>`)}<td></td></tr></tbody>
        </table>`;
    }
  };

  window.mountTrace = function mountTrace(el, id) {
    const data = ({ptr,recur,matrix})[id];
    if (!data || !data.frames) return;
    const n=data.frames.length;
    let index=0;
    el.classList.add('trace');
    el.innerHTML = `<div class="tr-top"><strong>${data.title}</strong><span class="tr-count"></span></div>
      <div class="tr-track" aria-hidden="true"><div></div></div>
      <div class="tr-body" aria-live="polite" aria-atomic="true"></div>
      <div class="tr-actions">
        <button type="button" class="tr-reset">重来</button>
        <button type="button" class="tr-prev">上一步</button>
        <button type="button" class="tr-next">下一步</button>
      </div>`;
    const q = s=>el.querySelector(s);
    const prev=q('.tr-prev'), next=q('.tr-next'), reset=q('.tr-reset');
    function show(k){
      index=Math.max(0,Math.min(n-1,k));
      const frame=data.frames[index];
      q('.tr-count').textContent=`${index+1} / ${n}`;
      q('.tr-track div').style.width=((index+1)*100/n)+'%';
      q('.tr-body').innerHTML=`<code class="tr-code">${esc(frame[0])}</code>${data.view(frame,index)}
        <div class="tr-explain">${esc(frame[1])}</div>`;
      prev.disabled=reset.disabled=index===0;
      next.disabled=index===n-1;
    }
    prev.onclick=()=>show(index-1);
    next.onclick=()=>show(index+1);
    reset.onclick=()=>show(0);
    show(0);
  };
})();
