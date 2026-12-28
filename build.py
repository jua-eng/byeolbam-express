#!/usr/bin/env python3
"""게임 원본 폴더에서 깃허브 사이트용 파일을 만든다: python3 build.py <원본 폴더>"""
import re,shutil,sys,pathlib
ICON='''
<link rel="icon" href="favicon.ico?v=1" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" href="icon-192.png?v=1" sizes="192x192">
<link rel="apple-touch-icon" href="apple-touch-icon.png?v=1">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#0b1026">'''
src,out=pathlib.Path(sys.argv[1]),pathlib.Path(__file__).parent
for f in list(src.glob('*.js'))+[src/'style.css']:shutil.copy(f,out/f.name)
# 고칠 때마다 업데이트 기록을 적는다. 적을 것이 없는 수정이면 --nolog
log,old=(src/'updates.txt').read_text(),(out/'updates.txt')
if '--nolog' not in sys.argv and old.exists() and old.read_text()==log:sys.exit('updates.txt에 이번에 고친 내용을 먼저 적으세요')
old.write_text(log)
s=(src/'index.html').read_text()
s,n=re.subn(r'<meta name="claude:search" content="[^"]*">','<meta name="description" content="친구들과 19세기 특급 열차를 타고 여행하는 도트 힐링 게임. 한 방에 여섯 명까지">\n<meta property="og:title" content="별밤 특급 열차">\n<meta property="og:description" content="혼자서도, 친구 여럿과도 타는 밤 열차. 한 방에 여섯 명까지">',s);assert n==1
a='<claude-share></claude-share>';assert a in s;s=s.replace(a,'<button type="button" id="inviteBtn" class="ingame">초대 링크</button>')
a='<script src="art.js"></script>';assert a in s
s=s.replace(a,''.join(f'<script src="{f}"></script>\n' for f in ['vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-database-compat.js','firebase-config.js','net.js'])+a)
s=s.replace('</body>','<script src="site.js"></script>\n<script src="account.js"></script>\n</body>')
a='<link rel="stylesheet" href="style.css">';assert a in s;s=s.replace(a,a+'\n<link rel="stylesheet" href="site.css">')
a='</title>';assert s.count(a)==1;s=s.replace(a,a+ICON)
(out/'index.html').write_text(s)
from stamp import stamp;print('version',stamp(out))
