# Graba solo las frases que aún no tienen voz y las añade a recursos/voz, sin tocar las demás.
# Después de saca.js: python3 pruebas/voz/nuevas.py. Quita también las grabaciones de frases que ya no están en el juego (compara con pruebas/voz/frases.json).
import json,os,base64,sys
AQUI=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,AQUI)
import graba,repite
from multiprocessing import Pool
def una(x):graba.uno(x);return x,repite.g(x)
VOZ=os.path.join(AQUI,'..','..','recursos','voz')
if __name__=='__main__':
    nuevo=json.load(open('/tmp/voz/frases.json'));viejo=json.load(open(f'{AQUI}/frases.json'))
    hay={c:json.load(open(f'{VOZ}/{c}.json')) for c in {x['c'] for x in nuevo['L']}}
    siguen={x['k'] for x in nuevo['L']};cambia=set()
    for x in viejo['L']:
        if x['k'] not in siguen and hay.get(x['c'],{}).pop(x['k'],None):cambia.add(x['c']);print('fuera:',x['t'])
    faltan=[x for x in nuevo['L'] if not any(x['k'] in d for d in hay.values())]
    with Pool(4) as p:
        for x,(_,antes,nota) in p.imap_unordered(una,faltan):
            print(round(antes,2),round(nota,2),x['t'],x['v'],flush=True)
            hay[x['c']][x['k']]=base64.b64encode(open(repite.h(x),'rb').read()).decode();cambia.add(x['c'])
    for c in cambia:json.dump(hay[c],open(f'{VOZ}/{c}.json','w'),ensure_ascii=False,separators=(',',':'))
    json.dump(nuevo,open(f'{AQUI}/frases.json','w'),ensure_ascii=False)
