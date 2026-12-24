const {chromium}=require('playwright'),fs=require('fs');const J=fs.readFileSync(__dirname+'/gioca7.js','utf8');
(async()=>{const b=await chromium.launch();const R=await Promise.all([[1024,672],[768,928],[390,780]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height}});const e=[];p.on('pageerror',x=>e.push(x.message));
 await p.goto('file://'+require('path').resolve(__dirname,'../..')+'/index.html');await p.evaluate(J+';0');await p.waitForFunction(()=>window.__log,null,{timeout:80000});
 return `== ${width}\n${(await p.evaluate(()=>__log)).join('\n')}\nerrori ${e}`}));console.log(R[0]);R.slice(1).forEach(r=>console.log(r.split('\n').filter(l=>/^==|\?|ERR|err|NON|medaglie|guasto/.test(l)).join('\n')));await b.close()})();
