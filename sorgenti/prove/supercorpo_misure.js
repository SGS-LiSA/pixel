/* cerca pagine che escono dallo schermo, su iPad e telefono: nessuna riga = tutto a posto */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const n=[1,2,2,2,2,2,3,2,2,2,2,1,1,1];
await Promise.all([[1024,700],[768,1024],[390,844]].map(async([w,h])=>{const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../supercorpo/index.html'));
for(let c=0;c<14;c++)for(let s=0;s<n[c];s++){await p.evaluate(([c,s])=>localStorage.setItem('supercorpo-v1',JSON.stringify({ch:c,step:s,v:2,cards:{gelli:1}})),[c,s]);await p.reload();await p.waitForTimeout(250);
const o=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,innerWidth>1000?document.documentElement.scrollHeight-innerHeight:0,...[...document.querySelectorAll('.stage>*,.stage>.two>*')].map(e=>Math.max(e.scrollWidth-e.clientWidth,innerWidth>1000?e.scrollHeight-e.clientHeight:0,0))].join());
if(/[1-9]/.test(o))console.log(w,c,s,o);
if([0,40,41,80,91,120,130].includes(c*10+s))await p.screenshot({path:`z_${w}_${c}${s}.png`,fullPage:w<500})}}));await b.close()})()
