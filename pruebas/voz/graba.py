import json,sys,os,subprocess,base64,hashlib,numpy as np,re
from multiprocessing import Pool
from piper import PiperVoice,SynthesisConfig
M='/tmp/voz/m/vits-piper-%s-medium/%s-medium.onnx'
R=json.load(open('/tmp/voz/frases.json'));ellas=set(R['ellas'])
# voz: (modelo, tono, ritmo)
V=dict(tolk=('P',1,1.22),f=('N',1.06,1.1),m=('R',1.0,1.12),truus=('N',.92,1.18),noor=('N',1,1.1),anna=('N',1.05,1.18),els=('N',.98,1.12),sanne=('N',1.08,1.1),lotte=('N',1.12,1.1),fatima=('N',.96,1.1),vos=('N',.94,1.12),sofie=('N',1.1,1.08),ria=('N',.9,1.12),karin=('N',1.02,1.1),kiki=('N',1.14,1.08),
 kees=('R',.93,1.15),daan=('P',1.22,1.1),henk=('P',.88,1.25),mo=('P',1.03,1.08),joris=('R',.98,1.12),wit=('P',.93,1.18),bram=('R',1.06,1.08),sem=('P',1.08,1.08),jip=('R',1.1,1.05),willem=('R',.87,1.22),mis=('R',.82,1.25))
F=dict(gans=1.25,meeuw=1.3,spin=1.1,stof=.75,wesp=1.35,robot=.85,duif=1.2,wolk=.72,mug=1.4,draak=.7,kwal=1.1,krab=.95,dief=.82)
N={'N':'nl_BE-nathalie','R':'nl_NL-ronnie','P':'nl_NL-pim'};mod={}
def uno(x):
    k=x['v'];mo,to,ri=('R',F.get(k[4:],1),1.15) if k.startswith('foe:') else V[k]
    out='/tmp/voz/mp3/'+hashlib.md5((x['k']+x['c']).encode()).hexdigest()+'.mp3'
    if os.path.exists(out) and '-f' not in sys.argv:return out
    if mo not in mod:mod[mo]=PiperVoice.load(M%(N[mo],N[mo]))
    t=x['t'];corta=len(t.split())<=2
    if not re.search(r'[.!?…]$',t):t+='.'
    v=mod[mo];sr=v.config.sample_rate
    a=np.concatenate([np.concatenate([c.audio_float_array,np.zeros(int(sr*.12*to),np.float32)]) for c in v.synthesize(t,SynthesisConfig(length_scale=ri*to*(1.08 if corta else 1),noise_scale=.5,noise_w_scale=.6))])
    e=np.where(np.abs(a)>.012)[0]
    if len(e):a=a[max(0,e[0]-int(sr*.05)):e[-1]+int(sr*.12)]
    r=np.sqrt(np.mean(a[np.abs(a)>.02]**2));a=np.clip(a*(.13/r),-.98,.98)
    f=int(sr*.012);a[:f]*=np.linspace(0,1,f);a[-f*3:]*=np.linspace(1,0,f*3)
    a=np.concatenate([np.zeros(int(sr*.03)),a,np.zeros(int(sr*.05))])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(int(sr*to)),'-ac','1','-i','-','-ar','22050','-ac','1','-b:a','32k','-write_xing','0','-map_metadata','-1',out],input=(a*32767).astype('<i2').tobytes(),check=True)
    return out
if __name__=='__main__':
    L=R['L']
    with Pool(4) as p:O=p.map(uno,L,chunksize=12)
    P={}
    for x,o in zip(L,O):P.setdefault(x['c'],{})[x['k']]=base64.b64encode(open(o,'rb').read()).decode()
    V=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','recursos','voz')
    for c in P:json.dump(P[c],open(f'{V}/{c}.json','w'),ensure_ascii=False,separators=(',',':'))
    print({c:os.path.getsize(f'{V}/{c}.json')//1024 for c in P})
