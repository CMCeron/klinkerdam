import json,sys,hashlib,numpy as np
sys.path.insert(0,'/tmp/voz')
import graba,oye,os
from multiprocessing import Pool
L=[x for x in json.load(open('/tmp/voz/frases.json'))['L'] if x['v']=='tolk' and not x['k'].startswith('nog ')]
A=[x for x in L if len(x['k'].split())>=3][::5]+[x for x in L if x['k'].split()[0] in('de','het') and len(x['k'].split())==2][::4]
def g(a):
    mo,x=a;graba.V['tolk']=(mo,1,1.22);y=dict(x,c=x['c']+mo);graba.uno(y);return oye.f(y)
if __name__=='__main__':
    print(len(A))
    for mo in'PRN':
        with Pool(4) as p:R=p.map(g,[(mo,x) for x in A],chunksize=5)
        F=[r[3] for r in R if len(r[1].split())>2];W=[r[3] for r in R if len(r[1].split())==2]
        print(mo,'frases',round(np.mean(F),3),'palabras',round(np.mean(W),3),[(r[1],r[2]) for r in sorted(R,key=lambda r:r[3])[:12]],flush=True)
