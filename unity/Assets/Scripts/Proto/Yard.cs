using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Двор школы — площадка прототипа: земля, корпус с окнами, деревья, скамьи,
    /// автомат с напитками, фонари.
    ///
    /// Всё из примитивов: задача уровня — проверить масштаб, свет и тун-шейдер
    /// на человеке, а не заменить собой окружение из three.js-версии
    /// (`env_study.py`). Когда появится импорт моделей, коробки заменятся по
    /// одной, а сцена останется.
    /// </summary>
    public static class Yard
    {
        private static readonly Color Concrete = Palettes.Hex("#cfc9c2");
        private static readonly Color Asphalt = Palettes.Hex("#8d8a92");
        private static readonly Color Wall = Palettes.Hex("#e7ded2");
        private static readonly Color WallShade = Palettes.Hex("#cdc2b4");
        private static readonly Color Window = Palettes.Hex("#3d4a5c");
        private static readonly Color Wood = Palettes.Hex("#9a6b4a");
        private static readonly Color Leaf = Palettes.Hex("#5f8f5a");
        private static readonly Color LeafDark = Palettes.Hex("#48713f");
        private static readonly Color Trunk = Palettes.Hex("#6a4b36");
        private static readonly Color Metal = Palettes.Hex("#5c616b");
        private static readonly Color Machine = Palettes.Hex("#c84a5a");

        public static void Build(Transform root)
        {
            var yard = new GameObject("yard").transform;
            yard.SetParent(root, false);

            // Земля: бетонная площадка, вокруг — асфальт. Плита толстая, чтобы
            // CharacterController не проваливался на стыке мешей.
            ToonKit.Cube(yard, "ground", new Vector3(0f, -0.15f, 0f), new Vector3(34f, 0.3f, 34f), Concrete);

            BuildSchool(yard);
            BuildFence(yard);
            BuildTrees(yard);
            BuildBenches(yard);
            BuildLamps(yard);
            BuildProps(yard);
        }

        private static void BuildSchool(Transform yard)
        {
            // Корпус — северная стена двора; окна отдельными плитами.
            ToonKit.Cube(yard, "school", new Vector3(0f, 3.4f, 15.4f), new Vector3(30f, 6.8f, 1.4f), Wall);
            ToonKit.Cube(yard, "school.base", new Vector3(0f, 0.35f, 15.4f), new Vector3(30f, 0.7f, 1.55f), WallShade);
            ToonKit.Cube(yard, "school.roof", new Vector3(0f, 6.9f, 15.4f), new Vector3(30.4f, 0.35f, 1.7f), WallShade);

            for (var row = 0; row < 2; row++)
            {
                for (var col = 0; col < 9; col++)
                {
                    var x = -12.4f + col * 3.1f;
                    var y = 2.3f + row * 2.6f;
                    ToonKit.Cube(yard, "window", new Vector3(x, y, 14.66f), new Vector3(1.5f, 1.3f, 0.08f), Window, false, false);
                }
            }

            // Вход: тёмный проём и козырёк.
            ToonKit.Cube(yard, "door", new Vector3(0f, 1.35f, 14.6f), new Vector3(2.2f, 2.7f, 0.1f), Window, false, false);
            ToonKit.Cube(yard, "canopy", new Vector3(0f, 2.85f, 13.9f), new Vector3(3.4f, 0.18f, 1.6f), WallShade);
            ToonKit.Cube(yard, "step", new Vector3(0f, 0.08f, 14.2f), new Vector3(3.4f, 0.16f, 1.2f), WallShade);
        }

        private static void BuildFence(Transform yard)
        {
            // Забор по трём сторонам: за ним ничего не должно быть видно вблизи.
            ToonKit.Cube(yard, "fence.s", new Vector3(0f, 0.8f, -16.4f), new Vector3(32f, 1.6f, 0.3f), WallShade);
            ToonKit.Cube(yard, "fence.w", new Vector3(-16.4f, 0.8f, 0f), new Vector3(0.3f, 1.6f, 32f), WallShade);
            ToonKit.Cube(yard, "fence.e", new Vector3(16.4f, 0.8f, 0f), new Vector3(0.3f, 1.6f, 32f), WallShade);
        }

        private static void BuildTrees(Transform yard)
        {
            var spots = new[]
            {
                new Vector3(-11f, 0f, 6f),
                new Vector3(11.5f, 0f, 5.5f),
                new Vector3(-9.5f, 0f, -8f),
                new Vector3(9f, 0f, -9f),
                new Vector3(-3.5f, 0f, 9.5f),
            };

            foreach (var spot in spots)
            {
                ToonKit.Cylinder(yard, "trunk", spot + new Vector3(0f, 1.4f, 0f), new Vector3(0.22f, 1.4f, 0.22f), Trunk);
                ToonKit.Sphere(yard, "crown.a", spot + new Vector3(0f, 3.1f, 0f), 2.3f, Leaf);
                ToonKit.Sphere(yard, "crown.b", spot + new Vector3(0.55f, 3.6f, 0.3f), 1.5f, LeafDark);
                ToonKit.Sphere(yard, "crown.c", spot + new Vector3(-0.5f, 3.5f, -0.35f), 1.4f, Leaf);

                // Клумба: круглый бортик из четырёх плит.
                ToonKit.Cube(yard, "bed", spot + new Vector3(0f, 0.18f, 0f), new Vector3(1.9f, 0.36f, 1.9f), WallShade);
            }
        }

        private static void BuildBenches(Transform yard)
        {
            var spots = new[]
            {
                new Vector3(3.6f, 0f, 3.2f),
                new Vector3(-5.2f, 0f, -3.4f),
                new Vector3(7.5f, 0f, -5.2f),
            };

            foreach (var spot in spots)
            {
                var bench = new GameObject("bench").transform;
                bench.SetParent(yard, false);
                bench.localPosition = spot;

                ToonKit.Cube(bench, "seat", new Vector3(0f, 0.46f, 0f), new Vector3(1.8f, 0.09f, 0.48f), Wood);
                ToonKit.Cube(bench, "back", new Vector3(0f, 0.78f, -0.21f), new Vector3(1.8f, 0.42f, 0.07f), Wood);
                ToonKit.Cube(bench, "leg.l", new Vector3(-0.72f, 0.22f, 0f), new Vector3(0.09f, 0.44f, 0.42f), Metal);
                ToonKit.Cube(bench, "leg.r", new Vector3(0.72f, 0.22f, 0f), new Vector3(0.09f, 0.44f, 0.42f), Metal);
            }
        }

        private static void BuildLamps(Transform yard)
        {
            var spots = new[]
            {
                new Vector3(-6.5f, 0f, 4.5f),
                new Vector3(6.5f, 0f, 1.5f),
                new Vector3(0f, 0f, -7.5f),
            };

            foreach (var spot in spots)
            {
                ToonKit.Cylinder(yard, "lamp.post", spot + new Vector3(0f, 1.8f, 0f), new Vector3(0.12f, 1.8f, 0.12f), Metal, true);
                ToonKit.Sphere(yard, "lamp.bulb", spot + new Vector3(0f, 3.75f, 0f), 0.36f, Palettes.Hex("#ffe9b0"));

                var glow = new GameObject("lamp.light");
                glow.transform.SetParent(yard, false);
                glow.transform.localPosition = spot + new Vector3(0f, 3.6f, 0f);
                var light = glow.AddComponent<Light>();
                light.type = LightType.Point;
                light.range = 9f;
                light.intensity = 1.6f;
                light.color = new Color(1f, 0.9f, 0.72f);
                light.shadows = LightShadows.None;
            }
        }

        private static void BuildProps(Transform yard)
        {
            // Автомат с напитками: красный корпус со светлым окном.
            var machine = new GameObject("vending").transform;
            machine.SetParent(yard, false);
            machine.localPosition = new Vector3(9.8f, 0f, 8.5f);
            machine.localRotation = Quaternion.Euler(0f, -35f, 0f);
            ToonKit.Cube(machine, "body", new Vector3(0f, 0.95f, 0f), new Vector3(1.05f, 1.9f, 0.7f), Machine);
            ToonKit.Cube(machine, "glass", new Vector3(0f, 1.15f, 0.37f), new Vector3(0.8f, 1.1f, 0.04f), Palettes.Hex("#dceaf2"), false, false);
            ToonKit.Cube(machine, "slot", new Vector3(0f, 0.35f, 0.37f), new Vector3(0.5f, 0.2f, 0.05f), Palettes.Hex("#2b2b33"), false, false);

            // Доска объявлений.
            var board = new GameObject("board").transform;
            board.SetParent(yard, false);
            board.localPosition = new Vector3(-8.5f, 0f, 11.8f);
            ToonKit.Cube(board, "panel", new Vector3(0f, 1.55f, 0f), new Vector3(2.6f, 1.5f, 0.12f), Wood);
            ToonKit.Cube(board, "sheet.a", new Vector3(-0.6f, 1.7f, 0.08f), new Vector3(0.55f, 0.75f, 0.02f), Palettes.Hex("#f6f2e6"), false, false);
            ToonKit.Cube(board, "sheet.b", new Vector3(0.15f, 1.6f, 0.08f), new Vector3(0.5f, 0.6f, 0.02f), Palettes.Hex("#f2e3c9"), false, false);
            ToonKit.Cube(board, "leg.l", new Vector3(-1f, 0.4f, 0f), new Vector3(0.12f, 0.8f, 0.12f), Metal);
            ToonKit.Cube(board, "leg.r", new Vector3(1f, 0.4f, 0f), new Vector3(0.12f, 0.8f, 0.12f), Metal);

            // Пара мячей на земле — двор баскетбольный, это часть силуэта.
            ToonKit.Sphere(yard, "ball.a", new Vector3(-2.4f, 0.13f, -1.6f), 0.26f, Palettes.Hex("#d97a3c"));
            ToonKit.Sphere(yard, "ball.b", new Vector3(-2.0f, 0.13f, 6.2f), 0.26f, Palettes.Hex("#c05a35"));

            // Кольцо на столбе: узнаваемая деталь площадки.
            var hoop = new GameObject("hoop").transform;
            hoop.SetParent(yard, false);
            hoop.localPosition = new Vector3(13.6f, 0f, 10.5f);
            ToonKit.Cylinder(hoop, "post", new Vector3(0f, 1.7f, 0f), new Vector3(0.18f, 1.7f, 0.18f), Metal, true);
            ToonKit.Cube(hoop, "backboard", new Vector3(0f, 3.35f, 0.15f), new Vector3(1.7f, 1.05f, 0.08f), Palettes.Hex("#f2efe6"));
            var ring = ToonKit.Cylinder(hoop, "ring", new Vector3(0f, 2.85f, 0.72f), new Vector3(0.52f, 0.03f, 0.52f), Palettes.Hex("#e0592f"));
            ring.transform.localRotation = Quaternion.Euler(90f, 0f, 0f);
        }

        /// <summary>Ставит персонажа, вешает коллайдер для подсказки и маркер.</summary>
        public static TalkTarget Npc(Transform parent, CharacterLook look, string name, Vector3 position,
                                     float yaw, DialogueScript script)
        {
            var mannequin = Mannequin.Build(parent, look, name, position, yaw);

            var capsule = mannequin.Root.gameObject.AddComponent<CapsuleCollider>();
            capsule.height = 1.7f;
            capsule.radius = 0.32f;
            capsule.center = new Vector3(0f, 0.85f, 0f);
            capsule.isTrigger = true;

            var target = mannequin.Root.gameObject.AddComponent<TalkTarget>();
            target.Configure(name, script, mannequin, look.Accent.a > 0f ? look.Accent : Palettes.Hex("#f2d86a"));
            return target;
        }
    }
}
