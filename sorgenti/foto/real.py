import csv,collections,concurrent.futures as F,urllib.request,io,random
from PIL import Image,ImageDraw
n={r[1].strip():r[0] for r in csv.reader(open('cls.csv',encoding='utf-8'))}
B=collections.defaultdict(list)
for r in csv.DictReader(open('box.csv')): B[r['ImageID']].append((r['LabelName'],(float(r['XMax'])-float(r['XMin']))*(float(r['YMax'])-float(r['YMin']))))
inv={v:k for k,v in n.items()}
bad={'Person','Man','Woman','Boy','Girl','Human face','Human hand','Human body','Clothing','Human arm','Human head','Human finger'}
meta={r['ImageID']:r for r in csv.DictReader(open('img.csv'))}
W=['Clock','Alarm clock','Bookcase','Bicycle','Computer keyboard','Orange','Strawberry','Lighthouse','Remote control','Mug','Pizza','Balloon','Tree']
random.seed(3);J=[]
for w in W:
    if w not in n: print('no',w);continue
    c=[(sum(a for l,a in b if l==n[w]),i) for i,b in B.items() if any(l==n[w] and .15<a<.92 for l,a in b) and not any(inv.get(l) in bad for l,_ in b) and meta[i]['Rotation'] in('','0.0')]
    random.shuffle(c);J+=[(w,k,i) for k,(_,i) in enumerate(c[:12])];print(w,len(c))
def g(j):
    w,k,i=j
    try: im=Image.open(io.BytesIO(urllib.request.urlopen(f'https://open-images-dataset.s3.amazonaws.com/validation/{i}.jpg',timeout=20).read())).convert('RGB');im.save(f'real/{i}.png');return j,im
    except Exception as e: return j,None
S={}
for (w,k,i),im in F.ThreadPoolExecutor(12).map(g,J):
    if im is None: continue
    s=S.setdefault(w,Image.new('RGB',(6*250,400),'white'));im.thumbnail((246,180));x,y=k%6*250,k//6*200;s.paste(im,(x,y+14));ImageDraw.Draw(s).text((x,y),i,fill='black')
for w,s in S.items(): s.save('real/S'+w.replace(' ','_')+'.png')
