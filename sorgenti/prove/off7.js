// aggiornamento dalla versione 6 gia' installata, poi uso senza rete
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json'};let old=true,on=true;
const s=http.createServer((q,r)=>{if(!on){r.destroy();return}let f=decodeURIComponent(q.url.split('?')[0]).slice(1);if(!f||f.endsWith('/'))f+='index.html';
 let b;try{b=old?execSync(`git -C ${__dirname} show HEAD:${f}`,{maxBuffer:3e7,stdio:['ignore','pipe','ignore']}):fs.readFileSync(__dirname+'/../../'+f)}catch(e){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(b)});
s.listen(8133,'127.0.0.1',async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:1024,height:672}}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));const U='http://127.0.0.1:8133/';
 const st=async n=>console.log(n,await p.evaluate(()=>document.body.innerText.match(/versione \d+/)[0]+', '+document.querySelectorAll('.chap').length+' bottoni, medaglie '+Object.keys(JSON.parse(localStorage.getItem('detective-digitali-v1')||'{}').medals||{}).length));
 await p.goto(U);await p.waitForTimeout(1500);await p.evaluate(()=>localStorage.setItem('detective-digitali-v1',JSON.stringify({name:'Prova',cid:'t4',step:4,voice:false,medals:{messaggi:true,foto:true,spot:true,vero:true},hunt:{}})));await p.reload();await p.waitForTimeout(800);await st('prima:');
 old=false;await p.reload();await p.waitForTimeout(2500);await st('con la 7 online:');on=false;s.closeAllConnections();
 await p.goto('about:blank');await p.goto(U);await p.waitForTimeout(800);await st('senza rete:');
 await p.evaluate(()=>{document.querySelectorAll('.chap')[7].click();document.querySelector('#next').click();document.querySelector('#next').click()});await p.waitForTimeout(400);console.log('foto senza rete:',await p.evaluate(()=>[...document.querySelectorAll('.ph7 img')].map(i=>i.naturalWidth)),'errori',er);await b.close();process.exit()});
