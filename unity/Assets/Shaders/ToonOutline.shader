// Контур «инвертированный корпус»: тот же приём, что addOutline() в three.js-версии.
// Меш рисуется ещё раз, отсекая лицевые грани, и раздувается по нормали —
// получается линия постоянной толщины без постпроцесса.
//
// Толщина в метрах, а не в пикселях: на персонаже 1.7 м это 0.004–0.006,
// иначе на дальних планах контур превращается в кашу.
//
// Вешать вторым материалом в MeshRenderer.materials = [Toon, ToonOutline].
Shader "Rebound/ToonOutline"
{
    Properties
    {
        [MainColor] _Color ("Outline Color", Color) = (0.106, 0.086, 0.133, 1)
        _Thickness ("Thickness (m)", Range(0, 0.05)) = 0.005
        _MinScreen ("Min Screen Width", Range(0, 4)) = 0.6
    }

    SubShader
    {
        Tags
        {
            "RenderType" = "Opaque"
            "RenderPipeline" = "UniversalPipeline"
            "Queue" = "Geometry+1"
        }

        Pass
        {
            Name "Outline"
            Cull Front
            ZWrite On
            ZTest LEqual

            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            CBUFFER_START(UnityPerMaterial)
                float4 _Color;
                float _Thickness;
                float _MinScreen;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS : NORMAL;
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
            };

            Varyings vert(Attributes input)
            {
                Varyings output;
                float3 positionWS = TransformObjectToWorld(input.positionOS.xyz);
                float3 normalWS = TransformObjectToWorldNormal(input.normalOS);

                // Толщину держим примерно постоянной на экране: вдали контур не
                // раздувается относительно силуэта.
                float distToCam = distance(positionWS, _WorldSpaceCameraPos);
                float scale = clamp(distToCam * 0.12, _MinScreen, 1.0);
                positionWS += normalWS * (_Thickness * scale);

                output.positionCS = TransformWorldToHClip(positionWS);
                return output;
            }

            half4 frag(Varyings input) : SV_Target
            {
                return _Color;
            }
            ENDHLSL
        }
    }

    FallBack Off
}
