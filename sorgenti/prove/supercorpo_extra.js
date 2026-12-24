/* salvataggi vecchi, movimento ridotto, album */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const U='file://'+require('path').resolve(__dirname,'../../supercorpo/index.html');
const c=await b.newContext({viewport:{width:1024,height:700},reducedMotion:'reduce'}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(U);
await p.evaluate(()=>localStorage.setItem('supercorpo-v1',JSON.stringify({name:'Ada',ch:9,step:0,cards:{gelli:true,turbo:true}})));await p.reload();
console.log('v1->v2',await p.evaluate(()=>localStorage['supercorpo-v1']),await p.textContent('#extra'));
let d=20820;while(d%10!=6)d++;await p.clock.setFixedTime(new Date(d*864e5+432e5));await p.evaluate(()=>{const s=JSON.parse(localStorage['supercorpo-v1']);s.ch=12;s.day={last:20000,n:2};localStorage['supercorpo-v1']=JSON.stringify(s)});await p.reload();await p.screenshot({path:'x0.png'});await p.click('#via');
for(let i=0;i<3;i++){await p.waitForFunction(i=>document.querySelector('#say').textContent.includes(`lampo ${i+1} di`),i);await p.click('.qopt[data-k="0"]')}
await p.waitForSelector('#cz');await p.waitForTimeout(3200);console.log('visibili',await p.$$eval('#fl>g',e=>e.length));
for(let i=0;i<60;i++){if(await p.$('#ok1'))break;await p.evaluate(()=>{const e=document.querySelector('#fl [aria-label=invasore]');if(e)e.onclick()});await p.waitForTimeout(400)}
console.log('missione',!!await p.$('#ok1'));
await p.evaluate(()=>{const s=JSON.parse(localStorage['supercorpo-v1']);s.ch=13;['s_globix','s_gelli','s_gnammo','s_turbo','s_piastrina','s_team','smalto','axo'].forEach(k=>s.cards[k]=true);localStorage['supercorpo-v1']=JSON.stringify(s)});await p.reload();await p.waitForTimeout(300);await p.screenshot({path:'x1.png'});
await p.evaluate(()=>{const s=JSON.parse(localStorage['supercorpo-v1']);s.cards={gelli:true};localStorage['supercorpo-v1']=JSON.stringify(s)});await p.reload();await p.click('[data-id=s_turbo]');console.log(await p.textContent('#say'));await p.screenshot({path:'x2.png'});await b.close()})()
