using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Манекен из примитивов: силуэт персонажа, пока в проект не приехали
    /// GLB-модели из Blender. Задача — узнаваемость (рост, причёска, палитра)
    /// и живая походка, а не финальная геометрия.
    ///
    /// Скелета нет: руки и ноги качаются поворотом пивотов, тело покачивается
    /// по фазе шага. Для прототипа этого достаточно, а заменяется он одним
    /// префабом, когда появится импорт glTF.
    /// </summary>
    public sealed class Mannequin
    {
        private readonly Transform _root;
        private readonly Transform _body;
        private readonly Transform _leftArm;
        private readonly Transform _rightArm;
        private readonly Transform _leftLeg;
        private readonly Transform _rightLeg;
        private readonly float _phase;
        private readonly float _height;

        public Transform Root => _root;

        private Mannequin(Transform root, Transform body, Transform leftArm, Transform rightArm,
                          Transform leftLeg, Transform rightLeg, float height, float phase)
        {
            _root = root;
            _body = body;
            _leftArm = leftArm;
            _rightArm = rightArm;
            _leftLeg = leftLeg;
            _rightLeg = rightLeg;
            _height = height;
            _phase = phase;
        }

        public static Mannequin Build(Transform parent, CharacterLook look, string name, Vector3 position, float yaw)
        {
            var root = new GameObject(name);
            root.transform.SetParent(parent, false);
            root.transform.localPosition = position;
            root.transform.localRotation = Quaternion.Euler(0f, yaw, 0f);

            var scale = look.Height / 1.70f;
            var body = new GameObject("body");
            body.transform.SetParent(root.transform, false);
            body.transform.localScale = Vector3.one * scale;

            var t = body.transform;
            var skin = look.Skin;
            var cloth = look.Top;
            var legs = look.Bottom;

            // Ноги: пивот в бедре, меш свисает вниз — так поворот пивота даёт шаг.
            var leftLeg = Pivot(t, "leg.l", new Vector3(-0.095f, 0.86f, 0f));
            var rightLeg = Pivot(t, "leg.r", new Vector3(0.095f, 0.86f, 0f));
            ToonKit.Capsule(leftLeg, "thigh", new Vector3(0f, -0.32f, 0f), new Vector3(0.15f, 0.34f, 0.15f), legs);
            ToonKit.Capsule(rightLeg, "thigh", new Vector3(0f, -0.32f, 0f), new Vector3(0.15f, 0.34f, 0.15f), legs);
            ToonKit.Cube(leftLeg, "foot", new Vector3(0f, -0.66f, 0.05f), new Vector3(0.13f, 0.08f, 0.24f), look.Shoes);
            ToonKit.Cube(rightLeg, "foot", new Vector3(0f, -0.66f, 0.05f), new Vector3(0.13f, 0.08f, 0.24f), look.Shoes);

            // Бёдра/юбка и торс — две массы, как в референсах: узкий низ, мягкий верх.
            ToonKit.Cube(t, "hips", new Vector3(0f, 0.90f, 0f), new Vector3(0.30f, 0.20f, 0.21f), legs);
            if (look.Style == HairStyle.Bob || look.Style == HairStyle.Long)
            {
                ToonKit.Cylinder(t, "skirt", new Vector3(0f, 0.86f, 0f), new Vector3(0.46f, 0.16f, 0.42f), legs);
            }

            ToonKit.Capsule(t, "torso", new Vector3(0f, 1.18f, 0f), new Vector3(0.40f, 0.29f, 0.26f), cloth);
            ToonKit.Capsule(t, "neck", new Vector3(0f, 1.45f, 0f), new Vector3(0.09f, 0.05f, 0.09f), skin);

            // Руки: пивот в плече.
            var leftArm = Pivot(t, "arm.l", new Vector3(-0.235f, 1.38f, 0f));
            var rightArm = Pivot(t, "arm.r", new Vector3(0.235f, 1.38f, 0f));
            ToonKit.Capsule(leftArm, "arm", new Vector3(0f, -0.30f, 0f), new Vector3(0.11f, 0.30f, 0.11f), cloth);
            ToonKit.Capsule(rightArm, "arm", new Vector3(0f, -0.30f, 0f), new Vector3(0.11f, 0.30f, 0.11f), cloth);
            ToonKit.Sphere(leftArm, "hand", new Vector3(0f, -0.62f, 0f), 0.10f, skin);
            ToonKit.Sphere(rightArm, "hand", new Vector3(0f, -0.62f, 0f), 0.10f, skin);

            BuildHead(t, look);

            if (look.Accent.a > 0f)
            {
                if (look.Style == HairStyle.Bob)
                {
                    // Бант Мими — на правой стороне, как на артах.
                    var bow = ToonKit.Cube(t, "bow.left", new Vector3(0.075f, 1.70f, 0.02f),
                                           new Vector3(0.10f, 0.075f, 0.05f), look.Accent);
                    bow.transform.localRotation = Quaternion.Euler(0f, 0f, 18f);
                    var bow2 = ToonKit.Cube(t, "bow.right", new Vector3(0.165f, 1.71f, 0.02f),
                                            new Vector3(0.10f, 0.075f, 0.05f), look.Accent);
                    bow2.transform.localRotation = Quaternion.Euler(0f, 0f, -18f);
                }
                else
                {
                    // Гибискус Ноа — слева, у виска.
                    ToonKit.Sphere(t, "hibiscus", new Vector3(-0.105f, 1.64f, 0.055f), 0.075f, look.Accent);
                }
            }

            return new Mannequin(root, t, leftArm, rightArm, leftLeg, rightLeg, look.Height, name.GetHashCode() % 100 * 0.07f);
        }

        private static void BuildHead(Transform t, CharacterLook look)
        {
            ToonKit.Sphere(t, "head", new Vector3(0f, 1.57f, 0f), 0.215f, look.Skin);

            // Волосы — не шар: у боба и длинных волос масса уходит назад и вниз.
            ToonKit.Sphere(t, "hair", new Vector3(0f, 1.60f, -0.012f), 0.232f, look.Hair);
            ToonKit.Cube(t, "fringe", new Vector3(0f, 1.655f, 0.085f), new Vector3(0.20f, 0.075f, 0.075f), look.Hair);

            switch (look.Style)
            {
                case HairStyle.Bob:
                    ToonKit.Cube(t, "bob.l", new Vector3(-0.105f, 1.53f, 0.005f), new Vector3(0.055f, 0.19f, 0.19f), look.HairShade);
                    ToonKit.Cube(t, "bob.r", new Vector3(0.105f, 1.53f, 0.005f), new Vector3(0.055f, 0.19f, 0.19f), look.HairShade);
                    break;
                case HairStyle.Long:
                    // Масса ниже головы: у Ноа волосы до лопаток.
                    ToonKit.Capsule(t, "hair.long", new Vector3(0f, 1.36f, -0.10f), new Vector3(0.22f, 0.30f, 0.14f), look.Hair);
                    ToonKit.Cube(t, "hair.tail", new Vector3(0f, 1.18f, -0.115f), new Vector3(0.20f, 0.24f, 0.10f), look.HairShade);
                    break;
            }

            // Глаза — тёмные диски, чтобы читался взгляд на расстоянии.
            ToonKit.Sphere(t, "eye.l", new Vector3(-0.045f, 1.575f, 0.098f), 0.042f, look.Eye);
            ToonKit.Sphere(t, "eye.r", new Vector3(0.045f, 1.575f, 0.098f), 0.042f, look.Eye);
            ToonKit.Cube(t, "mouth", new Vector3(0f, 1.505f, 0.100f), new Vector3(0.055f, 0.012f, 0.02f), new Color(0.55f, 0.28f, 0.32f));
        }

        private static Transform Pivot(Transform parent, string name, Vector3 localPosition)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPosition;
            return go.transform;
        }

        /// <summary>
        /// Походка: фаза растёт от пройденного пути, а не от времени — на месте
        /// персонаж не «семенит». speed01 = 0..1 (шаг/бег).
        /// </summary>
        public void Animate(float speed01, float distance)
        {
            var phase = distance * 3.4f + _phase + Time.time * (1f - Mathf.Clamp01(speed01)) * 0.6f;
            var swing = Mathf.Sin(phase) * Mathf.Lerp(6f, 42f, Mathf.Clamp01(speed01));

            _leftLeg.localRotation = Quaternion.Euler(swing, 0f, 0f);
            _rightLeg.localRotation = Quaternion.Euler(-swing, 0f, 0f);
            _leftArm.localRotation = Quaternion.Euler(-swing * 0.65f, 0f, 0f);
            _rightArm.localRotation = Quaternion.Euler(swing * 0.65f, 0f, 0f);

            var bob = Mathf.Abs(Mathf.Sin(phase)) * Mathf.Lerp(0.004f, 0.035f, Mathf.Clamp01(speed01));
            var basePos = _body.localPosition;
            _body.localPosition = new Vector3(basePos.x, bob, basePos.z);
        }

        /// <summary>Спокойное дыхание для NPC, которые стоят на месте.</summary>
        public void Idle()
        {
            var breathe = Mathf.Sin(Time.time * 1.4f + _phase) * 0.006f;
            _body.localPosition = new Vector3(0f, breathe, 0f);
            _leftArm.localRotation = Quaternion.Euler(4f, 0f, 6f);
            _rightArm.localRotation = Quaternion.Euler(-4f, 0f, -6f);
        }

        public void LookAt(Vector3 worldPoint)
        {
            var flat = new Vector3(worldPoint.x, _root.position.y, worldPoint.z);
            if ((flat - _root.position).sqrMagnitude < 0.0004f) return;
            var target = Quaternion.LookRotation(flat - _root.position, Vector3.up);
            _root.rotation = Quaternion.Slerp(_root.rotation, target, Time.deltaTime * 4f);
        }

        public float Height => _height;
    }
}
