# Скан геометрии базового тела (MakeHuman, CC0)

Источник: `makehuman/data/3dobjs/base.obj` + `rigs/default.mhskel` + `rigs/default_weights.mhw`.
Скан делает `scripts/mh-audit.py`, цифры ниже — его вывод, не пересказ.

## Единицы и ориентация

- Ось **Y вверх**, файл в дециметрах: рост `16.66` единицы, размах рук `9.93`.
- Коэффициент в метры для роста 1.80 м: **0.1080** (рост = 1.8 м).

## Тело (группа `body`)

| Метрика | Значение |
| --- | --- |
| Вершин | 13380 |
| Полигонов | 13378 |
| Из них четырёхугольников | 13378 (100.0 %) |
| Треугольников после триангуляции | 26756 |
| Замкнутая поверхность | да |
| Граничных рёбер | 0 |
| Неманифолдных рёбер | 0 |
| Площадь поверхности | 1.88 м² |

## UV

- Полигонов с UV: **13378 из 13378** (100.0 %), уникальных UV-координат 14517.
- Развёртка готова для текстуры кожи, татуировок и принтов; пересобирать не нужно.

## Симметрия

- Среднее расхождение зеркала по X: **0.0 мм**, p95 0.0 мм (в единицах файла; на выборке 4000 вершин).
- Тело симметрично, поэтому позы и морфы можно зеркалить без сюрпризов.

## Служебные поверхности

