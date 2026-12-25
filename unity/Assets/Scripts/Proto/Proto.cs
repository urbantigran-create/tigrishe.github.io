using UnityEngine;
using UnityEngine.Rendering;

namespace Rebound.Proto
{
    /// <summary>
    /// Точка сборки прототипа: свет, двор, игрок, камера, NPC, диалоги.
    ///
    /// В сцене лежит один объект с этим компонентом — всё остальное строится в
    /// Awake. Так сцена не тянет за собой YAML с GUID'ами: её можно пересоздать
    /// одной командой меню и она откроется в любой версии Unity.
    ///
    /// Шаблоны материалов приходят из редактора (ProtoScene). Если поле пустое —
    /// это не ошибка: ToonKit найдёт шейдер по имени, а если и его нет, возьмёт
    /// URP/Lit. Прототип должен запускаться даже «голым».
    /// </summary>
    public sealed class Proto : MonoBehaviour
    {
        [Header("Шаблоны материалов (ставит ProtoScene)")]
        public Material ToonTemplate;
        public Material OutlineTemplate;
        public Material FlatTemplate;

        [Header("Мир")]
        public Vector3 PlayerSpawn = new Vector3(0f, 0.05f, -7.5f);
        public float SpawnYaw = 0f;

        private PlayerMotor _player;
        private OrbitCamera _camera;

        private void Awake()
        {
            ToonKit.Init(ToonTemplate, OutlineTemplate, FlatTemplate);
            SetupRendering();
            Yard.Build(transform);
            BuildPlayer();
            BuildNpcs();
            BuildUi();
        }

        // ── свет и небо ──────────────────────────────────────────────────

        private void SetupRendering()
        {
            // Солнце под углом, как в three.js-версии: длинные тени читают форму.
            var sunGo = new GameObject("sun");
            sunGo.transform.SetParent(transform, false);
            sunGo.transform.rotation = Quaternion.Euler(46f, -38f, 0f);
            var sun = sunGo.AddComponent<Light>();
            sun.type = LightType.Directional;
            sun.color = new Color(1f, 0.95f, 0.86f);
            sun.intensity = 1.9f;
            sun.shadows = LightShadows.Soft;
            sun.shadowStrength = 0.72f;

            // Заполняющий свет с неба — чтобы тень не была чёрной.
            RenderSettings.ambientMode = AmbientMode.Trilight;
            RenderSettings.ambientSkyColor = new Color(0.72f, 0.78f, 0.92f);
            RenderSettings.ambientEquatorColor = new Color(0.66f, 0.66f, 0.72f);
            RenderSettings.ambientGroundColor = new Color(0.42f, 0.38f, 0.36f);

            var sky = Shader.Find("Skybox/Procedural");
            if (sky != null)
            {
                var skybox = new Material(sky);
                skybox.SetFloat("_SunSize", 0.045f);
                skybox.SetFloat("_AtmosphereThickness", 0.85f);
                skybox.SetColor("_SkyTint", new Color(0.62f, 0.72f, 0.95f));
                skybox.SetColor("_GroundColor", new Color(0.55f, 0.52f, 0.5f));
                skybox.SetFloat("_Exposure", 1.15f);
                RenderSettings.skybox = skybox;
            }

            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            RenderSettings.fogColor = new Color(0.76f, 0.81f, 0.9f);
            RenderSettings.fogStartDistance = 34f;
            RenderSettings.fogEndDistance = 78f;

            Application.targetFrameRate = 60;
        }

        // ── игрок ────────────────────────────────────────────────────────

        private void BuildPlayer()
        {
            var go = new GameObject("player") { tag = "Player" };
            go.transform.SetParent(transform, false);
            go.transform.position = PlayerSpawn;
            go.transform.rotation = Quaternion.Euler(0f, SpawnYaw, 0f);

            var cc = go.AddComponent<CharacterController>();
            cc.height = 1.7f;
            cc.radius = 0.3f;
            cc.center = new Vector3(0f, 0.85f, 0f);
            cc.slopeLimit = 52f;
            cc.stepOffset = 0.35f;
            cc.skinWidth = 0.03f;

            _camera = BuildCamera(go.transform);
            var mannequin = Mannequin.Build(go.transform, Palettes.Kai, "Kai", Vector3.zero, 0f);
            // Манекен — визуал; коллайдер у игрока один, от CharacterController.
            var collider = mannequin.Root.GetComponentInChildren<Collider>();
            if (collider != null) Destroy(collider);

            _player = go.AddComponent<PlayerMotor>();
            _player.Visual = mannequin;
            _player.CameraPivot = _camera.transform;

            go.AddComponent<PlayerInteractor>();
        }

        private OrbitCamera BuildCamera(Transform follow)
        {
            var existing = Camera.main;
            GameObject camGo;

            if (existing != null)
            {
                camGo = existing.gameObject;
                if (camGo.tag != "MainCamera") camGo.tag = "MainCamera";
            }
            else
            {
                camGo = new GameObject("camera") { tag = "MainCamera" };
                camGo.transform.SetParent(transform, false);
                camGo.AddComponent<Camera>();
            }

            var cam = camGo.GetComponent<Camera>();
            cam.fieldOfView = 48f;
            cam.nearClipPlane = 0.08f;
            cam.farClipPlane = 140f;
            cam.clearFlags = CameraClearFlags.Skybox;

            if (camGo.GetComponent<AudioListener>() == null) camGo.AddComponent<AudioListener>();

            var orbit = camGo.GetComponent<OrbitCamera>();
            if (orbit == null) orbit = camGo.AddComponent<OrbitCamera>();
            orbit.Target = follow;
            orbit.Distance = 3.9f;
            orbit.Pitch = 16f;
            return orbit;
        }

        // ── NPC ──────────────────────────────────────────────────────────

        private void BuildNpcs()
        {
            Yard.Npc(transform, Palettes.Mimi, "Мими", new Vector3(2.4f, 0f, 4.0f), 196f, Dialogues.Mimi());
            Yard.Npc(transform, Palettes.Noah, "Ноа", new Vector3(-5.4f, 0f, 9.0f), 178f, Dialogues.Noah());
        }

        // ── интерфейс ────────────────────────────────────────────────────

        private void BuildUi()
        {
            var ui = new GameObject("ui");
            ui.transform.SetParent(transform, false);
            ui.AddComponent<DialogueRunner>();

            var hud = ui.AddComponent<Hud>();
            hud.Interactor = _player != null ? _player.GetComponent<PlayerInteractor>() : null;
        }
    }
}
