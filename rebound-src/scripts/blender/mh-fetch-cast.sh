#!/usr/bin/env bash
# Скачивает все CC0-морфы, которые нужны касту (MakeHuman, LICENSE.ASSETS: CC0).
# Запуск: bash scripts/blender/mh-fetch-cast.sh
set -euo pipefail
cd "$(dirname "$0")/../.."

python3 scripts/blender/mh-fetch.py --base --rig

# раса/пол/возраст
for t in caucasian-male-young caucasian-female-young african-male-young \
         african-female-young african-female-child african-female-old \
         asian-female-young asian-male-young; do
  python3 scripts/blender/mh-fetch.py --target "macrodetails/$t"
done

# мускулатура и вес (MakeHuman даёт их только крайними значениями, среднее берём интерполяцией)
for t in male-young female-young female-child female-old; do
  for m in minmuscle-averageweight maxmuscle-averageweight \
           averagemuscle-minweight averagemuscle-maxweight; do
    python3 scripts/blender/mh-fetch.py --target "macrodetails/universal-$t-$m" || \
      echo "нет universal-$t-$m — пропускаю"
  done
done

echo "готово: $(ls preview/mh/targets | wc -l) файлов в preview/mh/targets"