| Группа | Вершин | Полигонов | Зачем |
| --- | --- | --- | --- |
| `helper-genital` | 200 | 182 | заглушка |
| `helper-hair` | 428 | 198 | посадка волос |
| `helper-l-eye` | 72 | 70 | посадка левого глаза |
| `helper-l-eyelashes-1` | 60 | 44 | — |
| `helper-l-eyelashes-2` | 65 | 48 | — |
| `helper-lower-teeth` | 68 | 48 | нижние зубы |
| `helper-r-eye` | 72 | 70 | посадка правого глаза |
| `helper-r-eyelashes-1` | 60 | 44 | — |
| `helper-r-eyelashes-2` | 65 | 48 | — |
| `helper-skirt` | 720 | 684 | то же для юбок |
| `helper-tights` | 2674 | 2650 | облегающая поверхность для подгонки штанов |
| `helper-tongue` | 226 | 224 | язык |
| `helper-upper-teeth` | 68 | 48 | верхние зубы |
| `joint-ground` | 8 | 6 | — |
| `joint-head` | 8 | 6 | — |
| `joint-head-2` | 8 | 6 | — |
| `joint-jaw` | 8 | 6 | — |
| `joint-l-ankle` | 8 | 6 | — |
| `joint-l-clavicle` | 8 | 6 | — |
| `joint-l-elbow` | 8 | 6 | — |
| `joint-l-eye` | 8 | 6 | — |
| `joint-l-eye-target` | 8 | 6 | — |
| `joint-l-finger-1-1` | 8 | 6 | — |
| `joint-l-finger-1-2` | 8 | 6 | — |
| `joint-l-finger-1-3` | 8 | 6 | — |
| `joint-l-finger-1-4` | 8 | 6 | — |
| `joint-l-finger-2-1` | 8 | 6 | — |
| `joint-l-finger-2-2` | 8 | 6 | — |
| `joint-l-finger-2-3` | 8 | 6 | — |
| `joint-l-finger-2-4` | 8 | 6 | — |
| `joint-l-finger-3-1` | 8 | 6 | — |
| `joint-l-finger-3-2` | 8 | 6 | — |
| `joint-l-finger-3-3` | 8 | 6 | — |
| `joint-l-finger-3-4` | 8 | 6 | — |
| `joint-l-finger-4-1` | 8 | 6 | — |
| `joint-l-finger-4-2` | 8 | 6 | — |
| `joint-l-finger-4-3` | 8 | 6 | — |
| `joint-l-finger-4-4` | 8 | 6 | — |
| `joint-l-finger-5-1` | 8 | 6 | — |
| `joint-l-finger-5-2` | 8 | 6 | — |
| `joint-l-finger-5-3` | 8 | 6 | — |
| `joint-l-finger-5-4` | 8 | 6 | — |
| `joint-l-foot-1` | 8 | 6 | — |
| `joint-l-foot-2` | 8 | 6 | — |
| `joint-l-hand` | 8 | 6 | — |
| `joint-l-hand-2` | 8 | 6 | — |
| `joint-l-hand-3` | 8 | 6 | — |
| `joint-l-knee` | 8 | 6 | — |
| `joint-l-lowerlid` | 8 | 6 | — |
| `joint-l-scapula` | 8 | 6 | — |
| `joint-l-shoulder` | 8 | 6 | — |
| `joint-l-toe-1-1` | 8 | 6 | — |
| `joint-l-toe-1-2` | 8 | 6 | — |
| `joint-l-toe-1-3` | 8 | 6 | — |
| `joint-l-toe-2-1` | 8 | 6 | — |
| `joint-l-toe-2-2` | 8 | 6 | — |
| `joint-l-toe-2-3` | 8 | 6 | — |
| `joint-l-toe-2-4` | 8 | 6 | — |
| `joint-l-toe-3-1` | 8 | 6 | — |
| `joint-l-toe-3-2` | 8 | 6 | — |
| `joint-l-toe-3-3` | 8 | 6 | — |
| `joint-l-toe-3-4` | 8 | 6 | — |
| `joint-l-toe-4-1` | 8 | 6 | — |
| `joint-l-toe-4-2` | 8 | 6 | — |
| `joint-l-toe-4-3` | 8 | 6 | — |
| `joint-l-toe-4-4` | 8 | 6 | — |
| `joint-l-toe-5-1` | 8 | 6 | — |
| `joint-l-toe-5-2` | 8 | 6 | — |
| `joint-l-toe-5-3` | 8 | 6 | — |
| `joint-l-toe-5-4` | 8 | 6 | — |
| `joint-l-upper-leg` | 8 | 6 | — |
| `joint-l-upperlid` | 8 | 6 | — |
| `joint-mouth` | 8 | 6 | — |
| `joint-neck` | 8 | 6 | — |
| `joint-pelvis` | 8 | 6 | — |
| `joint-r-ankle` | 8 | 6 | — |
| `joint-r-clavicle` | 8 | 6 | — |
| `joint-r-elbow` | 8 | 6 | — |
| `joint-r-eye` | 8 | 6 | — |
| `joint-r-eye-target` | 8 | 6 | — |
| `joint-r-finger-1-1` | 8 | 6 | — |
| `joint-r-finger-1-2` | 8 | 6 | — |
| `joint-r-finger-1-3` | 8 | 6 | — |
| `joint-r-finger-1-4` | 8 | 6 | — |
| `joint-r-finger-2-1` | 8 | 6 | — |
| `joint-r-finger-2-2` | 8 | 6 | — |
| `joint-r-finger-2-3` | 8 | 6 | — |
| `joint-r-finger-2-4` | 8 | 6 | — |
| `joint-r-finger-3-1` | 8 | 6 | — |
| `joint-r-finger-3-2` | 8 | 6 | — |
| `joint-r-finger-3-3` | 8 | 6 | — |
| `joint-r-finger-3-4` | 8 | 6 | — |
| `joint-r-finger-4-1` | 8 | 6 | — |
| `joint-r-finger-4-2` | 8 | 6 | — |
| `joint-r-finger-4-3` | 8 | 6 | — |
| `joint-r-finger-4-4` | 8 | 6 | — |
| `joint-r-finger-5-1` | 8 | 6 | — |
| `joint-r-finger-5-2` | 8 | 6 | — |
| `joint-r-finger-5-3` | 8 | 6 | — |
| `joint-r-finger-5-4` | 8 | 6 | — |
| `joint-r-foot-1` | 8 | 6 | — |
| `joint-r-foot-2` | 8 | 6 | — |
| `joint-r-hand` | 8 | 6 | — |
| `joint-r-hand-2` | 8 | 6 | — |
| `joint-r-hand-3` | 8 | 6 | — |
| `joint-r-knee` | 8 | 6 | — |
| `joint-r-lowerlid` | 8 | 6 | — |
| `joint-r-scapula` | 8 | 6 | — |
| `joint-r-shoulder` | 8 | 6 | — |
| `joint-r-toe-1-1` | 8 | 6 | — |
| `joint-r-toe-1-2` | 8 | 6 | — |
| `joint-r-toe-1-3` | 8 | 6 | — |
| `joint-r-toe-2-1` | 8 | 6 | — |
| `joint-r-toe-2-2` | 8 | 6 | — |
| `joint-r-toe-2-3` | 8 | 6 | — |
| `joint-r-toe-2-4` | 8 | 6 | — |
| `joint-r-toe-3-1` | 8 | 6 | — |
| `joint-r-toe-3-2` | 8 | 6 | — |
| `joint-r-toe-3-3` | 8 | 6 | — |
| `joint-r-toe-3-4` | 8 | 6 | — |
| `joint-r-toe-4-1` | 8 | 6 | — |
| `joint-r-toe-4-2` | 8 | 6 | — |
| `joint-r-toe-4-3` | 8 | 6 | — |
| `joint-r-toe-4-4` | 8 | 6 | — |
| `joint-r-toe-5-1` | 8 | 6 | — |
| `joint-r-toe-5-2` | 8 | 6 | — |
| `joint-r-toe-5-3` | 8 | 6 | — |
| `joint-r-toe-5-4` | 8 | 6 | — |
| `joint-r-upper-leg` | 8 | 6 | — |
| `joint-r-upperlid` | 8 | 6 | — |
| `joint-spine-1` | 8 | 6 | — |
| `joint-spine-2` | 8 | 6 | — |
| `joint-spine-3` | 8 | 6 | — |
| `joint-spine-4` | 8 | 6 | — |
| `joint-tongue-1` | 8 | 6 | — |
| `joint-tongue-2` | 8 | 6 | — |
| `joint-tongue-3` | 8 | 6 | — |
| `joint-tongue-4` | 8 | 6 | — |

