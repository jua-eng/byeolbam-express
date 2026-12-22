#!/usr/bin/env python3
"""게임 원본 폴더에서 깃허브 사이트용 파일을 만든다: python3 build.py <원본 폴더>"""
import re,shutil,sys,pathlib
src,out=pathlib.Path(sys.argv[1]),pathlib.Path(__file__).parent
for f in list(src.glob('*.js'))+[src/'style.css']:shutil.copy(f,out/f.name)
s=(src/'index.html').read_text()
s,n=re.subn(r'<meta name="claude:search" content="[^"]*">','<meta name="description" content="친구와 둘이 19세기 특급 열차를 타고 여행하는 2인용 도트 힐링 게임">\n<meta property="og:title" content="별밤 특급 열차">\n<meta property="og:description" content="표는 한 장, 자리는 둘. 친구와 함께 타는 밤 열차">',s);assert n==1
a='<claude-share></claude-share>';assert a in s;s=s.replace(a,'<button type="button" id="inviteBtn" class="ingame">초대 링크</button>')
a='<script src="art.js"></script>';assert a in s
s=s.replace(a,''.join(f'<script src="{f}"></script>\n' for f in ['vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-database-compat.js','firebase-config.js','net.js'])+a)
s=s.replace('</body>','<script src="site.js"></script>\n<script src="account.js"></script>\n</body>')
a='<link rel="stylesheet" href="style.css">';assert a in s;s=s.replace(a,a+'\n<link rel="stylesheet" href="site.css">')
(out/'index.html').write_text(s)
