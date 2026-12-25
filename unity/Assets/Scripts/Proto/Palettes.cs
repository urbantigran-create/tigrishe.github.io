using UnityEngine;

namespace Rebound.Proto
{
    /// <summary>Палитры прототипа. Источник — docs/CANON.md, а не cast.ts.</summary>
    public static class Palettes
    {
        public static Color Hex(string hex)
        {
            ColorUtility.TryParseHtmlString(hex, out var c);
            return c;
        }

        /// <summary>
        /// Кай: тёплый блонд, камера на ремне, серо-голубой глаз.
        /// </summary>
        public static readonly CharacterLook Kai = new CharacterLook
        {
            Skin = Hex("#f0d3ba"),
            Hair = Hex("#d9c9a8"),
            HairShade = Hex("#9d8462"),
            Eye = Hex("#3f5266"),
            Top = Hex("#8e9ab8"),
            Bottom = Hex("#20222a"),
            Shoes = Hex("#f4f5f7"),
            Style = HairStyle.Shaggy,
            Height = 1.70f,
        };

        /// <summary>
        /// Мими: розовый боб, крупный бант, малиновый глаз, белая блуза и розовая
        /// юбка. В каноне рост 1.57 — это видно рядом с Каем.
        /// </summary>
        public static readonly CharacterLook Mimi = new CharacterLook
        {
            Skin = Hex("#f6d4b4"),
            Hair = Hex("#f7c3d6"),
            HairShade = Hex("#e08fb0"),
            Eye = Hex("#8d2b50"),
            Top = Hex("#fdfbf5"),
            Bottom = Hex("#e2628f"),
            Shoes = Hex("#c08a58"),
            Style = HairStyle.Bob,
            Height = 1.57f,
            Accent = Hex("#e6427f"),
        };

        /// <summary>
        /// Ноа: белые/серебристые длинные волосы, красный гибискус, жёлтая
        /// футболка, бирюзовый низ. ВАЖНО: тёмная кожа + повязка + веснушки —
        /// это Чипс, а не Ноа (docs/CANON.md, «Чипс Джексон»).
        /// </summary>
        public static readonly CharacterLook Noah = new CharacterLook
        {
            Skin = Hex("#f0ded4"),
            Hair = Hex("#eef0f5"),
            HairShade = Hex("#ccd0df"),
            Eye = Hex("#453d8a"),
            Top = Hex("#f2d86a"),
            Bottom = Hex("#2f9f96"),
            Shoes = Hex("#f4f5f7"),
            Style = HairStyle.Long,
            Height = 1.86f,
            Accent = Hex("#d8363f"),
        };
    }

    public enum HairStyle
    {
        Shaggy,
        Bob,
        Long,
    }

    public sealed class CharacterLook
    {
        public Color Skin;
        public Color Hair;
        public Color HairShade;
        public Color Eye;
        public Color Top;
        public Color Bottom;
        public Color Shoes;
        public Color Accent;
        public HairStyle Style;
        public float Height = 1.7f;
    }
}
