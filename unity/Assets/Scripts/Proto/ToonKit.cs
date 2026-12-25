using System.Collections.Generic;
using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Материалы и примитивы прототипа.
    ///
    /// Почему не «просто Shader.Find на каждый объект»: в собранном плеере шейдер
    /// находится по имени только если он попал в сборку. Шаблоны материалов
    /// приходят из сцены (их создаёт ProtoScene в редакторе), а здесь мы лишь
    /// клонируем шаблон и меняем цвет — тогда шейдер гарантированно в билде.
    /// Если шаблонов нет (человек нажал Play в пустой сцене), остаётся
    /// Shader.Find и честный фолбэк на URP/Lit.
    /// </summary>
    public static class ToonKit
    {
        private static Material _toon;
        private static Material _outline;
        private static Material _flat;
        private static Material _outlineInstance;
        private static readonly Dictionary<Color, Material> ToonCache = new Dictionary<Color, Material>();
        private static readonly Dictionary<Color, Material> FlatCache = new Dictionary<Color, Material>();

        public static Material OutlineTemplate => _outline;

        public static void Init(Material toonTemplate, Material outlineTemplate, Material flatTemplate)
        {
            _toon = toonTemplate != null ? toonTemplate : Find("Rebound/Toon");
            _outline = outlineTemplate != null ? outlineTemplate : Find("Rebound/ToonOutline");
            _flat = flatTemplate != null ? flatTemplate : Find("Universal Render Pipeline/Lit");
            ToonCache.Clear();
            FlatCache.Clear();
            _outlineInstance = null;
        }

        private static Material Find(string shaderName)
        {
            var shader = Shader.Find(shaderName);
            if (shader == null)
            {
                Debug.LogWarning($"[Proto] шейдер {shaderName} не найден — беру URP/Lit.");
                return null;
            }

            return new Material(shader);
        }

        /// <summary>Тун-материал цвета c. Тень — тот же цвет, умноженный на 0.72.</summary>
        public static Material Toon(Color c)
        {
            if (ToonCache.TryGetValue(c, out var cached)) return cached;

            Material mat;
            if (_toon != null && _toon.shader != null && _toon.shader.name == "Rebound/Toon")
            {
                mat = new Material(_toon);
                mat.SetColor("_BaseColor", c);
                mat.SetColor("_ShadeColor", new Color(c.r * 0.72f, c.g * 0.72f, c.b * 0.78f));
                mat.SetFloat("_Steps", 3f);
                mat.SetFloat("_Soft", 0.02f);
            }
            else
            {
                mat = Flat(c);
            }

            ToonCache[c] = mat;
            return mat;
        }

        public static Material Flat(Color c)
        {
            if (FlatCache.TryGetValue(c, out var cached)) return cached;

            var template = _flat != null ? _flat : Find("Universal Render Pipeline/Lit");
            var mat = template != null ? new Material(template) : new Material(Shader.Find("Sprites/Default"));
            mat.SetColor("_BaseColor", c);
            if (mat.HasProperty("_Smoothness")) mat.SetFloat("_Smoothness", 0.15f);
            FlatCache[c] = mat;
            return mat;
        }

        /// <summary>Один материал контура на весь мир: цвет и толщина общие.</summary>
        public static Material Outline()
        {
            if (_outline == null) return null;
            if (_outlineInstance != null) return _outlineInstance;

            _outlineInstance = new Material(_outline);
            _outlineInstance.SetColor("_Color", new Color(0.12f, 0.10f, 0.16f));
            _outlineInstance.SetFloat("_Thickness", 0.004f);
            return _outlineInstance;
        }

        // ── примитивы ────────────────────────────────────────────────────

        public static GameObject Cube(Transform parent, string name, Vector3 pos, Vector3 size,
                                      Color color, bool collider = true, bool outline = true)
        {
            return Primitive(parent, PrimitiveType.Cube, name, pos, size, color, collider, outline);
        }

        public static GameObject Sphere(Transform parent, string name, Vector3 pos, float diameter,
                                        Color color, bool collider = false, bool outline = false)
        {
            return Primitive(parent, PrimitiveType.Sphere, name, pos, Vector3.one * diameter, color, collider, outline);
        }

        public static GameObject Capsule(Transform parent, string name, Vector3 pos, Vector3 size,
                                         Color color, bool outline = false)
        {
            return Primitive(parent, PrimitiveType.Capsule, name, pos, size, color, false, outline);
        }

        public static GameObject Cylinder(Transform parent, string name, Vector3 pos, Vector3 size,
                                          Color color, bool collider = false, bool outline = false)
        {
            return Primitive(parent, PrimitiveType.Cylinder, name, pos, size, color, collider, outline);
        }

        private static GameObject Primitive(Transform parent, PrimitiveType type, string name, Vector3 pos,
                                            Vector3 size, Color color, bool collider, bool outline)
        {
            var go = GameObject.CreatePrimitive(type);
            go.name = name;
            go.transform.SetParent(parent, false);
            go.transform.localPosition = pos;
            go.transform.localScale = size;

            go.GetComponent<MeshRenderer>().sharedMaterial = Toon(color);

            if (!collider)
            {
                var col = go.GetComponent<Collider>();
                if (col != null)
                {
                    // гасим сразу: Destroy сработает только в конце кадра, а
                    // CharacterController игрока двигается уже в этом
                    col.enabled = false;
                    Object.Destroy(col);
                }
            }

            if (outline) AddOutline(go);
            return go;
        }

        /// <summary>
        /// Контур «инвертированный корпус»: копия меша дочерним объектом с
        /// материалом, который рисует только задние грани. Так контур не спорит
        /// с основным материалом за сабмеши.
        /// </summary>
        public static void AddOutline(GameObject go)
        {
            var mf = go.GetComponent<MeshFilter>();
            var mat = Outline();
            if (mf == null || mf.sharedMesh == null || mat == null) return;

            var child = new GameObject("outline");
            child.transform.SetParent(go.transform, false);
            child.AddComponent<MeshFilter>().sharedMesh = mf.sharedMesh;
            child.AddComponent<MeshRenderer>().sharedMaterial = mat;
        }
    }
}
