"""Rebuild model.js. Python 3.12, numpy, Pillow, scikit-learn, threadpoolctl.
Quick, Draw! by Google, CC BY 4.0. Only drawings are processed.
"""
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen,Request
import numpy as np
from PIL import Image,ImageDraw
from sklearn.neural_network import MLPClassifier
from threadpoolctl import threadpool_limits

labels='star fish house flower bicycle apple umbrella moon eye tree cloud sun'.split()
def raster(strokes):
    lines=[list(zip(x,y)) for x,y in strokes]
    x,y=map(np.array,zip(*sum(lines,[])))
    scale=64/max(np.ptp(x),np.ptp(y),1)
    im=Image.new('L',(80,80))
    d=ImageDraw.Draw(im)
    for line in lines:
        pts=[(round(40+(i-(x.max()+x.min())/2)*scale),round(40+(j-(y.max()+y.min())/2)*scale)) for i,j in line]
        if len(pts)>1:d.line(pts,255,width=4,joint='curve')
    return np.asarray(im.resize((20,20),Image.Resampling.BOX)).flatten()
def load(name):
    url='https://storage.googleapis.com/quickdraw_dataset/full/simplified/'+name+'.ndjson'
    drawings=[]
    with urlopen(Request(url,headers={'Range':'bytes=0-6999999'}),timeout=60) as response:
        for line in response:
            row=json.loads(line)
            if row['recognized']:drawings.append(row['drawing'])
            if len(drawings)==1800:break
    assert len(drawings)==1800
    return np.array([raster(d) for d in drawings]),drawings[-5:]
if __name__=='__main__':
    with ThreadPoolExecutor(5) as pool:
        data,examples=zip(*pool.map(load,labels))
    X=np.stack(data).astype('float32')/255
    y=np.repeat(np.arange(len(labels)),1600)
    model=MLPClassifier(hidden_layer_sizes=(96,),random_state=42,max_iter=55,early_stopping=True,batch_size=128)
    with threadpool_limits(limits=3):
        model.fit(X[:,:1600].reshape(-1,400),y)
        test=X[:,1600:].reshape(-1,400)
        correct=int((model.predict(test)==np.repeat(np.arange(len(labels)),200)).sum())
    print('Correct:',correct,'of',len(test))
    out=dict(labels=labels,correct=correct,examples=examples,w=[np.rint(a*10000).astype(int).flatten().tolist() for a in model.coefs_],b=[a.tolist() for a in model.intercepts_])
    Path('model.js').write_text('const network='+json.dumps(out,separators=(',',':'))+';\n')
