using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Ищет ближайшего собеседника в радиусе и начинает разговор по E.
    /// Скан по таймеру, а не каждый кадр: Physics.OverlapSphere — не бесплатный.
    /// </summary>
    public sealed class PlayerInteractor : MonoBehaviour
    {
        public float Radius = 2.6f;
        public float ScanInterval = 0.12f;

        public TalkTarget Current { get; private set; }

        private float _nextScan;
        private readonly Collider[] _hits = new Collider[16];

        private void Update()
        {
            if (Time.time >= _nextScan)
            {
                _nextScan = Time.time + ScanInterval;
                Current = Scan();
            }

            var runner = DialogueRunner.Instance;
            if (runner == null) return;

            var motor = GetComponent<PlayerMotor>();
            if (motor != null) motor.Locked = runner.Busy;

            if (Current == null || runner.Busy) return;
            if (Input.GetKeyDown(KeyCode.E)) runner.Begin(Current.Script);
        }

        private TalkTarget Scan()
        {
            var count = Physics.OverlapSphereNonAlloc(transform.position + Vector3.up * 0.9f, Radius,
                                                     _hits, ~0, QueryTriggerInteraction.Collide);
            TalkTarget best = null;
            var bestDistance = float.MaxValue;

            for (var i = 0; i < count; i++)
            {
                var target = _hits[i].GetComponentInParent<TalkTarget>();
                if (target == null) continue;

                var d = (target.transform.position - transform.position).sqrMagnitude;
                if (d >= bestDistance) continue;
                bestDistance = d;
                best = target;
            }

            return best;
        }
    }
}
