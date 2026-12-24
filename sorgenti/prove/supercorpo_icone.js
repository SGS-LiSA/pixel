/* rifà le icone + prova senza internet */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs');const D=require('path').resolve(__dirname,'../../supercorpo')+'/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:512,height:512}});
await p.goto('file://'+D+'index.html');const g=await p.evaluate(()=>document.querySelector('#brand svg').outerHTML);
for(const n of [512,192,180]){await p.setViewportSize({width:n,height:n});await p.setContent(`<body style="margin:0;background:#ffc531;display:grid;place-items:center;height:100vh">${g.replace('<svg','<svg style="width:78vw;height:78vw"')}`);await p.screenshot({path:D+`icona-${n}.png`})}
const s=http.createServer((q,r)=>{let f=q.url.replace('/x/','').split('?')[0]||'index.html';try{const c=fs.readFileSync(D+f);r.setHeader('content-type',f.endsWith('html')?'text/html':f.endsWith('js')?'text/javascript':f.endsWith('png')?'image/png':'application/manifest+json');r.end(c)}catch(e){r.statusCode=404;r.end()}}).listen(8123);
const x=await b.newContext(),w=await x.newPage();await w.goto('http://localhost:8123/x/');await w.evaluate(()=>navigator.serviceWorker.ready);await w.waitForTimeout(800);
s.close();s.closeAllConnections();await x.setOffline(true);await w.reload();console.log('offline:',await w.textContent('h1'),await w.evaluate(()=>caches.keys()));await b.close()})()
