using UnityEngine;

namespace Rebound
{
    /// <summary>Крутит заглушку в сцене — чтобы в собранном WebGL было видно, что цикл живой.</summary>
    public sealed class Turn : MonoBehaviour
    {
        [SerializeField] private Vector3 degreesPerSecond = new Vector3(0f, 45f, 0f);

        private void Update()
        {
            transform.Rotate(degreesPerSecond * Time.deltaTime, Space.Self);
        }
    }
}
