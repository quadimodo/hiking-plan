from pathlib import Path
import base64, json

root = Path(__file__).resolve().parent.parent
src = root / 'src'
data = root / 'data'
html = (src / 'index.template.html').read_text(encoding='utf-8')
css = (src / 'style.css').read_text(encoding='utf-8')
app = (src / 'app.js').read_text(encoding='utf-8')
route = json.loads((data / 'route_embed.json').read_text(encoding='utf-8'))
map_b64 = base64.b64encode((data / 'map_mosaic_z11.png').read_bytes()).decode('ascii')
route_js = json.dumps(route, ensure_ascii=False, separators=(',', ':'))
app = app.replace('__ROUTE_DATA__', route_js, 1).replace('"__MAP_IMAGE__"', '"data:image/png;base64,' + map_b64 + '"', 1)
html = html.replace('__STYLE__', css, 1).replace('__SCRIPT__', app, 1)
for marker in ('__STYLE__', '__SCRIPT__', '__ROUTE_DATA__', '__MAP_IMAGE__'):
    if marker in html:
        raise SystemExit('Unreplaced marker: ' + marker)
out = root / '漓江元旦徒步行程_2.5天长线版.html'
out.write_text(html, encoding='utf-8')
print(out)
print('size MB:', round(out.stat().st_size / 1024 / 1024, 2))
