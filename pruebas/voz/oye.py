import json,hashlib,subprocess,re,sys,numpy as np,difflib
from multiprocessing import Pool
D='/tmp/voz/wh/sherpa-onnx-whisper-small/';rec=None
def nk(t):return re.sub(r' +',' ',re.sub(r'[^a-zà-ÿ0-9 ]','',t.lower())).strip()
def f(x):
    global rec
    import sherpa_onnx as s
    if rec is None:rec=s.OfflineRecognizer.from_whisper(encoder=D+'small-encoder.int8.onnx',decoder=D+'small-decoder.int8.onnx',tokens=D+'small-tokens.txt',language='nl',num_threads=1)
    o='/tmp/voz/mp3/'+hashlib.md5((x['k']+x['c']).encode()).hexdigest()+'.mp3'
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',o,'-f','s16le','-ar','16000','-ac','1','-'],capture_output=True).stdout,'<i2').astype(np.float32)/32768
    st=rec.create_stream();st.accept_waveform(16000,a);rec.decode_stream(st)
    k=x['k'].split('|')[-1];h=nk(st.result.text);return x['v'],k,h,difflib.SequenceMatcher(None,k.replace(' ',''),h.replace(' ','')).ratio()
if __name__=='__main__':
    L=[x for x in json.load(open('/tmp/voz/frases.json'))['L'] if len(x['k'].split())>=3][::4]
    with Pool(4) as p:R=p.map(f,L,chunksize=6)
    print(len(R),'media',np.mean([r[3] for r in R]),'>.85:',np.mean([r[3]>.85 for r in R]))
    V={}
    for r in R:V.setdefault(r[0],[]).append(r[3])
    print({k:(round(float(np.mean(v)),2),len(v)) for k,v in V.items()})
    for r in sorted(R,key=lambda r:r[3])[:25]:print(r)
