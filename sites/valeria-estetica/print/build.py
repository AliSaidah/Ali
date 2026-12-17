# python3 build.py -> gera site.html e mock.html a partir de *.src.html, trocando {{BORB id modo}} pela borboleta vetorizada
import json, re, os
D = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(f'{D}/assets/logo-paths.json'))
CX = 231
def borb(pid, modo):
    g = f'''<linearGradient id="{pid}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a77d43"/><stop offset=".45" stop-color="#d4b071"/><stop offset=".7" stop-color="#b48c4f"/><stop offset="1" stop-color="#e2c993"/></linearGradient>
<clipPath id="{pid}s"><path d="{P['wings']}"/></clipPath>'''
    if modo == 'foto':
        fill = f'''<g clip-path="url(#{pid}s)">
<image href="assets/asa-rosa.jpg" x="92" y="20" width="{CX-92+1}" height="226" preserveAspectRatio="xMidYMid slice"/>
<image href="assets/asa-verde.jpg" x="{CX}" y="20" width="{372-CX}" height="226" preserveAspectRatio="xMidYMid slice"/>
<rect x="92" y="20" width="{CX-92}" height="226" fill="#f2cdbd" opacity=".16"/>
</g>'''
    elif modo == 'solid':
        fill = f'''<g clip-path="url(#{pid}s)"><rect x="92" y="20" width="{CX-92}" height="226" fill="#f3d2c3"/><rect x="{CX}" y="20" width="{372-CX}" height="226" fill="#a9b28c"/></g>'''
    else:
        fill = ''
    sw = {'foto': 1.5, 'solid': 3.2, 'linha': 1.4}[modo]
    return f'''<svg class="borb borb--{modo}" viewBox="92 26 280 214" aria-hidden="true"><defs>{g}</defs>{fill}
<path d="{P['wings']}" fill="none" stroke="url(#{pid}g)" stroke-width="{sw}" stroke-linejoin="round"/>
<path d="M175,157 C196,160 214,165 226,170 M287,157 C266,160 248,165 236,170" fill="none" stroke="url(#{pid}g)" stroke-width="{sw*.85}" stroke-linecap="round"/>
<ellipse cx="{CX}" cy="177" rx="4.6" ry="38" fill="{'#fbf4ea' if modo!='linha' else 'none'}" stroke="url(#{pid}g)" stroke-width="{sw}"/>
<circle cx="{CX}" cy="106" r="6.2" fill="url(#{pid}g)"/></svg>'''
NOME = f'<svg class="nome-svg" viewBox="46 308 378 92" aria-label="Valéria"><path fill="currentColor" fill-rule="evenodd" d="{P["nome"]}"/></svg>'
for f in ['site', 'mock']:
    src = f'{D}/{f}.src.html'
    if not os.path.exists(src): continue
    s = open(src).read()
    s = re.sub(r'\{\{BORB (\w+) (\w+)\}\}', lambda m: borb(m.group(1), m.group(2)), s)
    s = s.replace('{{NOME}}', NOME)
    open(f'{D}/{f}.html', 'w').write(s)
print('ok')
