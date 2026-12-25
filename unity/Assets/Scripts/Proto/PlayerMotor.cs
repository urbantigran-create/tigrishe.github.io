using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>
    /// Ходьба от третьего лица на CharacterController.
    ///
    /// Почему не Rigidbody: контроллер даёт предсказуемые шаг, склон и прыжок без
    /// возни с трением, а для прототипа важнее управляемость, чем физика.
    /// Ввод — только старое Input (WASD/стрелки), потому что Input System в
    /// манифесте нет; если проект переключат на новый ввод, Input.GetKey кинет
    /// исключение, и это будет видно сразу, а не «персонаж не ходит».
    /// </summary>
    [RequireComponent(typeof(CharacterController))]
    public sealed class PlayerMotor : MonoBehaviour
    {
        public Mannequin Visual;
        public Transform CameraPivot;

        [Header("Скорости")]
        public float WalkSpeed = 2.2f;
        public float RunSpeed = 5.0f;
        public float JumpHeight = 0.9f;
        public float Gravity = -22f;
        public float Acceleration = 14f;

        /// <summary>Когда идёт диалог, управление замирает, но камера остаётся живой.</summary>
        public bool Locked;

        private CharacterController _cc;
        private Vector3 _velocity;      // горизонтальная скорость, м/с
        private float _vertical;        // вертикальная, м/с
        private float _distance;        // пройдено для фазы шага

        private void Awake()
        {
            _cc = GetComponent<CharacterController>();
        }

        private void Update()
        {
            if (_cc == null) return;

            var input = Vector2.zero;
            var speedTarget = 0f;

            if (!Locked)
            {
                input = ReadMove();
                speedTarget = Input.GetKey(KeyCode.LeftShift) || Input.GetKey(KeyCode.RightShift) ? RunSpeed : WalkSpeed;
            }

            // Направление движения — относительно камеры: «W» это «вперёд по экрану».
            var basis = CameraPivot != null ? CameraPivot : transform;
            var forward = Vector3.ProjectOnPlane(basis.forward, Vector3.up).normalized;
            var right = Vector3.ProjectOnPlane(basis.right, Vector3.up).normalized;
            var wish = forward * input.y + right * input.x;
            if (wish.sqrMagnitude > 1f) wish.Normalize();

            var target = wish * speedTarget;
            _velocity = Vector3.MoveTowards(_velocity, target, Acceleration * Time.deltaTime);

            if (_cc.isGrounded)
            {
                if (_vertical < 0f) _vertical = -2f;
                if (!Locked && Input.GetKeyDown(KeyCode.Space))
                {
                    _vertical = Mathf.Sqrt(JumpHeight * -2f * Gravity);
                }
            }

            _vertical += Gravity * Time.deltaTime;
            var motion = _velocity * Time.deltaTime + Vector3.up * (_vertical * Time.deltaTime);
            _cc.Move(motion);

            // Разворот в сторону движения — плавно, иначе манекен «щёлкает».
            if (_velocity.sqrMagnitude > 0.04f)
            {
                var look = Quaternion.LookRotation(_velocity, Vector3.up);
                transform.rotation = Quaternion.Slerp(transform.rotation, look, Time.deltaTime * 12f);
            }

            var speed01 = Mathf.Clamp01(_velocity.magnitude / RunSpeed);
            _distance += _velocity.magnitude * Time.deltaTime;
            if (Visual != null) Visual.Animate(speed01, _distance);
        }

        private static Vector2 ReadMove()
        {
            var x = 0f;
            var y = 0f;
            if (Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow)) x -= 1f;
            if (Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow)) x += 1f;
            if (Input.GetKey(KeyCode.S) || Input.GetKey(KeyCode.DownArrow)) y -= 1f;
            if (Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow)) y += 1f;
            return new Vector2(x, y);
        }
    }
}
