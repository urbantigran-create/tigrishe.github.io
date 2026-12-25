using System.IO;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;
using UnityEngine.SceneManagement;

namespace Rebound.EditorTools
{
    /// <summary>
    /// Сборка проекта без человека: то, что делает CI на game-ci/unity-builder.
    ///
    /// Сцена, URP-ассет и материалы создаются кодом, а не лежат в репозитории
    /// бинарными YAML-файлами с GUID'ами. Так проект открывается в любой
    /// редакции Unity (2022.3 → 6) и не ломается от пересоздания ассетов:
    /// при первом запуске всё генерируется заново, а уже готовые ассеты
    /// переиспользуются.
    ///
    /// Локально: меню Rebound → Prepare Project, затем обычный Build.
    /// В CI: game-ci вызывает CiBuild.BuildWebGL / BuildLinux / BuildWindows.
    /// </summary>
    public static class CiBuild
    {
        private const string ScenePath = "Assets/Scenes/Boot.unity";
        private const string SettingsDir = "Assets/Settings";
        private const string RpPath = SettingsDir + "/URP-Rebound.asset";
        private const string RendererPath = SettingsDir + "/URP-Rebound-Renderer.asset";
        private const string MaterialDir = "Assets/Materials";
        private const string CubeMatPath = MaterialDir + "/Debug-Cube.mat";
        private const string FloorMatPath = MaterialDir + "/Debug-Floor.mat";

        [MenuItem("Rebound/Prepare Project")]
        public static void Prepare()
        {
            EnsureUrp();
            EnsureScene();
            // Прототип строится отдельной сценой (Assets/Scenes/Proto.unity) и
            // должен быть первым в списке сборки: Boot с вращающимся кубом
            // остаётся запасным экраном, если что-то в прототипе не поднялось.
            ProtoScene.Ensure();
            ApplyPlayerSettings();
            AssetDatabase.SaveAssets();
        }

        [MenuItem("Rebound/Build/WebGL")]
        public static void BuildWebGL() => Build(BuildTarget.WebGL, "Builds/WebGL");

        [MenuItem("Rebound/Build/Linux")]
        public static void BuildLinux() => Build(BuildTarget.StandaloneLinux64, "Builds/Linux/Rebound.x86_64");

        [MenuItem("Rebound/Build/Windows")]
        public static void BuildWindows() => Build(BuildTarget.StandaloneWindows64, "Builds/Windows/Rebound.exe");

        // ── URP ───────────────────────────────────────────────────────────

        private static void EnsureUrp()
        {
            Directory.CreateDirectory(SettingsDir);
            AssetDatabase.Refresh();

            var rendererData = AssetDatabase.LoadAssetAtPath<UniversalRendererData>(RendererPath);
            if (rendererData == null)
            {
                rendererData = ScriptableObject.CreateInstance<UniversalRendererData>();
                AssetDatabase.CreateAsset(rendererData, RendererPath);
            }

            var rp = AssetDatabase.LoadAssetAtPath<UniversalRenderPipelineAsset>(RpPath);
            if (rp == null)
            {
                rp = ScriptableObject.CreateInstance<UniversalRenderPipelineAsset>();
                AssetDatabase.CreateAsset(rp, RpPath);

                // Поле приватное, публичного сеттера для списка рендереров нет.
                var so = new SerializedObject(rp);
                var list = so.FindProperty("m_RendererDataList");
                if (list != null)
                {
                    list.arraySize = 1;
                    list.GetArrayElementAtIndex(0).objectReferenceValue = rendererData;
                    so.ApplyModifiedPropertiesWithoutUndo();
                }
            }

            // Проектные настройки качества — путь самый совместимый между 2022.3 и 6.
            GraphicsSettings.defaultRenderPipeline = rp;
            for (var i = 0; i < QualitySettings.names.Length; i++)
            {
                QualitySettings.SetQualityLevel(i, false);
                QualitySettings.renderPipeline = rp;
            }
            QualitySettings.SetQualityLevel(0, false);
        }

        // ── сцена-заглушка ────────────────────────────────────────────────

