import json,sys,hashlib,os,shutil,numpy as np
sys.path.insert(0,'/tmp/voz')
import graba,oye
from multiprocessing import Pool
D='/tmp/voz/mp3/';h=lambda x:D+hashlib.md5((x['k']+x['c']).encode()).hexdigest()+'.mp3'
import difflib,re
C='nul één twee drie vier vijf zes zeven acht negen tien elf twaalf dertien veertien vijftien zestien zeventien achttien negentien twintig'.split()
def nota(x):
    r=oye.f(x);t=' '.join(C[int(w)] if w.isdigit() and int(w)<21 else w for w in r[2].split());q=lambda s:s.replace(' ','').replace('één','een')
    return difflib.SequenceMatcher(None,q(r[1]),q(t)).ratio()
def g(x):
    b=nota(x);b0=b
    if b>=.88:return x['k'],b0,b
    base=graba.V.get(x['v'],None)
    if base is None:return x['k'],b0,b
    for i,(r,n) in enumerate([(1.08,.35),(.94,.5),(1.16,.6),(1,.2),(1.04,.667)]):
        graba.V[x['v']]=(base[0],base[1],base[2]*r);y=dict(x,c=x['c']+'_%d'%i);graba.SynthesisConfig_=None
        try:graba.uno(y);n_=nota(y)
        finally:graba.V[x['v']]=base
        if n_>b+.03:b=n_;shutil.copy(h(y),h(x))
        if b>=.95:break
    return x['k'],b0,b
if __name__=='__main__':
    L=json.load(open('/tmp/voz/frases.json'))['L']
    L=[x for x in L if len(x['k'].split('|')[-1])>3]
    with Pool(4) as p:R=p.map(g,L,chunksize=8)
    print(len(R),'antes',np.mean([r[1] for r in R]),'después',np.mean([r[2] for r in R]),'flojas antes',sum(r[1]<.75 for r in R),'después',sum(r[2]<.75 for r in R))
    json.dump(R,open('/tmp/voz/notas.json','w'),ensure_ascii=False)
