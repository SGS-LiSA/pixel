import json,urllib.request,urllib.error,subprocess,time,base64,glob,sys
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
d=subprocess.Popen(['xvfb-run','-a','-s','-screen 0 1100x800x24','WebKitWebDriver','--port=4478'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(2)
def c(m,p,b=None):
    r=urllib.request.Request('http://127.0.0.1:4478'+p,method=m,data=json.dumps(b or {}).encode() if m=='POST' else None,headers={'Content-Type':'application/json'})
    try:return json.load(op.open(r,timeout=30))['value']
    except urllib.error.HTTPError as e:raise SystemExit(e.read().decode()[:500])
T='''
const done=arguments[arguments.length-1];const w=ms=>new Promise(r=>setTimeout(r,ms));const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const log=[];const say=()=>q('#say').textContent.slice(0,70);const cl=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
(async()=>{try{
 q('#nameIn').value='Prova';q('#nameOk').click();log.push('nome: '+say());const nx=async()=>{q('#next').click();await w(60)};const all=async s=>{for(const e of qa(s)){cl(e);await w(15)}};
 await nx();await all('.hot');log.push('1a '+say());await nx();await all('.qcard');log.push('1b '+say());await nx();
 for(let g=0;g<7;g++){q('.opt[data-ok="1"]').click();await w(760);for(const o of qa('#ask .opt')){if(q('#ask .btn'))break;o.click()}q('#ask .btn').click();await w(20)}log.push('1c '+q('#stage h2').textContent);
 await nx();for(let g=0;g<3;g++){q('#ask .opt').click();q('#ask .btn').click();await w(20)}log.push('1d '+say());await nx();await all('.todo button');log.push('1e '+say());
 await nx();q('#ask .opt').click();await w(2100);log.push('2a '+say()+' vb='+q('#ph').getAttribute('viewBox'));await nx();
 const pk=q('#park'),R=pk.getBoundingClientRect(),m=pk.getScreenCTM();for(const [x,y] of [[640,250],[180,250],[960,270],[1200,270]]){const o={bubbles:true,clientX:m.a*x+m.e,clientY:m.d*y+m.f,pointerId:1};pk.dispatchEvent(new PointerEvent('pointerdown',o));pk.dispatchEvent(new PointerEvent('pointerup',o));q('#snap').click();await w(500)}log.push('2b '+say());
 await nx();await all('.tool');log.push('2c '+say());await nx();await nx();
 await all('.vid');log.push('3a '+say());await nx();await all('.hot');log.push('3b '+say());await nx();q('.toy').click();await all('.tool');q('#uns').click();log.push('3c '+say());await nx();await all('.todo button');log.push('3d '+say());
 await nx();await all('.hot');log.push('4a '+say());await nx();await all('.qcard');log.push('4b '+say());await nx();
 for(let g=0;g<9;g++){for(const o of qa('#ask .opt')){if(q('#ask .btn'))break;o.click()}q('#ask .btn').click();await w(20)}log.push('4c '+say());await nx();
 for(let g=0;g<3;g++){await all('.chk3 .opt');for(const o of qa('#verd .opt')){if(q('#ask .btn'))break;o.click()}q('#ask .btn').click();await w(20)}log.push('4d '+say());await nx();await all('.todo button');log.push('4e '+say());
 log.push('medaglie '+JSON.stringify(JSON.parse(localStorage.getItem('detective-digitali-v1')).medals));
 }catch(e){log.push('ERRORE '+e+' dopo '+say())}
 log.push('guasto: '+(q('#guasto')?q('#guasto').textContent:'nessuno'));log.push('animazioni attive: '+(document.getAnimations?document.getAnimations().length:'?'));done(log)})()'''
try:
    s='/session/'+c('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':glob.glob('/usr/lib/x86_64-linux-gnu/webkit2gtk-4.*/MiniBrowser')[0],'args':['--automation']}}}})['sessionId']
    c('POST',s+'/timeouts',{'script':40000});c('POST',s+'/url',{'url':sys.argv[1]});time.sleep(2)
    open('/t/f0.png','wb').write(base64.b64decode(c('GET',s+'/screenshot')))
    print('\n'.join(c('POST',s+'/execute/async',{'script':T,'args':[]})))
    for i in (4,5):
        c('POST',s+'/execute/sync',{'script':f"document.querySelectorAll('.chap')[{i-1}].click()",'args':[]});time.sleep(.6);open(f'/t/f{i}.png','wb').write(base64.b64decode(c('GET',s+'/screenshot')))
    c('DELETE',s)
finally:d.terminate()
