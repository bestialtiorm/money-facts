# money-facts (moneycompass.eu)

Сайт-спутник книги о деньгах. Разделы:

- `facts/` — **Актуальные цифры** (QR из книги ведёт сюда): `facts/lv/?lang=lv|ru|en`. Данные `facts/data/*.json`, интерфейс `facts/i18n/*.json`, сборка `cd facts && python3 build.py`. Как обновлять — `facts/UPDATE_CHECKLIST.md`, подробности — `facts/README_SITE.md`.
- `index.html` — главная страница со ссылками на разделы.
- `lv/` — старый адрес, перенаправляет на `facts/lv/` (сохраняет `?lang=`).

Новые разделы (например, `templates/` — шаблоны к книге) добавляются отдельными папками, адреса старых разделов не меняются.
