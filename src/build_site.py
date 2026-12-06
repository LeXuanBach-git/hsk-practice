# Dựng public/index.html (một file, chạy trên mọi hosting tĩnh) từ tpl.html và data/.
# Chạy:  python3 build_site.py        (từ thư mục chứa file này)
import glob,os,re,json
here=os.path.dirname(os.path.abspath(__file__))
os.chdir(here)
out=os.environ.get('OUT',os.path.join('..','public','index.html') if os.path.basename(here)=='src' else 'index.html')
files=['data/'+f for f in ['ex3.js','ex4.js','voc3.js','voc4.js']]+sorted(glob.glob('data/s[34]_*.js'))
data=''.join(open(f,encoding='utf8').read()+'\n' for f in files)
sc=[{k:v for k,v in x.items() if k!='prompt'} for x in json.load(open('data/scenarios.json',encoding='utf8'))]
data+='window.SCEN='+json.dumps(sc,ensure_ascii=False)+';\n'
assert '</script' not in data.lower()
t=open('tpl.html',encoding='utf8').read()
i=t.index('</style>')+len('</style>')
head,body=t[:i],t[i:]
head=head.replace('<meta name="claude:viewport-fit-sides" content="cover">\n','')
head+='\n<style>html{color-scheme:light}body{margin:0}[hidden]{display:none!important}</style>'
body=body.replace('<!--DATA-->','<script>\n'+data+'</script>')
html='<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="/favicon.ico" sizes="32x32">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'+head+'\n</head>\n<body>\n'+body+'\n</body>\n</html>\n'
os.makedirs(os.path.dirname(os.path.abspath(out)),exist_ok=True)
open(out,'w',encoding='utf8').write(html)
open(os.path.join(here,'.chk.js'),'w',encoding='utf8').write('\n'.join(re.findall(r'<script>(.*?)</script>',html,re.S)))
print('Đã dựng',out,len(html)//1024,'KB,',len(files)-4,'bộ đề')