В игре эти поверхности не нужны: в сцену идёт только `body`.

## Скелет

- Костей: **163**, узлов: 326, максимальная глубина иерархии: 16.
- Корневые кости: `root`.
- Костей пальцев: 30.
- Самые длинные кости:
  - `upperleg02.L` — 3.42 ед. (родитель: `upperleg01.L`)
  - `upperleg02.R` — 3.42 ед. (родитель: `upperleg01.R`)
  - `lowerleg01.L` — 1.91 ед. (родитель: `upperleg02.L`)
  - `lowerleg01.R` — 1.91 ед. (родитель: `upperleg02.R`)
  - `lowerleg02.L` — 1.91 ед. (родитель: `lowerleg01.L`)
  - `lowerleg02.R` — 1.91 ед. (родитель: `lowerleg01.R`)

## Веса скиннинга

- Вершин с весами: **13380**, без весов: 0.
- Влияний на вершину: в среднем 3.0, максимум 9; вершин с более чем 4 влияниями: 2460 (glTF допускает 4, экспортёр их нормализует).

## Что из этого следует для игры

1. Меш тела берём целиком: 13 378 граней — это ~26 700 треугольников, для веба нормально.
2. Служебные `helper-*` отбрасываются, иначе получается «платье» до щиколоток.
3. Скелет уже человеческий: 163 кости с пальцами — анимации можно делать под него,
   а в игре достаточно подмножества (таз, позвоночник, шея, голова, плечи, локти, кисти,
   бёдра, колени, стопы) — лишние кости не мешают, но и не обязательны.
4. Морф-таргеты дают рост/мышцы/вес/лицо: персонаж = база + N × таргет.
