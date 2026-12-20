# Каркас тела: что внутри GLB

Файл генерируется `scripts/mh-probe.ts` из живых `public/models/mh/*.glb` — цифры не пересказ, а замер.

## Скелет

Костей в каждом теле: **163** — стандартный риг MakeHuman. Skin weights есть у всех вершин, не больше 4 влияний на вершину (ровно то, что умеет glTF 2.0).

| группа костей | сколько | примеры имён |
| --- | --- | --- |
| `finger` | 30 | `finger1-1L`, `finger1-2L`, `finger1-3L` |
| `toe` | 28 | `toe1-1L`, `toe1-2L`, `toe2-1L` |
| `oris` | 12 | `oris02`, `oris01`, `oris06L` |
| `tongue` | 11 | `tongue00`, `tongue01`, `tongue02` |
| `levator` | 10 | `levator02L`, `levator03L`, `levator04L` |
| `metacarpal` | 8 | `metacarpal1L`, `metacarpal2L`, `metacarpal3L` |
| `special` | 7 | `special04`, `special01`, `special03` |
| `spine` | 5 | `spine05`, `spine04`, `spine03` |
| `upperleg` | 4 | `upperleg01L`, `upperleg02L`, `upperleg01R` |
| `lowerleg` | 4 | `lowerleg01L`, `lowerleg02L`, `lowerleg01R` |
| `upperarm` | 4 | `upperarm01L`, `upperarm02L`, `upperarm01R` |
| `lowerarm` | 4 | `lowerarm01L`, `lowerarm02L`, `lowerarm01R` |
| `orbicularis` | 4 | `orbicularis03L`, `orbicularis04L`, `orbicularis03R` |
| `temporalis` | 4 | `temporalis01L`, `temporalis01R`, `temporalis02L` |
| `oculi` | 4 | `oculi02L`, `oculi01L`, `oculi02R` |
| `risorius` | 4 | `risorius02L`, `risorius03L`, `risorius02R` |
| `neck` | 3 | `neck01`, `neck02`, `neck03` |
| `shoulder` | 2 | `shoulder01L`, `shoulder01R` |

В Blender кости точечные (`upperarm01.L`), three.js при загрузке точки вырезает — в игре
`upperarm01L`, `lowerarm01L`, `wristL`, `finger1-1L`, `clavicleL`, `upperleg01L`, `lowerleg01L`,
`footL`, `toe1-1L`, `spine01…spine05` (spine05 — таз), `neck01…neck03`, `head`, `jaw`, `eyeL`/`eyeR`.

Как этим пользоваться в игре: `src/entities/mhBody.ts` — `HumanBody.load(id, {skin})` даёт
скиннированный `THREE.Group` и `pose(dt, moving, speed)` (руки опущены из A-позы, шаг, дыхание).
Поза задаётся мировыми осями, потому что локальные оси костей MakeHuman хаотичны.

## Тела каста

| персонаж | костей | вершин | треугольников | рост | UV | веса | плечо двигает меш | KB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| bon | 163 | 14517 | 26756 | 1.24 м | да | да | 27 мм | 825 |
| chips | 163 | 14517 | 26756 | 1.80 м | да | да | 43 мм | 825 |
| coach | 163 | 14517 | 26756 | 1.78 м | да | да | 40 мм | 826 |
| dawn | 163 | 14517 | 26756 | 1.63 м | да | да | 44 мм | 825 |
| kai | 163 | 14517 | 26756 | 1.70 м | да | да | 38 мм | 825 |
| kali | 163 | 14517 | 26756 | 1.70 м | да | да | 48 мм | 825 |
| maki | 163 | 14517 | 26756 | 1.63 м | да | да | 45 мм | 825 |
| mimi | 163 | 14517 | 26756 | 1.57 м | да | да | 41 мм | 825 |
| msjackson | 163 | 14517 | 26756 | 1.66 м | да | да | 27 мм | 825 |
| noah | 163 | 14517 | 26756 | 1.73 м | да | да | 39 мм | 825 |
| studentA | 163 | 14517 | 26756 | 1.68 м | да | да | 36 мм | 825 |
| studentB | 163 | 14517 | 26756 | 1.58 м | да | да | 43 мм | 825 |
| studentC | 163 | 14517 | 26756 | 1.71 м | да | да | 37 мм | 825 |
| van | 163 | 14517 | 26756 | 1.82 м | да | да | 42 мм | 825 |

Итог: 14/14 тел прошли все контроли.
