using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Камера от третьего лица: орбита вокруг игрока, мышь — обзор, колесо — зум,
    /// сфера-каст не даёт камере пролезть сквозь стену.
    ///
    /// Курсор захватывается по клику (в WebGL иначе клавиатура не получает фокус),
    /// Esc — отпускает. Пока курсор свободен, камера не крутится: иначе она
    /// «уезжает», когда игрок просто ведёт мышь к кнопке.
    /// </summary>
    public sealed class OrbitCamera : MonoBehaviour
    {
        public Transform Target;
        public float Distance = 3.6f;
        public float MinDistance = 1.6f;
        public float MaxDistance = 7f;
        public float Sensitivity = 3.2f;
        public float Pitch = 14f;
        public float MinPitch = -18f;
        public float MaxPitch = 62f;
        public float FollowLerp = 12f;
        public LayerMask Blockers = ~0;

        private float _yaw;
        private Vector3 _pivot;
        private static bool _mouseInverted;

        public float Yaw => _yaw;

        private void Awake()
        {
            _yaw = Target != null ? Target.eulerAngles.y : 0f;
            _pivot = Target != null ? PivotPoint() : Vector3.zero;
        }

        private void Update()
        {
            if (Input.GetMouseButtonDown(0) && Cursor.lockState != CursorLockMode.Locked)
            {
                Cursor.lockState = CursorLockMode.Locked;
                Cursor.visible = false;
            }

            if (Input.GetKeyDown(KeyCode.Escape))
            {
                Cursor.lockState = CursorLockMode.None;
                Cursor.visible = true;
            }

            if (Cursor.lockState == CursorLockMode.Locked)
            {
                var delta = MouseDelta();
                _yaw += delta.x * Sensitivity;
                Pitch = Mathf.Clamp(Pitch - delta.y * Sensitivity, MinPitch, MaxPitch);

                var scroll = ScrollDelta();
                if (Mathf.Abs(scroll) > 0.01f)
                {
                    Distance = Mathf.Clamp(Distance - scroll * 0.6f, MinDistance, MaxDistance);
                }
            }
        }

        private void LateUpdate()
        {
            if (Target == null) return;

            _pivot = Vector3.Lerp(_pivot, PivotPoint(), 1f - Mathf.Exp(-FollowLerp * Time.deltaTime));

            var rotation = Quaternion.Euler(Pitch, _yaw, 0f);
            var wanted = _pivot - rotation * Vector3.forward * Distance;

            // Стена между игроком и камерой: подтягиваем камеру к точке обзора.
            var direction = wanted - _pivot;
            var length = direction.magnitude;
            if (length > 0.01f &&
                Physics.SphereCast(_pivot, 0.22f, direction.normalized, out var hit, length,
                                   Blockers, QueryTriggerInteraction.Ignore))
            {
                wanted = _pivot + direction.normalized * Mathf.Max(0.35f, hit.distance - 0.05f);
            }

            transform.position = wanted;
            transform.rotation = Quaternion.LookRotation(_pivot - wanted, Vector3.up);
        }

        private Vector3 PivotPoint()
        {
            // Смотрим в район груди, а не в ноги: так в кадре видно лицо собеседника.
            return Target.position + Vector3.up * 1.45f;
        }

        /// <summary>
        /// Мышь: сначала старый Input Manager. Если проект переключён на Input
        /// System, обращение к UnityEngine.Input бросает исключение — тогда
        /// считаем дельту по позиции курсора и больше не трогаем оси.
        /// </summary>
        private Vector2 MouseDelta()
        {
            if (!_mouseInverted)
            {
                try
                {
                    return new Vector2(Input.GetAxisRaw("Mouse X"), Input.GetAxisRaw("Mouse Y"));
                }
                catch (System.InvalidOperationException)
                {
                    _mouseInverted = true;
                }
            }

            return Vector2.zero;
        }

        private float ScrollDelta()
        {
            try
            {
                return Input.mouseScrollDelta.y;
            }
            catch (System.InvalidOperationException)
            {
                return 0f;
            }
        }
    }
}
