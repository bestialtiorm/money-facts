# Откуда брать значения и как часто обновлять (Латвия, data/lv.json)

Все значения — в `data/lv.json`. У каждого показателя тексты на трёх языках (`ru`, `lv`, `en`): при обновлении меняйте **value** и **date** во всех трёх (в `en` — десятичная точка: 2.50%, даты вида 9 Nov 2026), затем поле `updated` вверху файла и запустите `python build.py`.

Рекомендуемый ритм: **раз в квартал** (январь, апрель, июль, октябрь) + **в начале января** (новые налоги, МЗП, пособия) + после каждого решения ЕЦБ.

| id | Показатель | Официальный источник | Как часто меняется |
|---|---|---|---|
| ecb_dfr | Ставка ЕЦБ по депозитам | https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html | ~8 заседаний в год |
| euribor_3m/6m/12m | Euribor | https://www.euribor-rates.eu/en/current-euribor-rates/ (данные EMMI: https://www.emmi-benchmarks.eu/) | ежедневно; на странице — значение на 1-й рабочий день месяца |
| cpi_lv | Инфляция в Латвии | https://stat.gov.lv/lv/statistikas-temas/cenas/paterina-cenas | ежемесячно, ~10-го числа |
| cash_share | Доля наличных (ЕЦБ SPACE) | https://www.ecb.europa.eu/stats/ecb_surveys/space/html/index.en.html | раз в 2–3 года |
| deposit | Ставка по вкладу | https://statdb.bank.lv/lb/Data/179 (таблица 0201 «Noguldījumu procentu likmes (jaunajiem darījumiem)»: домохозяйства, срок до 1 года); ряд ЕЦБ MIR.M.LV.B.L22.F.R.A.2250.EUR.N. Из облака закрыто (robots): значение заносит локальная задача на компьютере автора в `data/manual/deposit.json`, облачная сверка берёт его оттуда | ежемесячно |
| kraj_* | krājobligācijas | https://www.krajobligacijas.lv/ (блок «Šodienas piedāvājums») | с каждым выпуском, ~раз в месяц |
| guarantee | Гарантия вкладов | https://www.bank.lv/ и закон о гарантии вкладов на likumi.lv | редко (закон ЕС) |
| credit_cap | Потолок 0,07 % в день | https://likumi.lv/ta/id/23309 (Закон о защите прав потребителей) | редко |
| min_wage, nontax, pit | МЗП, необлагаемый минимум, IIN | https://www.vid.gov.lv/ ; likumi.lv (закон об IIN) | раз в год, с 1 января |
| social | Соцвзносы | https://www.vsaa.gov.lv/ | раз в год |
| avg_wage | Средняя зарплата | https://stat.gov.lv/lv/statistikas-temas/darbs/darba-samaksa | ежеквартально |
| cap_tax | Налог на капитал | https://www.vid.gov.lv/ | раз в год |
| pillar2 | Взнос во 2-й уровень | https://www.manapensija.lv/ | по закону; 5 % до конца 2028 |
| pillar3 | Льгота 3-го уровня | https://www.vid.gov.lv/ (оправданные расходы) | раз в год |
| gold | Цена золота | https://www.gold.org/goldhub/data/gold-prices | ежедневно; округлять до сотни $ |
| fraud_2025 / fraud_2026 | Мошенничество | Государственная полиция https://www.vp.gov.lv/ ; Ассоциация финансовой отрасли https://www.financelatvia.eu/ ; LSM/LV portāls | раз в полгода–год |
| min_pension | Минимальная пенсия | https://www.vsaa.gov.lv/ | раз в год |
| digital_euro | Цифровой евро | https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html | по новостям |

## Пометки «уточняется» на 16.11.2026
- `deposit` — ориентир из книги; данные Latvijas Banka/ЕЦБ по ставкам новых вкладов из облака не открываются (Power BI / data.ecb.europa.eu закрыт для ботов) — сверить вручную.
- `fraud_2026` — 3 912 случаев, 10,017 млн € за январь–сентябрь (FNA, 21.10.2026) — подтверждено только пересказами (db.lv, Diena, investoruklubs.lv); первоисточник FNA не найден.

## Заметки на будущее (16.11.2026)
- `cpi_lv` — октябрь 2026 = 3,1 % (CSP, 10.11.2026; stat.gov.lv из облака не открылся — сверено по LV portāls, пересказ CSP). Ноябрь — около 10.12.2026.
- `avg_wage` — 2-й квартал 2026 = 1 886 € (CSP, сверено); 3-й квартал — в начале декабря.
- `min_pension` — 213 € × 1,2 = 255,60 € (Labklājības ministrija, «Izmaiņas sociālajā jomā 2026»).
- С 01.01.2027: необлагаемый минимум 570 € (по реформе IIN 2024 г.); МЗП на 2027: проект поправок к правилам КМ № 656 — 820 € (ifinanses.lv, 27.10.2026), на 16.11.2026 правительством ещё не утверждён. Проверить в начале января.
- krājobligācijas — сайт рендерится JavaScript, из облака цифры не видны; значения выпуска 09.11.2026 внесены 07.11.2026.
- `gold` — 16.11.2026 ≈ 3 850 $ (Trading Economics, TokenPost), после падения с ~4 140 $ 10.11; округлено до 3 900 $.
- `ecb_dfr` — следующее заседание ЕЦБ в декабре 2026; `euribor_*` — следующее значение на 01.12.2026.
