#!/usr/bin/env bash
# Вся цепочка проверок одной командой. Ничего не требует, кроме npm-зависимостей
# в rebound-src: ни браузера, ни WebGL — всё headless (jsdom + программный canvas).
#
#   npm run verify            # все проверки
#   npm run verify -- --fast  # без долгих (play-probe и пересборка)
set -euo pipefail
cd "$(dirname "$0")/.."

fast=0
for a in "$@"; do [ "$a" = "--fast" ] && fast=1; done

step() { printf '\n\033[1m── %s\033[0m\n' "$1"; }

step 'типы (tsc --noEmit)'
npx tsc --noEmit

step 'сборка миpa и персонажей (smoke)'
npx tsx scripts/smoke.ts

step 'интерфейс и три главы кликами (dom-smoke)'
npx tsx scripts/dom-smoke.ts

step 'город: двери, проходимость, интерьеры'
npx tsx scripts/city-probe.ts

step 'камера: орбита, пол, коллизии бума'
npx tsx scripts/camera-probe.ts

step 'ввод: клавиатура, мышь, геймпад'
npx tsx scripts/input-probe.ts

step 'задания: данные и счётчики шагов'
npx tsx scripts/quest-probe.ts
### тренировки у щита: дриблинг и кадр на тайминг
npx tsx scripts/training-probe.ts

step 'расписание: маршруты персонажей'
npx tsx scripts/schedule-probe.ts

step 'альбом: раскладка листа и сборка'
npx tsx scripts/album-probe.ts

step 'персонажи: меши, скиннинг, UV, габариты'
npx tsx scripts/character-probe.ts

step 'тела MakeHuman: скелет, веса, скиннинг'
npx tsx scripts/mh-probe.ts

step 'словари ru/en'
npx tsx scripts/i18n-audit.ts

step 'содержание: диалоги, переходы, озвучка'
npx tsx scripts/content-audit.ts

step 'сохранения: старый формат, мусор, переполнение'
npx tsx scripts/save-probe.ts

step 'бюджет кадра'
npx tsx scripts/frame-budget.ts

if [ "$fast" = "0" ]; then
  step 'игра глазами игрока: ввод, диалоги, мini-игры'
  npx tsx scripts/play-probe.ts

  step 'сборка сайта в ../rebound'
  npx vite build
fi

printf '\n\033[32mВСЁ ЗЕЛЁНОЕ\033[0m\n'
