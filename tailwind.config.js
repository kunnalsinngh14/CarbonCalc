export default {
    darkMode: "class",
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            "colors": {
                /* ── Earth-tone Nature Palette ── */
                "primary": "#2D6A4F",
                "on-primary": "#FFFFFF",
                "primary-container": "#B7E4C7",
                "on-primary-container": "#1B4332",
                "primary-hover": "#1B4332",
                
                "secondary": "#52796F",
                "on-secondary": "#FFFFFF",
                "secondary-container": "#95D5B2",
                "on-secondary-container": "#344E41",

                "tertiary": "#8B5E3C",
                "on-tertiary": "#FFFFFF",
                "tertiary-container": "#D4A574",
                "on-tertiary-container": "#3E2723",

                "surface": "#FEFEF5",
                "on-surface": "#1A2E1A",
                "surface-variant": "#E8EDE4",
                "on-surface-variant": "#4A5568",
                "surface-container-lowest": "#FFFFFF",
                "surface-container-low": "#F5F7F2",
                "surface-container": "#EFF2EB",
                "surface-container-high": "#E5E9DF",
                "surface-container-highest": "#D6DDD0",
                "surface-dim": "#CCD5C4",
                "surface-bright": "#FEFEF5",
                "surface-tint": "#1B4332",

                "background": "#FEFEF5",
                "on-background": "#1A2E1A",

                "outline": "#7C8B75",
                "outline-variant": "#C2CDBA",

                "error": "#BA1A1A",
                "on-error": "#FFFFFF",
                "error-container": "#FFDAD6",
                "on-error-container": "#93000A",

                "inverse-surface": "#2C3228",
                "inverse-on-surface": "#EDF3E4",
                "inverse-primary": "#78DC77",

                /* ── Accent Colors ── */
                "sky": "#87CEEB",
                "earth": "#A0826D",
                "leaf": "#52B788",
                "amber": "#D4A574",
                "forest": "#2D6A4F",
                "moss": "#40916C",
            },
            "borderRadius": {
                "DEFAULT": "0.5rem",
                "sm": "0.25rem",
                "md": "0.75rem",
                "lg": "1rem",
                "xl": "1.5rem",
                "2xl": "2rem",
                "full": "9999px"
            },
            "spacing": {
                "margin-mobile": "16px",
                "xxl": "80px",
                "sm": "8px",
                "md": "16px",
                "base": "8px",
                "xs": "4px",
                "gutter": "24px",
                "xl": "48px",
                "container-max": "1200px",
                "lg": "24px",
                "margin-desktop": "40px"
            },
            "fontFamily": {
                "display": ["Bitter", "Georgia", "serif"],
                "heading": ["Bitter", "Georgia", "serif"],
                "body": ["Manrope", "system-ui", "sans-serif"],
                "label": ["Manrope", "system-ui", "sans-serif"],
                /* Keep old tokens for backward compat */
                "display-lg": ["Bitter"],
                "display-lg-mobile": ["Bitter"],
                "headline-lg": ["Bitter"],
                "headline-md": ["Bitter"],
                "headline-sm": ["Bitter"],
                "body-lg": ["Manrope"],
                "body-md": ["Manrope"],
                "body-sm": ["Manrope"],
                "label-lg": ["Manrope"],
                "label-md": ["Manrope"],
                "label-sm": ["Manrope"],
            },
            "fontSize": {
                "display-lg": ["56px", { "lineHeight": "64px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "display-lg-mobile": ["38px", { "lineHeight": "46px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "headline-lg": ["36px", { "lineHeight": "44px", "fontWeight": "700" }],
                "headline-md": ["28px", { "lineHeight": "36px", "fontWeight": "600" }],
                "headline-sm": ["22px", { "lineHeight": "30px", "fontWeight": "600" }],
                "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                "body-md": ["16px", { "lineHeight": "26px", "fontWeight": "400" }],
                "body-sm": ["14px", { "lineHeight": "22px", "fontWeight": "400" }],
                "label-lg": ["14px", { "lineHeight": "20px", "letterSpacing": "0.01em", "fontWeight": "600" }],
                "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.02em", "fontWeight": "600" }],
                "label-sm": ["11px", { "lineHeight": "16px", "letterSpacing": "0.04em", "fontWeight": "600" }],
            },
            "boxShadow": {
                "nature-sm": "0 2px 8px rgba(45, 106, 79, 0.06)",
                "nature-md": "0 4px 20px rgba(45, 106, 79, 0.08)",
                "nature-lg": "0 8px 40px rgba(45, 106, 79, 0.12)",
                "nature-xl": "0 16px 64px rgba(45, 106, 79, 0.16)",
            },
            "backgroundImage": {
                "nature-gradient": "linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)",
                "earth-gradient": "linear-gradient(135deg, #8B5E3C 0%, #D4A574 100%)",
                "sky-gradient": "linear-gradient(180deg, #87CEEB 0%, #E0F0FF 100%)",
                "hero-overlay": "linear-gradient(180deg, rgba(27, 67, 50, 0.7) 0%, rgba(45, 106, 79, 0.4) 50%, rgba(254, 254, 245, 1) 100%)",
            },
            "animation": {
                "fade-in": "fadeIn 0.6s ease-out forwards",
                "fade-up": "fadeUp 0.6s ease-out forwards",
                "slide-in": "slideIn 0.4s ease-out forwards",
                "pulse-soft": "pulseSoft 3s ease-in-out infinite",
                "count-up": "countUp 1.5s ease-out forwards",
            },
            "keyframes": {
                "fadeIn": {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                "fadeUp": {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "slideIn": {
                    "0%": { opacity: "0", transform: "translateX(-20px)" },
                    "100%": { opacity: "1", transform: "translateX(0)" },
                },
                "pulseSoft": {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.7" },
                },
            },
        }
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries'),
    ],
}
