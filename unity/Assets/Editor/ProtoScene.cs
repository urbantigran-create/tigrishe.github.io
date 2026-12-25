using System.Collections.Generic;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace Rebound.EditorTools
{
    /// <summary>
    /// Готовит сцену прототипа: материалы-шаблоны, саму сцену с одним объектом
    /// <see cref="Proto"/>, список сцен сборки и шейдеры «всегда в сборке».
    ///
    /// Ассеты всё равно создаются кодом: сцена — три строки YAML с одним
    /// компонентом, а материалы — четыре поля. Так проект не зависит от GUID'ов
    /// и открывается в 2022.3 и в Unity 6 одинаково.
    /// </summary>
    public static class ProtoScene
    {
        public const string ScenePath = "Assets/Scenes/Proto.unity";
        private const string MaterialDir = "Assets/Materials/Proto";
        private const string ToonPath = MaterialDir + "/Proto-Toon.mat";
        private const string OutlinePath = MaterialDir + "/Proto-Outline.mat";
        private const string FlatPath = MaterialDir + "/Proto-Flat.mat";
        private const string BootPath = "Assets/Scenes/Boot.unity";

        [MenuItem("Rebound/Prepare Prototype")]
        public static void Prepare()
        {
            Ensure();
            AssetDatabase.SaveAssets();
            Debug.Log("[ProtoScene] сцена прототипа готова: " + ScenePath);
        }

        public static void Ensure()
        {
            Directory.CreateDirectory("Assets/Scenes");
            Directory.CreateDirectory(MaterialDir);
            AssetDatabase.Refresh();

            var toon = Template(ToonPath, "Rebound/Toon");
            var outline = Template(OutlinePath, "Rebound/ToonOutline");
            var flat = Template(FlatPath, "Universal Render Pipeline/Lit");

            if (!File.Exists(ScenePath))
            {
                var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
                var go = new GameObject("Proto");
                var proto = go.AddComponent<Rebound.Proto.Proto>();
                proto.ToonTemplate = toon;
                proto.OutlineTemplate = outline;
                proto.FlatTemplate = flat;

                EditorSceneManager.MarkSceneDirty(scene);
                EditorSceneManager.SaveScene(scene, ScenePath);
                AssetDatabase.Refresh();
            }
            else
            {
                var proto = FindProto();
                if (proto != null && (proto.ToonTemplate == null || proto.OutlineTemplate == null))
                {
                    proto.ToonTemplate = toon;
                    proto.OutlineTemplate = outline;
                    proto.FlatTemplate = flat;
                    EditorUtility.SetDirty(proto);
                }
            }

            BuildSettings();
            AlwaysIncludedShaders();
            PreferLegacyInput();
        }

        /// <summary>Прототип первым, заглушка Boot — запасным: сборка не падает, если одной нет.</summary>
        public static string[] Scenes()
        {
            var list = new List<string> { ScenePath };
            if (File.Exists(BootPath)) list.Add(BootPath);
            return list.ToArray();
        }

        private static Rebound.Proto.Proto FindProto()
        {
            var scene = EditorSceneManager.OpenScene(ScenePath, OpenSceneMode.Additive);
            Rebound.Proto.Proto found = null;
            foreach (var root in scene.GetRootGameObjects())
            {
                found = root.GetComponentInChildren<Rebound.Proto.Proto>(true);
                if (found != null) break;
            }

            EditorSceneManager.CloseScene(scene, true);
            return found;
        }

        private static void BuildSettings()
        {
            var scenes = new List<EditorBuildSettingsScene>
            {
                new EditorBuildSettingsScene(ScenePath, true),
            };

            if (File.Exists(BootPath))
            {
                scenes.Add(new EditorBuildSettingsScene(BootPath, true));
            }

            EditorBuildSettings.scenes = scenes.ToArray();
        }

        private static Material Template(string path, string shaderName)
        {
            var existing = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (existing != null) return existing;

            var shader = Shader.Find(shaderName);
            if (shader == null)
            {
                Debug.LogWarning($"[ProtoScene] шейдер {shaderName} не найден — материал не создан.");
                return null;
            }

            var mat = new Material(shader) { name = Path.GetFileNameWithoutExtension(path) };
            AssetDatabase.CreateAsset(mat, path);
            return mat;
        }

        /// <summary>
        /// Шейдеры, которые материалы прототипа ищут по имени в рантайме, должны
        /// попасть в сборку. Материалы на них ссылаются, но страховка дешёвая:
        /// ловим случай, когда сцену пересобрали и ссылка потерялась.
        /// </summary>
        private static void AlwaysIncludedShaders()
        {
            try
            {
                var assets = AssetDatabase.LoadAllAssetsAtPath("ProjectSettings/GraphicsSettings.asset");
                if (assets == null || assets.Length == 0) return;

                var so = new SerializedObject(assets[0]);
                var list = so.FindProperty("m_AlwaysIncludedShaders");
                if (list == null) return;

                foreach (var name in new[] { "Rebound/Toon", "Rebound/ToonOutline", "Skybox/Procedural" })
                {
                    var shader = Shader.Find(name);
                    if (shader == null) continue;

                    var present = false;
                    for (var i = 0; i < list.arraySize; i++)
                    {
                        if (list.GetArrayElementAtIndex(i).objectReferenceValue == shader)
                        {
                            present = true;
                            break;
                        }
                    }

                    if (present) continue;
                    list.InsertArrayElementAtIndex(list.arraySize);
                    list.GetArrayElementAtIndex(list.arraySize - 1).objectReferenceValue = shader;
                }

                so.ApplyModifiedPropertiesWithoutUndo();
            }
            catch (System.Exception e)
            {
                Debug.LogWarning("[ProtoScene] не удалось обновить Always Included Shaders: " + e.Message);
            }
        }

        /// <summary>
        /// Прототип читает старый Input (WASD/мышь). Если проект переключён
        /// только на Input System, UnityEngine.Input бросает исключение — ставим
        /// «Both», чтобы работало и так, и так. Настройка живёт в
        /// ProjectSettings.asset, публичного API у неё нет.
        /// </summary>
        private static void PreferLegacyInput()
        {
            try
            {
                var assets = AssetDatabase.LoadAllAssetsAtPath("ProjectSettings/ProjectSettings.asset");
                if (assets == null || assets.Length == 0) return;

                var so = new SerializedObject(assets[0]);
                var handler = so.FindProperty("activeInputHandler");
                if (handler == null) return;
                if (handler.intValue == 2) return;

                handler.intValue = 2;   // 0 — старый, 1 — новый, 2 — оба
                so.ApplyModifiedPropertiesWithoutUndo();
                Debug.Log("[ProtoScene] Active Input Handling → Both (нужен старый Input).");
            }
            catch (System.Exception e)
            {
                Debug.LogWarning("[ProtoScene] Active Input Handling не изменён: " + e.Message);
            }
        }
    }
}
