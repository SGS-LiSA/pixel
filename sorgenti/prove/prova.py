import json,urllib.request,urllib.error,subprocess,time,glob,sys,threading
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
url,mode=sys.argv[1],sys.argv[2];G=[(0,1),(2,2),(3,3),(4,5),(6,7),(8,8),(9,9)];out={}
def job(k,A,B):
    port=4500+k;d=subprocess.Popen(['xvfb-run','-a','-s','-screen 0 1100x800x24','WebKitWebDriver',f'--port={port}'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(3)
    def c(m,p,b=None):
        r=urllib.request.Request(f'http://127.0.0.1:{port}'+p,method=m,data=json.dumps(b or {}).encode() if m=='POST' else None,headers={'Content-Type':'application/json'})
        try:return json.load(op.open(r,timeout=75))['value']
        except urllib.error.HTTPError as e:raise Exception(e.read().decode()[:300])
    try:
        s='/session/'+c('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':glob.glob('/usr/lib/x86_64-linux-gnu/webkit2gtk-4.*/MiniBrowser')[0],'args':['--automation']}}}})['sessionId']
        c('POST',s+'/timeouts',{'script':70000});c('POST',s+'/url',{'url':url});time.sleep(1.5)
        c('POST',s+'/execute/sync',{'script':"window.GUASTI=[];addEventListener('error',e=>GUASTI.push(e.message+' '+e.lineno));const oe=console.error;console.error=(...a)=>{GUASTI.push(a.join(' '));oe(...a)};"+open('/t/gioca.js').read(),'args':[]})
        out[k]=['movimento ridotto: '+str(c('POST',s+'/execute/sync',{'script':"return matchMedia('(prefers-reduced-motion: reduce)').matches",'args':[]}))]+c('POST',s+'/execute/async',{'script':'const d=arguments[2];GIOCA(arguments[0],arguments[1]).then(d)','args':[A,B]})
        c('DELETE',s)
    except Exception as e:out[k]=['FALLITO '+str(e)]
    finally:d.terminate()
T=[threading.Thread(target=job,args=(k,*g)) for k,g in enumerate(G)]
for i,t in enumerate(T):t.start();time.sleep(.4)
for t in T:t.join()
for k in sorted(out):print('\n'.join(out[k]))
