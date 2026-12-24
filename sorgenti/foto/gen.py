import sys,json,re,torch,numpy as np,types
from PIL import Image
sys.path.insert(0,sys.argv[1]);
for m in('boto3','botocore','botocore.exceptions','requests','tqdm'):
    x=types.ModuleType(m);x.tqdm=None;x.ClientError=Exception;sys.modules[m]=x
sys.modules['botocore'].exceptions=sys.modules['botocore.exceptions']
from pytorch_pretrained_biggan.model import BigGAN
from pytorch_pretrained_biggan.config import BigGANConfig
torch.set_num_threads(2)
import pickle
OK={('collections','OrderedDict'),('torch._utils','_rebuild_tensor_v2'),('torch._utils','_rebuild_tensor'),('torch._utils','_rebuild_parameter'),('torch','FloatStorage'),('torch','LongStorage'),('torch','DoubleStorage'),('torch','IntStorage')}
class U(pickle.Unpickler):
    def find_class(self,m,n):
        if (m,n) in OK: return super().find_class(m,n)
        raise pickle.UnpicklingError(f'vietato {m}.{n}')
P=types.ModuleType('P');P.Unpickler=U;P.load=lambda f,**k:U(f,**k).load();P.UnpicklingError=pickle.UnpicklingError
m=BigGAN(BigGANConfig.from_dict(json.load(open('big.json'))));print(m.load_state_dict(torch.load('big.bin',map_location='cpu',pickle_module=P,weights_only=False),strict=False));m.eval()
for c in map(int,sys.argv[2].split(',')):
    torch.manual_seed(c);n=6;z=torch.randn(n,128)
    while (z.abs()>.45).any(): z=torch.where(z.abs()>.45,torch.randn(n,128),z)
    y=torch.zeros(n,1000);y[:,c]=1
    with torch.no_grad(): o=torch.cat([m(z[i:i+2],y[i:i+2],.45) for i in range(0,n,2)])
    a=((o.clamp(-1,1)+1)*127.5).byte().permute(0,2,3,1).numpy();S=Image.new('RGB',(6*256,256))
    for i in range(n): im=Image.fromarray(a[i]);im.save(f'gen/{c}_{i}.png');S.paste(im.resize((256,256)),(i*256,0))
    S.save(f'gen/S{c}.png')
