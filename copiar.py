# Copia o site para veigasoftwares.com.br/gamehive/ (repositório "veiga"). Uso: python3 copiar.py ../veiga
import sys,re,shutil,pathlib
d=pathlib.Path(sys.argv[1])/'gamehive'; o=pathlib.Path('public'); S='https://www.veigasoftwares.com.br/gamehive/'
if d.exists(): shutil.rmtree(d)
d.mkdir(); shutil.copytree(o/'assets',d/'assets'); shutil.copytree(o/'casa',d/'casa')
for f in ('favicon.ico','icone.svg','icone-180.png'): shutil.copy(o/f,d/f)
h=(o/'index.html').read_text(); h=re.sub(r'(href|src|action)="/(?!/)',r'\1="/gamehive/',h)
P={'':('Game Hive: jogos independentes','Descubra jogos independentes e jogue, baixe ou compre direto com quem fez. Tem um jogo? Coloque ele na vitrine.'),'jogos':('Todos os jogos independentes | Game Hive','Procure jogos independentes por tipo, plataforma e preço.'),'publicar':('Publique o seu jogo no Game Hive','Coloque o seu jogo na vitrine do Game Hive. Quem gostar compra direto com você, sem comissão.'),'termos':('Regras e privacidade | Game Hive','Como funciona o Game Hive, o que pode ser publicado e quais dados guardamos.'),'meus-jogos':('Minha conta | Game Hive',''),'jogo':('Game Hive','Um jogo independente na vitrine do Game Hive.')}
for k,(t,x) in P.items():
    u=S+(k+'/' if k else ''); topo=f'<title>{t}</title><meta name="description" content="{x}">'+('<meta name="robots" content="noindex">' if k=='meus-jogos' else '' if k=='jogo' else f'<link rel="canonical" href="{u}">')+f'<meta property="og:site_name" content="Game Hive"><meta property="og:type" content="website"><meta property="og:title" content="{t}"><meta property="og:description" content="{x}"><meta property="og:url" content="{u}"><meta property="og:image" content="{S}assets/og.jpg"><meta name="twitter:card" content="summary_large_image">'
    (d/k).mkdir(exist_ok=True); (d/k/'index.html').write_text(re.sub(r'<!--topo-->.*<!--/topo-->',lambda m:topo,h,flags=re.S))
print('ok')
