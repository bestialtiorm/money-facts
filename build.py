# Собирает страницы стран: для каждой страны из data/countries.json
# создаёт <код>/index.html из _template.html и вшивает данные (запасной вариант, если fetch не работает).
# Корневой index.html перенаправляет на страну по умолчанию, сохраняя ?lang=.
import json, pathlib
here = pathlib.Path(__file__).parent
rd = lambda p: json.loads((here/p).read_text(encoding='utf-8'))
countries = rd('data/countries.json')
i18n = {l: rd(f'i18n/{l}.json') for l in ('lv','ru','en')}
tpl = (here/'_template.html').read_text(encoding='utf-8')
for c in countries['countries']:
    code = c['code']
    data = rd(f'data/{code}.json')
    fb = json.dumps({'data': data, 'countries': countries, 'i18n': i18n}, ensure_ascii=False).replace('</', '<\\/')
    (here/code).mkdir(exist_ok=True)
    (here/code/'index.html').write_text(tpl.replace('__DATA__', fb).replace('__COUNTRY__', code), encoding='utf-8')
    print(f'{code}/index.html собран, показателей:', sum(len(g['items']) for g in data['groups']))
d = countries['default']
root = f'''<!doctype html>
<html lang="lv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aktuālie skaitļi grāmatai</title>
<meta http-equiv="refresh" content="0; url={d}/">
<script>location.replace('{d}/'+location.search+location.hash);</script>
<style>body{{font:18px system-ui,sans-serif;margin:2rem;background:#fbfaf7;color:#1d1c1a}}</style>
</head><body><p><a href="{d}/">Atvērt / Открыть / Open</a></p></body></html>
'''
(here/'index.html').write_text(root, encoding='utf-8')
print('index.html → ' + d + '/')
