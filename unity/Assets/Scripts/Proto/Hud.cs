using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Экранный слой прототипа: точка прицела, подсказка «E — поговорить»,
    /// список управления и напоминание про захват курсора.
    ///
    /// IMGUI, а не Canvas: ноль ассетов и ноль GUID'ов, а для прототипа важнее
    /// менять текст, чем рисовать красивые рамки.
    ///
    /// Важная деталь: GUI.skin существует только внутри OnGUI. Поэтому стили
    /// создаются там же, лениво, а не в Start — иначе Unity бросит исключение
    /// при первом же кадре.
    /// </summary>
    public sealed class Hud : MonoBehaviour
    {
        public PlayerInteractor Interactor;
        public float HelpSeconds = 14f;

        private GUIStyle _prompt;
        private GUIStyle _help;
        private GUIStyle _center;
        private Texture2D _dot;
        private float _startTime;

        private void Start()
        {
            _startTime = Time.time;
        }

        private void OnDestroy()
        {
            if (_dot != null) Destroy(_dot);
        }

        private void EnsureStyles()
        {
            if (_prompt != null) return;

            _dot = Solid(new Color(1f, 1f, 1f, 0.55f));

            _prompt = new GUIStyle(GUI.skin.label)
            {
                fontSize = 20,
                alignment = TextAnchor.MiddleCenter,
            };
            _prompt.normal.textColor = Color.white;

            _help = new GUIStyle(GUI.skin.label)
            {
                fontSize = 15,
                wordWrap = true,
            };
            _help.normal.textColor = new Color(1f, 1f, 1f, 0.85f);

            _center = new GUIStyle(GUI.skin.label)
            {
                fontSize = 16,
                alignment = TextAnchor.MiddleCenter,
            };
            _center.normal.textColor = new Color(1f, 0.92f, 0.72f);
        }

        private void OnGUI()
        {
            EnsureStyles();

            // Точка вместо прицела: подсказывает центр экрана, не мешает читать.
            GUI.DrawTexture(new Rect(Screen.width * 0.5f - 2f, Screen.height * 0.5f - 2f, 4f, 4f), _dot);

            var elapsed = Time.time - _startTime;
            if (elapsed < HelpSeconds)
            {
                var alpha = Mathf.Clamp01((HelpSeconds - elapsed) / 2f);
                var old = GUI.color;
                GUI.color = new Color(1f, 1f, 1f, alpha);
                GUI.Label(new Rect(24f, 24f, 340f, 140f),
                          "WASD — идти\nShift — бежать\nSpace — прыжок\nмышь — камера, колесо — зум\nE — поговорить\nEsc — отпустить курсор",
                          _help);
                GUI.color = old;
            }

            var talking = DialogueRunner.Instance != null && DialogueRunner.Instance.Busy;
            if (Cursor.lockState != CursorLockMode.Locked && !talking)
            {
                GUI.Label(new Rect(Screen.width * 0.5f - 240f, Screen.height * 0.5f + 40f, 480f, 28f),
                          "клик — захватить мышь", _center);
            }

            if (talking || Interactor == null || Interactor.Current == null) return;

            GUI.Label(new Rect(Screen.width * 0.5f - 260f, Screen.height - 96f, 520f, 28f),
                      "E — поговорить: " + Interactor.Current.DisplayName, _prompt);
        }

        private static Texture2D Solid(Color color)
        {
            var tex = new Texture2D(1, 1, TextureFormat.RGBA32, false);
            tex.SetPixel(0, 0, color);
            tex.Apply();
            return tex;
        }
    }
}
