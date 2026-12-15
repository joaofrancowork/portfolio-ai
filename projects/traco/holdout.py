import json
from urllib.request import urlopen,Request
from concurrent.futures import ThreadPoolExecutor
def load(name):
    url='https://storage.googleapis.com/quickdraw_dataset/full/simplified/'+name+'.ndjson'
    drawings=[]
    with urlopen(Request(url,headers={'Range':'bytes=0-6999999'}),timeout=60) as response:
        for line in response:
            row=json.loads(line)
            if row['recognized']:drawings.append(row['drawing'])
            if len(drawings)==1800:break
    return drawings[1600:1800]
with ThreadPoolExecutor(5) as pool:
 data=list(pool.map(load,'star fish house flower bicycle apple umbrella moon eye tree cloud sun'.split()))
with open('held.json','w') as f:json.dump(data,f)
