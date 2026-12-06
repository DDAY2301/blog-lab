# BlogLab — vizualna prenova in audit Claude veščin

Datum: 2026-12-05

## Dokazano
- Glavna stran uporablja src/App.jsx, ArticleList, ArticleCard, LivePulse in EventCalendar.
- Enoten končni slog je src/bloglab-vibrant-2026.css, uvožen zadnji v src/main.jsx.
- .claude/skills ni obstajal; dodana je samo projektna veščina bloglab-editorial-design.
- Trije YouTube Shorts, poslani s strani uporabnika, niso bili dostopni za vsebinski pregled. Nismo prevzeli nepreverjenih navodil iz videov.
- Vir fotografije in pripis sta obvezna za prikaz v kartici. To še NI dokaz ustreznosti fotografije ali licence.

## Po spremembi
Preveri npm ci, npm run build, 360px / 390px / 768px / 1440px, obstoječe kategorije, /?view=dogodki, /?article=..., fotografije, napake v konzoli in uspešnost Actions.

## Pregled lokalnih Claude skills (PowerShell; samo branje)
Get-ChildItem "$HOME\.claude\skills" -Directory -ErrorAction SilentlyContinue | Select-Object Name,FullName

Samo ob ugotovljeni nepotrebnosti in po izdelavi kopije je veščino dovoljeno preimenovati z oznako .disabled. Ne onemogočaj samodejno vseh globalnih veščin ali GitHub Actions — ti so lahko skupni drugim projektom.

## Lokalni FreeLLMAPI / Claude Code
- FreeLLMAPI privzeto posluša na http://127.0.0.1:3001.
- Claude Code ANTHROPIC_BASE_URL mora biti brez /v1.
- Zahtevan je veljaven FreeLLMAPI unified key, vključen v lokalno okolje, nikoli v repozitorij.
- Pred uporabo preveri odgovor /health oziroma /v1/models in loči napake 401 / 402 / 429.
- Noben model ni samodejno brezplačen: izbiro ponudnikov in porabo preveri v FreeLLMAPI.
