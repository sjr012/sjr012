export function isDarkMode() {
    return localStorage.getItem("tema") === "dark";
}

export function getTheme() {
    const dark = isDarkMode();

    const colors = {
        primary: dark ? "#F0F4FF" : "#081B8F",
        text: dark ? "#F0F4FF" : "#081B8F",
        textMuted: dark ? "rgba(240,244,255,0.6)" : "rgba(8,27,143,0.6)",
        textSubtle: dark ? "rgba(240,244,255,0.4)" : "rgba(8,27,143,0.4)",
        borderSubtle: dark ? "rgba(94,219,255,0.15)" : "rgba(255,255,255,0.15)",
        border: dark ? "rgba(94,219,255,0.2)" : "rgba(255,255,255,0.18)",
        bg: dark ? "rgba(8,27,143,0.6)" : "rgba(255,255,255,0.7)",
        bgHover: dark ? "rgba(8,27,143,0.4)" : "rgba(255,255,255,0.5)",
        neon: "#27C2FF",
        medium: "#1F5DCC",
        accent: "#5EDBFF",
        primaryDark: "#081B8F",
        corporate: "#1636A3",
    };

    const layout = {
        bg: `linear-gradient(135deg, ${dark ? "#05105E" : "#F0F4FF"} 0%, ${dark ? "#081B8F" : "#E9EEF7"} 50%, ${dark ? "#0A1F9E" : "#DDE7FA"} 100%)`,
    };

    const typography = {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    };

    return {
        dark,
        colors,
        layout,
        typography,

        pageTitle: {
            color: colors.text
        },

        pageSubtitle: {
            color: colors.textMuted
        },

        panel: {
            background: dark ? "#1f2937" : "#fff",
            color: dark ? "#f9fafb" : "#111827",
            padding: "25px",
            borderRadius: "12px",
            marginBottom: "25px",
            boxShadow: dark
                ? "0 4px 12px rgba(0,0,0,0.35)"
                : "0 4px 12px rgba(0,0,0,0.08)"
        },

        card: {
            background: dark ? "#1f2937" : "#fff",
            color: dark ? "#f9fafb" : "#111827",
            padding: "22px",
            borderRadius: "12px",
            boxShadow: dark
                ? "0 4px 12px rgba(0,0,0,0.35)"
                : "0 4px 12px rgba(0,0,0,0.08)"
        },

        input: {
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "8px",
            border: dark ? "1px solid #4b5563" : "1px solid #ccc",
            background: dark ? "#111827" : "#fff",
            color: dark ? "#f9fafb" : "#111827",
            boxSizing: "border-box",
            outline: "none",
            appearance: "none",
            WebkitAppearance: "none",
            MozAppearance: "none"
        },

        button: {
            background: "#1e88e5",
            color: "#fff",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            width: "100%"
        },

        smallButton: {
            background: "#0f2a5f",
            color: "#fff",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer"
        },

        table: {
            width: "100%",
            borderCollapse: "collapse"
        },

        th: {
            textAlign: "left",
            padding: "12px",
            background: dark ? "#374151" : "#f1f4f8",
            color: dark ? "#fff" : "#111827",
            borderBottom: dark ? "1px solid #555" : "1px solid #ddd"
        },

        statusAberta: {
            background: "#fff3cd",
            color: "#856404",
            padding: "5px 10px",
            borderRadius: "20px",
            fontSize: "12px"
        },

        statusFechada: {
            background: "#d4edda",
            color: "#155724",
            padding: "5px 10px",
            borderRadius: "20px",
            fontSize: "12px"
        },

        td: {
            padding: "12px",
            color: dark ? "#f9fafb" : "#111827",
            borderBottom: dark ? "1px solid #444" : "1px solid #eee"
        }
    };
}

// ===== GLASSMORPHISM TOKENS =====
export const SYSTEC_COLORS = {
    primary: "#081B8F",
    corporate: "#1636A3",
    medium: "#1F5DCC",
    neon: "#27C2FF",
    accent: "#5EDBFF",
    white: "#FFFFFF",
    techGray: "#E9EEF7",
};

export const GLASS_TOKENS = {
    bg: {
        light: "rgba(255, 255, 255, 0.7)",
        dark: "rgba(8, 27, 143, 0.6)",
        lighter: "rgba(255, 255, 255, 0.5)",
        darker: "rgba(8, 27, 143, 0.4)",
        overlay: "rgba(255, 255, 255, 0.85)",
        overlayDark: "rgba(8, 27, 143, 0.85)",
    },
    border: {
        light: "1px solid rgba(255, 255, 255, 0.3)",
        dark: "1px solid rgba(94, 219, 255, 0.2)",
        subtle: "1px solid rgba(255, 255, 255, 0.15)",
        subtleDark: "1px solid rgba(94, 219, 255, 0.1)",
    },
    blur: {
        sm: "blur(8px)",
        md: "blur(16px)",
        lg: "blur(24px)",
        xl: "blur(40px)",
    },
    shadow: {
        innerLight: "inset 0 1px 0 rgba(255,255,255,0.4)",
        innerDark: "inset 0 1px 0 rgba(94,219,255,0.15)",
        xs: "0 1px 2px rgba(8,27,143,0.08)",
        sm: "0 4px 12px rgba(8,27,143,0.12)",
        md: "0 8px 24px rgba(8,27,143,0.15)",
        lg: "0 16px 48px rgba(8,27,143,0.18)",
        xl: "0 24px 64px rgba(8,27,143,0.22)",
        glowPrimary: "0 0 24px rgba(39, 194, 255, 0.3)",
        glowNeon: "0 0 32px rgba(39, 194, 255, 0.2)",
        glowAccent: "0 0 16px rgba(94, 219, 255, 0.25)",
    },
    radius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
    },
    transition: {
        fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
        normal: "250ms cubic-bezier(0.4, 0, 0.2, 1)",
        slow: "350ms cubic-bezier(0.4, 0, 0.2, 1)",
    },
};