        private static void EnsureScene()
        {
            if (File.Exists(ScenePath)) return;
            Directory.CreateDirectory("Assets/Scenes");
            Directory.CreateDirectory(MaterialDir);
            AssetDatabase.Refresh();

            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            // Свет: одно направление, как в three.js-версии (world.sun).
            var sunGo = new GameObject("Sun");
            var sun = sunGo.AddComponent<Light>();
            sun.type = LightType.Directional;
            sun.color = new Color(1f, 0.94f, 0.84f);
            sun.intensity = 2.05f;
            sun.shadows = LightShadows.Soft;
            sunGo.transform.rotation = Quaternion.Euler(50f, -140f, 0f);

            // Камера смотрит на куб так же, как игровая камера смотрит на Кая.
            var camGo = new GameObject("Main Camera") { tag = "MainCamera" };
            var cam = camGo.AddComponent<Camera>();
            cam.fieldOfView = 40f;
            cam.clearFlags = CameraClearFlags.Skybox;
            camGo.transform.position = new Vector3(0f, 1.55f, -3.2f);
            camGo.transform.LookAt(new Vector3(0f, 1.0f, 0f));

            var floor = GameObject.CreatePrimitive(PrimitiveType.Plane);
            floor.name = "Floor";
            floor.transform.localScale = new Vector3(4f, 1f, 4f);
            floor.GetComponent<MeshRenderer>().sharedMaterial = Material(FloorMatPath, new Color(0.82f, 0.8f, 0.76f), 0.85f);

            var cube = GameObject.CreatePrimitive(PrimitiveType.Cube);
            cube.name = "Debug Cube";
            cube.transform.position = new Vector3(0f, 1f, 0f);

            // Два материала на одном рендерере: тун + контур. Если шейдер контура
            // не нашёлся, остаётся только тун — сборка от этого не падает.
            var toonMat = ToonMaterial(CubeMatPath, new Color(0.55f, 0.62f, 0.78f), new Color(0.44f, 0.5f, 0.66f));
            var outline = Shader.Find("Rebound/ToonOutline");
            var renderer = cube.GetComponent<MeshRenderer>();
            if (outline != null)
            {
                var outlineMat = new Material(outline);
                AssetDatabase.CreateAsset(outlineMat, MaterialDir + "/Debug-Cube-Outline.mat");
                renderer.sharedMaterials = new[] { toonMat, outlineMat };
            }
            else
            {
                renderer.sharedMaterial = toonMat;
            }

            cube.AddComponent<Turn>();

            EditorSceneManager.MarkSceneDirty(scene);
            EditorSceneManager.SaveScene(scene, ScenePath);
            AssetDatabase.Refresh();
        }

        private static Material Material(string path, Color color, float smoothness)
        {
            var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (mat != null) return mat;
            mat = new Material(Shader.Find("Universal Render Pipeline/Lit"));
            mat.SetColor("_BaseColor", color);
            mat.SetFloat("_Smoothness", smoothness);
            AssetDatabase.CreateAsset(mat, path);
            return mat;
        }

        /// <summary>
        /// Материал на нашем тун-шейдере. Shader.Find возвращает null, только если
        /// файл шейдера потерялся, поэтому падаем обратно на Lit — сцена всё равно
        /// соберётся и по кадру будет видно, что шейдер не подхватился (розовый
        /// Lit вместо ступенек).
        /// </summary>
        private static Material ToonMaterial(string path, Color color, Color shade)
        {
            var toon = Shader.Find("Rebound/Toon");
            if (toon == null)
            {
                Debug.LogWarning("[CiBuild] Rebound/Toon не найден — беру URP/Lit.");
                return Material(path, color, 0.2f);
            }

            var mat = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (mat != null) return mat;

            mat = new Material(toon);
            mat.SetColor("_BaseColor", color);
            mat.SetColor("_ShadeColor", shade);
            mat.SetFloat("_Steps", 4f);
            AssetDatabase.CreateAsset(mat, path);
            return mat;
        }

        // ── настройки плеера ──────────────────────────────────────────────

        private static void ApplyPlayerSettings()
        {
            PlayerSettings.companyName = "Tigrishe";
            PlayerSettings.productName = "Rebound of the Heart";
            PlayerSettings.colorSpace = ColorSpace.Linear;
            // GitHub Pages не умеет отдавать Brotli/gzip с правильным заголовком:
            // сжатые .unityweb браузер получает как мусор. Отключаем сжатие —
            // сборка толще, зато работает на статическом хостинге как есть.
            PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;
            PlayerSettings.WebGL.decompressionFallback = false;
        }

        // ── сборка ────────────────────────────────────────────────────────

        private static void Build(BuildTarget target, string location)
        {
            Prepare();

            var report = BuildPipeline.BuildPlayer(new BuildPlayerOptions
            {
                scenes = ProtoScene.Scenes(),
                locationPathName = location,
                target = target,
                options = BuildOptions.None,
            });

            var summary = report.summary;
            Debug.Log($"[CiBuild] {target}: {summary.result}, {summary.totalSize / (1024 * 1024)} MB -> {location}");

            if (summary.result == UnityEditor.Build.Reporting.BuildResult.Succeeded) return;

            if (Application.isBatchMode) EditorApplication.Exit(1);
            throw new BuildFailedException($"Сборка {target} упала: {summary.result}");
        }
    }
}
