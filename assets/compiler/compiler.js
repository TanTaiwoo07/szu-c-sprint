/* See accompanying LICENSES.txt for the compiler and runtime notices. */
;(()=>{
  const workerURL = new URL('./worker.js',document.currentScript.src);
  let worker,queue=Promise.resolve(),expiry;
  const stop=()=>{clearTimeout(expiry); if(worker)worker.terminate();worker=null};
  async function run(source,inputs){
    if(!inputs.length)return [];
    return new Promise(resolve=>{
      const results=[];
      let timer;
      const fail=({exitCode=1,stdout='',stderr})=>{
        clearTimeout(timer); stop();
        while(results.length<inputs.length)results.push({stdout,stderr,exitCode});
        resolve(results);
      };
      const watchdog=(delay,msg)=>{
        clearTimeout(timer);
        timer=setTimeout(()=>fail({stderr:msg,exitCode:124}),delay);
      };
      try{
        clearTimeout(expiry);
        const first=!worker;
        if(first)worker=new Worker(workerURL);
        watchdog(first?120000:30000,'编译超时。首次运行需要联网加载编译器，请检查网络后重试。');
        worker.onerror=e=>fail({stderr:'编译器未能加载。请检查网络，并通过 HTTP 或 HTTPS 打开网页。\n'+(e.message||'')});
        worker.onmessage=({data})=>{
          if(data.error){fail(data.error);return;}
          if(data.started)watchdog(3000,'运行超过 3 秒。请检查循环终止条件、递归出口和输入格式。');
          if(data.result)results.push(data.result);
          if(data.finished){
            clearTimeout(timer);
            worker.onerror=worker.onmessage=null;
            expiry=setTimeout(stop,120000);
            resolve(results);
          }
        };
        worker.postMessage({source,inputs});
      }catch(e){fail({stderr:'启动失败。'+String(e)});}
    });
  }
  window.runCases=(source,inputs)=>{
    const next=()=>run(String(source),Array.from(inputs,i=>String(i??'')));
    const task=queue.then(next,next);
    queue=task.then(()=>{},()=>{});
    return task;
  };
  window.runC=(source,input='')=>window.runCases(source,[input]).then(results=>results[0]);
})();
