# money-facts (moneycompass.eu)

Сайт-спутник книги о деньгах. Языки: LV (по умолчанию), RU, EN — выбор через `?lang=lv|ru|en`, затем сохраняется в браузере (localStorage).

## Разделы
- `index.html` — главная: карточки разделов (функциональная, оформление будет переделано); тексты — `assets/home_i18n.json`.
- `facts/` — **Актуальные цифры** (на них ведёт QR из книги): `facts/lv/?lang=ru`. Данные `facts/data/*.json`, интерфейс `facts/i18n/*.json`, сборка `cd facts && python3 build.py`. Как обновлять — `facts/UPDATE_CHECKLIST.md`, подробности — `facts/README_SITE.md`.
- `templates/` — **Шаблоны к книге**: `templates/data.json` (названия и описания на трёх языках) + файлы в `templates/files/`.
- `links/` — **Полезные сайты**: `links/data.json` (группы → сайты; из приложения «Полезные сайты» книги).
- `updates/` — **Что изменилось после выхода книги**: `updates/data.json` (date `ГГГГ-ММ-ДД`, chapters, type: `law|figure|fix|typo|edition`, text ru/lv/en, source). Новая запись — просто добавить объект в `items`.
- `assets/site.css`, `assets/lang.js` — общие стили, язык, тема, поиск для templates/links/updates и главной (facts/ собирается отдельно).
- `lv/` — старый адрес, перенаправляет на `facts/lv/`.

Новые разделы — отдельными папками; адреса старых разделов не меняются.

## Шаблоны: соответствие файлов
| На сайте | Исходное имя | Главы |
|---|---|---|
| `templates/files/00_test_where_am_i.xlsx` | 00_Тест_Где_я_сейчас.xlsx | intro |
| `templates/files/01_budget.xlsx` | 01_Бюджет_Касса_Налоги_Зарплата.xlsx | 7 |
| `templates/files/02_emergency_fund.xlsx` | 02_Калькулятор_подушки.xlsx | 8 |
| `templates/files/03_debt_list.xlsx` | 03_Лист_долгов.xlsx | 9 |
| `templates/files/04_self_employed_tax_pot.xlsx` | 04_Налоговая_копилка_самозанятого.xlsx | 7, 14 |
| `templates/files/05_investment_policy.docx` | 05_Инвестиционная_политика.docx | 30, 31 |
| `templates/files/06_red_flags_family_rules.docx` | 06_Красные_флаги_и_правила_семьи.docx | 32 |
| `templates/files/07_couple_budget.xlsx` | 07_Пропорциональный_бюджет_пары.xlsx | 33 |
| `templates/files/08_just_in_case_folder.docx` | 08_Папка_на_случай.docx | 34 |
| `templates/files/09_savings_rate_years.xlsx` | 09_Доля_сбережений_и_годы.xlsx | 36 |

## Лицензия на шаблоны
© [Имя автора]. Шаблоны бесплатны для личного использования. Перепродажа, публикация на других сайтах и использование в платных продуктах — только с разрешения автора.

## Оформление и автор
- Главная — концепция «Банкнота-компас»: гильош-узоры и роза компаса генерируются в браузере (SVG, без библиотек); стороны света ведут в разделы (N — цифры, E — шаблоны, S — сайты, W — изменения).
- Шрифты — самохост в `assets/fonts/` (Cormorant Garamond, IBM Plex Mono; SIL Open Font License 1.1, лицензии рядом). Внешних запросов и трекинга нет.
- Подвал всех страниц — знак автора BestialtiArt (`assets/bestialtiart-*`), © 2026, ссылка на `about/`.
- `about/` — страница об авторе (заготовка: [Имя автора], [e-mail]).
