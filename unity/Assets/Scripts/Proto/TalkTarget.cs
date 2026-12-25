using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Персонаж, с которым можно заговорить. Держит свой разговор и маркер над
    /// головой; маркер прячется, пока идёт разговор, чтобы не мигал в кадре.
    /// </summary>
    public sealed class TalkTarget : MonoBehaviour
    {
        public string DisplayName = "?";
        public DialogueScript Script;
        public Mannequin Visual;
        public Color MarkerColor = Color.white;

        private Transform _marker;
        private Vector3 _markerBase;

        public void Configure(string displayName, DialogueScript script, Mannequin visual, Color markerColor)
        {
            DisplayName = displayName;
            Script = script;
            Visual = visual;
            MarkerColor = markerColor;

            _marker = ToonKit.Sphere(transform, "marker", new Vector3(0f, 2.05f, 0f), 0.085f, markerColor).transform;
            var spinner = _marker.gameObject.AddComponent<Spinner>();
            spinner.DegreesPerSecond = 120f;
            _markerBase = _marker.localPosition;
        }

        private void Update()
        {
            if (_marker == null) return;

            var busy = DialogueRunner.Instance != null && DialogueRunner.Instance.Busy;
            _marker.gameObject.SetActive(!busy);
            if (busy) return;

            _marker.localPosition = _markerBase + Vector3.up * (Mathf.Sin(Time.time * 2f) * 0.03f);

            if (Visual != null)
            {
                Visual.Idle();
                var player = GameObject.FindGameObjectWithTag("Player");
                if (player != null) Visual.LookAt(player.transform.position);
            }
        }
    }

    /// <summary>Медленное вращение — маркер «со мной можно поговорить».</summary>
    public sealed class Spinner : MonoBehaviour
    {
        public float DegreesPerSecond = 90f;

        private void Update()
        {
            transform.Rotate(Vector3.up, DegreesPerSecond * Time.deltaTime, Space.Self);
        }
    }
}
