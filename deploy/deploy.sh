#!/usr/bin/env bash
set -euo pipefail

# Деплой статики vosstanie.com на сервер mscan (193.180.208.98, Дания / Webdock).
# На сервере хранится только текущая боевая версия в /var/www/vosstanie.com.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

rsync -az --delete \
  --exclude '.DS_Store' \
  "$ROOT/site/" "dimim:/var/www/vosstanie.com/"

echo "Synced site/ -> mscan:/var/www/vosstanie.com/"
