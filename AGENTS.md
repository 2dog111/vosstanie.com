# vosstanie.com — рабочие правила проекта

- Только статический HTML/CSS/Vanilla JS в `site/`. Ноль внешних скриптов, счётчиков, cookies, `localStorage` и сторонних шрифтов.
- Поиск на сайте не добавлять.
- Все 10 тактик и редакционная политика — строго 100% мирные, ненасильственные действия.
- Боевой деплой — сервер `mscan` (`193.180.208.98`, Дания): `/var/www/vosstanie.com` и `/etc/caddy/sites-enabled/vosstanie.com.caddy` (`./deploy/deploy.sh`). Хранить только текущую боевую версию.
- Зеркало на GitHub Pages — `.github/workflows/pages.yml` из ветки `main`.
- После изменения текстов OG/карточек перегенерировать PNG командой `node scripts/generate-assets.mjs`.
