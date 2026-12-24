// foto di ogni passo delle tappe nuove, piu' controllo di errori e tagli
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
await Promise.all([['o',1024,672],['v',768,928]].map(async([n,w,h])=>{
 const p=await b.newPage({viewport:{width:w,height:h}});const err=[];p.on('pageerror',e=>err.push(e.message));
 const U='file://'+require('path').resolve(__dirname,'../..')+'/index.html';await p.goto(U);
 for(let t=5;t<=10;t++)for(let s=0;s<(t===5?5:4);s++){
  await p.evaluate(([t,s])=>localStorage.setItem('detective-digitali-v1',JSON.stringify({name:'Prova',cid:'t'+t,step:s,voice:false,medals:{},hunt:{}})),[t,s]);
  await p.goto('about:blank');await p.goto(U);await p.waitForTimeout(350);await p.screenshot({path:`s7/${n}${t}_${s}.png`});
  const o=await p.evaluate(()=>{const st=document.querySelector('#stage'),r=st.getBoundingClientRect();const bad=[];
   st.querySelectorAll('button,h2,h3,p,.cap,input').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.bottom>r.bottom+2||q.right>r.right+2||q.left<r.left-2||q.top<r.top-2))bad.push((e.id||e.className||e.tagName)+':'+Math.round(q.bottom-r.bottom))});return {bad:bad.slice(0,4),H:document.documentElement.scrollHeight-innerHeight}});
  if(o.bad.length||o.H>2)console.log(n,t,s,JSON.stringify(o))}
 console.log(n,'errori',err)}));await b.close()})();