export const GLASS_STYLES = {
    sidebar: (dark) => ({
        background: dark
            ? "rgba(8, 27, 143, 0.75)"
            : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: dark
            ? "1px solid rgba(94, 219, 255, 0.15)"
            : "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow: dark
            ? "0 8px 32px rgba(8, 27, 143, 0.4), inset 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 8px 32px rgba(8, 27, 143, 0.15), inset 0 0 0 1px rgba(255,255,255,0.1)",
        boxSizing: "border-box",
    }),
    header: (dark) => ({
        background: dark
            ? "rgba(8, 27, 143, 0.75)"
            : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: dark
            ? "1px solid rgba(94, 219, 255, 0.15)"
            : "1px solid rgba(255, 255, 255, 0.18)",
        borderRadius: "16px",
        padding: "16px 24px",
        marginBottom: "24px",
        boxShadow: dark
            ? "0 8px 32px rgba(8, 27, 143, 0.4), inset 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 8px 32px rgba(8, 27, 143, 0.15), inset 0 0 0 1px rgba(255,255,255,0.1)",
    }),
    card: (dark) => ({
        padding: "24px",
        borderRadius: "16px",
        background: dark
            ? "rgba(8, 27, 143, 0.75)"
            : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: dark
            ? "1px solid rgba(94, 219, 255, 0.15)"
            : "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow: dark
            ? "0 8px 32px rgba(8, 27, 143, 0.4), inset 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 8px 32px rgba(8, 27, 143, 0.15), inset 0 0 0 1px rgba(255,255,255,0.1)",
        color: dark ? "#F0F4FF" : "#081B8F",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
    }),
    panel: (dark) => ({
        background: dark
            ? "rgba(255, 255, 255, 0.06)"
            : "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: dark
            ? "1px solid rgba(255, 255, 255, 0.1)"
            : "1px solid rgba(255, 255, 255, 0.15)",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: dark
            ? "0 4px 24px rgba(8, 27, 143, 0.3)"
            : "0 4px 24px rgba(8, 27, 143, 0.12)",
        color: dark ? "#F0F4FF" : "#081B8F",
    }),
    button: {
        primary: (dark) => ({
            background: `linear-gradient(135deg, ${SYSTEC_COLORS.neon} 0%, ${SYSTEC_COLORS.medium} 100%)`,
            color: SYSTEC_COLORS.white,
            border: "none",
            borderRadius: "8px",
            padding: "12px 24px",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: `0 0 16px rgba(94, 219, 255, 0.3), 0 2px 4px rgba(8, 27, 143, 0.1)`,
            transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
        }),
        secondary: (dark) => ({
            background: dark ? "rgba(94, 219, 255, 0.15)" : "rgba(8, 27, 143, 0.08)",
            color: dark ? SYSTEC_COLORS.accent : SYSTEC_COLORS.primary,
            border: dark ? "1px solid rgba(94, 219, 255, 0.2)" : "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: "8px",
            padding: "12px 24px",
            fontWeight: 500,
            cursor: "pointer",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
        }),
        ghost: (dark) => ({
            background: "transparent",
            color: dark ? SYSTEC_COLORS.accent : SYSTEC_COLORS.primary,
            border: "none",
            borderRadius: "8px",
            padding: "10px 16px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
        }),
        danger: (dark) => ({
            background: `linear-gradient(135deg, #EF4444 0%, #DC2626 100%)`,
            color: "#FFFFFF",
            border: "none",
            borderRadius: "8px",
            padding: "10px 20px",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 4px 16px rgba(239, 68, 68, 0.3)",
            transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
        }),
    },
    input: (dark) => ({
        background: dark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.6)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        border: dark ? "1px solid rgba(94,219,255,0.1)" : "1px solid rgba(255,255,255,0.15)",
        borderRadius: "8px",
        padding: "12px 16px",
        color: dark ? "#F0F4FF" : "#081B8F",
        fontSize: "15px",
        fontFamily: "inherit",
        outline: "none",
        transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
        width: "100%",
        boxSizing: "border-box",
    }),
    toast: {
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        borderRadius: "12px",
        padding: "12px 16px",
        boxShadow: "0 8px 32px rgba(8, 27, 143, 0.15)",
        color: "#081B8F",
    },
    table: {
        header: (dark) => ({
            padding: "14px 16px",
            textAlign: "left",
            background: dark ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.08)",
            color: dark ? "#F0F4FF" : "#081B8F",
            fontWeight: 600,
            fontSize: "13px",
            borderBottom: dark ? "1px solid rgba(94, 219, 255, 0.15)" : "1px solid rgba(255, 255, 255, 0.1)",
        }),
        row: (dark) => ({
            padding: "14px 16px",
            borderBottom: dark ? "1px solid rgba(94, 219, 255, 0.08)" : "1px solid rgba(255, 255, 255, 0.05)",
            color: dark ? "#F0F4FF" : "#081B8F",
            transition: "background 0.15s ease",
        }),
    },
};

export function glassStyle(base, overrides = {}) {
    return { ...base, ...overrides };
}

const themeExports = { getTheme, isDarkMode, SYSTEC_COLORS, GLASS_TOKENS, GLASS_STYLES, glassStyle };
export default themeExports;