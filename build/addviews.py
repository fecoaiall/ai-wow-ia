#!/usr/bin/env python3
"""Nézettségi pillanatfelvétel hozzáadása. Használat: python3 addviews.py "ID:megtekintés ID:megtekintés ..."  (időbélyeg: most, UTC)"""
import json,sys,datetime,os
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'history.json'); H=json.load(open(p)) if os.path.exists(p) else {}
t=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%MZ')
for pair in ' '.join(sys.argv[1:]).split():
    i,v=pair.rsplit(':',1); H.setdefault(i,[]).append([t,int(v)]); H[i]=H[i][-40:]
json.dump(H,open(p,'w'),indent=0); print(len(H),'videó,',t)
