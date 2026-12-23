#!/usr/bin/env python3
"""올릴 폴더에 버전 도장을 찍는다: python3 stamp.py <폴더>. 열어 둔 화면은 version.txt가 달라지면 새로고침 안내를 띄운다."""
import hashlib,pathlib,re,sys
def stamp(d):
    d=pathlib.Path(d);p=d/'index.html';s=re.sub(r'(src|href)="([\w-]+\.(?:js|css))\?v=\w+"',r'\1="\2"',p.read_text());s=re.sub(r'(<meta name="game-ver" content=")[^"]*',r'\1',s)
    h=hashlib.sha256(s.encode())
    for f in sorted(list(d.glob('*.js'))+list(d.glob('*.css'))):h.update(f.name.encode()+f.read_bytes())
    v=h.hexdigest()[:12];s=s.replace('<meta name="game-ver" content="',f'<meta name="game-ver" content="{v}',1)
    p.write_text(re.sub(r'(src|href)="([\w-]+\.(?:js|css))"',rf'\1="\2?v={v}"',s));(d/'version.txt').write_text(v+'\n');return v
if __name__=='__main__':print(stamp(sys.argv[1]))
