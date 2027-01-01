import json,sys,shutil
sys.path.insert(0,'/tmp/voz')
import graba,repite
from multiprocessing import Pool
R={r[0]:r[2] for r in json.load(open('/tmp/voz/notas.json'))}
L=[x for x in json.load(open('/tmp/voz/frases.json'))['L'] if R.get(x['k'],1)<.8 and x['v']=='tolk']
def g(x):
    b=R[x['k']];q=''
    for mo in'NR':
        for r,n in((1.22,0),(1.35,1)):
            graba.V['tolk']=(mo,1,r);y=dict(x,c=x['c']+mo+str(n));graba.uno(y);v=repite.nota(y)
            if v>b+.05:b=v;q=mo;shutil.copy(repite.h(y),repite.h(x))
    return x['k'],R[x['k']],b,q
if __name__=='__main__':
    with Pool(4) as p:S=p.map(g,L,chunksize=2)
    print(len(S),'quedan <.75:',sum(s[2]<.75 for s in S));print([(s[0],round(s[2],2),s[3]) for s in sorted(S,key=lambda s:s[2])[:45]])
