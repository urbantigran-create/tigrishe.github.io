# Unity-версия «Rebound of the Heart»

Здесь живёт тот самый проект, который нельзя поставить в песочницу агента: Unity
не запускается в контейнере без GPU и лицензии, поэтому собирает его GitHub
Actions, а не машина агента. Схема такая:

```
агент правит unity/**  →  push  →  github actions (game-ci)  →  артефакт
                                         ↓
                          агент читает логи и кадры через api.github.com
```

## Что уже есть

| Путь | Что это |
| --- | --- |
| `Packages/manifest.json` | URP 14 + минимальный набор модулей |
| `ProjectSettings/ProjectVersion.txt` | заглушка `2022.3.20f1` — замени на свою версию |
| `Assets/Editor/CiBuild.cs` | сборка без человека: URP-ассет, сцена, материалы, три платформы |
| `Assets/Scripts/Turn.cs` | вращение заглушки, чтобы в WebGL было видно, что цикл живой |
| `Assets/Shaders/Toon.shader` | тун под URP 14: ступеньки N·L, тень солнца, rim + ShadowCaster/DepthOnly |
| `Assets/Shaders/ToonOutline.shader` | контур «инвертированный корпус», толщина в метрах |
| `Assets/Scripts/Proto/*` | играбельный прототип: двор, игрок, камера, диалоги, манекены |
| `Assets/Editor/ProtoScene.cs` | сцена прототипа, материалы-шаблоны, список сцен сборки |
| `../.github/workflows/unity.yml` | CI: WebGL + Linux + Windows, лицензия из секретов |

Сцена `Assets/Scenes/Boot.unity`, URP-ассет и материалы **не** лежат в
репозитории: их генерирует `CiBuild.Prepare()` при первом запуске. Так проект не
зависит от GUID'ов и открывается и в 2022.3, и в Unity 6.

## Шаги подключения (делает человек, ~5 минут)

1. **Версия.** Открой проект своей Unity и замени число в
   `ProjectSettings/ProjectVersion.txt` на точный патч своей сборки — от него
   game-ci выбирает docker-образ. Сейчас стоит `2022.3.20f1`.
2. **Лицензия.** Settings → Secrets and variables → Actions → New repository
   secret:
   - `UNITY_EMAIL` — почта аккаунта Unity,
   - `UNITY_PASSWORD` — пароль,
   - `UNITY_LICENSE` — содержимое `.ulf`-файла (Unity Hub → Preferences →
     Licenses → Manual activation → Save license request / выгрузка лицензии).

   Пока секретов нет, workflow остаётся зелёным и просто пишет предупреждение.
3. **Запуск.** Actions → Unity build → Run workflow → `all`.

## Проверка связи

Пуш в `unity/**` в любой ветке запускает workflow сразу — даже до мержа в main.
`workflow_dispatch` GitHub ищет только в default-ветке, поэтому ручной запуск
появляется в списке после первого мержа.

## Как агент это читает

```bash
gh run list --workflow=unity.yml          # статусы
gh run view <id> --log | grep -i error    # ошибки компиляции C#
gh run download <id> -n rebound-webgl     # артефакт в песочницу
```

Готовый цикл уже написан, ничего вручную:

```bash
cd rebound-src
node scripts/unity-pull.mjs --list     # какие сборки лежат в артефактах
node scripts/unity-pull.mjs --shot     # скачать rebound-webgl, поднять сервер, снять кадр
# -> preview/unity/webgl/**  и  preview/unity/webgl-shot.png
```

`unity-pull.mjs` тянет артефакт через `api.github.com` (единственный внешний
хост, который доступен агенту, кроме npm/pypi), `unity-shot.mjs` ждёт, пока
лоадер Unity спрячется либо кадр начнёт меняться, и делает снимок. Проверено на
сыром WebGL-канвасе: headless chromium на SwiftShader рисует WebGL2.

## Локально

Меню **Rebound → Prepare Project** один раз, потом **File → Build Settings** или
**Rebound → Build → WebGL**.

## Играбельный прототип (двор)

Сцена `Assets/Scenes/Proto.unity` создаётся меню **Rebound → Prepare Prototype**
(или автоматически внутри `CiBuild.Prepare()` перед сборкой). В ней один объект
с компонентом `Proto`, остальное — свет, двор, игрок, камера, NPC и диалоги —
строится кодом.

Управление: WASD — идти, Shift — бег, Space — прыжок, мышь — камера, E —
поговорить / дальше, 1…4 — ответ, Esc — отпустить курсор.

План двора сверху: `docs/proto-plan.png` (собирается `python3 tools/unity-plan.py`
из тех же чисел, что в `Yard.cs`).

Устройство, решения и честный список непроверенного — `rebound-src/docs/UNITY-PROTO.md`.

Сборка прототипа идёт первой в списке сцен; `Boot.unity` с вращающимся кубом
остаётся запасным экраном.

## Что дальше по персонажам

1. Порт `src/entities/*` (голова, волосы, лицо): тун-шейдер и контур уже лежат,
   осталось перенести генераторы геометрии (C# по образцу `hairKit.ts`,
   `humanCharacter.ts`) и атлас лица (`animeFace.ts`).
2. Модель тела — из `public/models/mh/*.glb` (Humanoid-риг уже есть), импорт
   через glTFast или UnityGLTF.
3. Анимации: idle/разговор — пока процедурные, как в three.js.
