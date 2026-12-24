"""Super Corpo sul motore di Safari 15: apre tutte le pagine e i 10 minigiochi della sfida, salva le schermate e segnala gli errori.
Uso, nel contenitore: python3 supercorpo_webkit.py CARTELLA_APP CARTELLA_FOTO"""
import json,urllib.request,urllib.error,subprocess,time,glob,sys,threading,base64
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
app,foto=sys.argv[1],sys.argv[2]
# copia di prova: il giorno si sceglie da fuori
h=open(app+'/index.html').read();a='const today=()=>{';assert h.count(a)==1
open('/tmp/prova.html','w').write(h.replace(a,"const today=()=>{const g=localStorage.getItem('giorno');if(g)return +g;"))
N=[1,2,2,2,2,2,3,2,2,2,2,1,1,1];J=[('p',c,s) for c in range(14) for s in range(N[c])]+[('g',g,0) for g in range(10)]
out=[]
def job(k):
    port=4600+k;d=subprocess.Popen(['xvfb-run','-a','-s','-screen 0 1100x800x24','WebKitWebDriver',f'--port={port}'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(3)
    def c(m,p,b=None):
        r=urllib.request.Request(f'http://127.0.0.1:{port}'+p,method=m,data=json.dumps(b or {}).encode() if m=='POST' else None,headers={'Content-Type':'application/json'})
        try:return json.load(op.open(r,timeout=40))['value']
        except urllib.error.HTTPError as e:raise Exception(e.read().decode()[:300])
    try:
        s='/session/'+c('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':glob.glob('/usr/lib/x86_64-linux-gnu/webkit2gtk-4.*/MiniBrowser')[0],'args':['--automation']}}}})['sessionId']
        js=lambda q,*a:c('POST',s+'/execute/sync',{'script':q,'args':list(a)})
        c('POST',s+'/window/rect',{'width':1024,'height':768});c('POST',s+'/url',{'url':'file:///tmp/prova.html'})
        for t,x,y in J[k::3]:
            js("localStorage.setItem('giorno',arguments[1]);localStorage.setItem('supercorpo-v1',JSON.stringify({ch:arguments[0],step:arguments[2],v:2,day:{last:0,n:0},cards:{gelli:true,s_gelli:true}}))",12 if t=='g' else x,str(21000+x),y)
            c('POST',s+'/url',{'url':'file:///tmp/prova.html'});time.sleep(.8)
            if t=='g':
                js("document.querySelector('#via').click()")
                for i in range(3):
                    js("document.querySelector('.qopt[data-k=\"0\"]').click()");time.sleep(1.4)
                time.sleep(.6)
            v=js("""const g=document.getElementById('guasto'),st=document.getElementById('stage');const small=[...st.querySelectorAll('svg')].filter(e=>!e.closest('defs')&&e.getBoundingClientRect().height<8).length;
              return [g?g.textContent:'',/inceppato/.test(st.textContent),small,document.documentElement.scrollWidth-innerWidth,Math.max(0,...[...st.children].map(e=>e.scrollHeight-e.clientHeight)),!!document.getElementById('gm'),innerWidth+'x'+innerHeight]""")
            n=f'{t}{x}{y}';open(f'{foto}/wk_{n}.png','wb').write(base64.b64decode(c('GET',s+'/screenshot')))
            bad=v[0] or v[1] or v[2] or v[3]>0 or v[4]>1 or (t=='g' and not v[5]);out.append((n,'CONTROLLA' if bad else 'ok',v))
        c('DELETE',s)
    except Exception as e:out.append((f'z{k}','FALLITO',str(e)))
    finally:d.terminate()
T=[threading.Thread(target=job,args=(k,)) for k in range(3)]
for t in T:t.start();time.sleep(.4)
for t in T:t.join()
print(len(out),'pagine;',sum(o[1]=='ok' for o in out),'a posto')
for o in sorted(out):
    if o[1]!='ok':print(*o)
