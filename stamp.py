#!/usr/bin/env python3
"""올릴 폴더에 버전 도장을 찍는다: python3 stamp.py <폴더>. 열어 둔 화면은 version.txt가 달라지면 새로고침 안내를 띄운다."""
import base64,hashlib,pathlib,re,sys
def stamp(d):
    d=pathlib.Path(d);p=d/'index.html';s=re.sub(r'(src|href)="([\w-]+\.(?:js|css))\?v=\w+"(?: integrity="[^"]*")?',r'\1="\2"',p.read_text());s=re.sub(r'(<meta name="game-ver" content=")[^"]*',r'\1',s)
    h=hashlib.sha256(s.encode())
    for f in sorted(list(d.glob('*.js'))+list(d.glob('*.css'))):h.update(f.name.encode()+f.read_bytes())
    v=h.hexdigest()[:12];s=s.replace('<meta name="game-ver" content="',f'<meta name="game-ver" content="{v}',1)
    # 파일마다 제 내용으로 도장을 찍는다: 바뀐 파일만 새로 받고, 옛 파일이 섞여 오면 integrity가 막아 다시 받는다
    def one(m):
        b=(d/m[2]).read_bytes();return f'{m[1]}="{m[2]}?v={hashlib.sha256(b).hexdigest()[:12]}" integrity="sha256-{base64.b64encode(hashlib.sha256(b).digest()).decode()}"'
    p.write_text(re.sub(r'(src|href)="([\w-]+\.(?:js|css))"',one,s));(d/'version.txt').write_text(v+'\n');return v
if __name__=='__main__':print(stamp(sys.argv[1]))
