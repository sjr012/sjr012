import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import background from "../assets/background.jpeg";
import useTheme from "../hooks/useTheme";
import { glassStyle, GLASS_TOKENS, GLASS_STYLES } from "../styles/theme";

// SVG Icons
const Icons = {
    Home: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
    ),
    Tools: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
    ),
    Users: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
    ),
    UserCog: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <circle cx="18.5" cy="18.5" r="4"></circle>
            <path d="M21.5 18.5a4 4 0 0 1-4 4"></path>
        </svg>
    ),
    Lock: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
    ),
    Sun: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
    ),
    Moon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
    ),
    Logout: ({ color = "currentColor" }) => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
    ),
    Chevron: (direction) => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {direction === "left" && <polyline points="15 18 9 12 15 6"></polyline>}
            {direction === "right" && <polyline points="9 18 15 12 9 6"></polyline>}
        </svg>
    ),
};

function Layout({ children }) {
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const [menuAberto, setMenuAberto] = useState(false);
    const [menuRecolhido, setMenuRecolhido] = useState(false);

    const usuario = useMemo(() => {
        try {
            return JSON.parse(localStorage.getItem("usuario"));
        } catch {
            localStorage.removeItem("usuario");
            return null;
        }
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        navigate("/");
    };

    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" && window.innerWidth <= 768
    );

    useEffect(() => {
        document.body.classList.toggle("dark", theme.dark);
    }, [theme.dark]);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobile(mobile);
            if (mobile) setMenuAberto(false);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [location]);

    const glass = GLASS_STYLES;

    const sidebarStyle = glassStyle(glass.sidebar, {
        width: menuRecolhido ? "72px" : "260px",
        height: "calc(100vh - 32px)",
        position: "fixed",
        top: "16px",
        left: "16px",
        display: isMobile ? (menuAberto ? "flex" : "none") : "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "20px 0",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-radius 0.3s ease",
        zIndex: 100,
        overflow: "hidden",
        boxSizing: "border-box",
        borderRadius: "16px",
        background: theme.dark
            ? "rgba(8, 27, 143, 0.75)"
            : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: theme.dark
            ? "1px solid rgba(94, 219, 255, 0.15)"
            : "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow: theme.dark
            ? "0 8px 32px rgba(8, 27, 143, 0.4), inset 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 8px 32px rgba(8, 27, 143, 0.15), inset 0 0 0 1px rgba(255,255,255,0.1)",
        ...(isMobile && menuAberto && {
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999,
            borderRadius: 0,
        }),
    });

    const mainStyle = {
        marginLeft: isMobile ? 0 : (menuRecolhido ? "88px" : "276px"),
        padding: isMobile ? "70px 16px 16px" : "16px 24px 16px",
        width: "calc(100% - " + (isMobile ? 0 : (menuRecolhido ? "88px" : "276px")) + ")",
        transition: "margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        background: "transparent",
        minHeight: "auto",
        boxSizing: "border-box",
        borderRadius: "16px",
    };

    const headerStyle = glassStyle(glass.card(theme.dark), {
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px",
        padding: "16px 24px",
    });

    const navLinks = [
        { path: "/dashboard", icon: Icons.Home, label: "Dashboard", roles: [] },
        { path: "/ordens", icon: Icons.Tools, label: "Ordens", roles: [] },
        { path: "/clientes", icon: Icons.Users, label: "Clientes", roles: ["ADMIN"] },
        { path: "/funcionarios", icon: Icons.UserCog, label: "Funcionários", roles: ["ADMIN"] },
        { path: "/usuarios", icon: Icons.Lock, label: "Usuários", roles: ["ADMIN"] },
    ];

    const filteredLinks = navLinks.filter(link =>
        link.roles.length === 0 || (usuario && link.roles.includes(usuario.tipo))
    );

    const toggleTema = () => {
        const novoTema = !theme.dark;
        localStorage.setItem("tema", novoTema ? "dark" : "light");
        window.dispatchEvent(new Event("temaAlterado"));
    };

    return (
        <>
            <div style={{
                position: "fixed",
                inset: 0,
                zIndex: -1,
                backgroundImage: `url(${background})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundAttachment: "fixed",
            }} />

            {isMobile && menuAberto && (
                <div
                    onClick={() => setMenuAberto(false)}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 998,
                    }}
                />
            )}

            <button
                onClick={() => setMenuAberto(!menuAberto)}
                style={{
                    display: isMobile ? "flex" : "none",
                    position: "fixed",
                    top: "16px",
                    left: "16px",
                    zIndex: 1001,
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    background: glass.card.background,
                    backdropFilter: glass.card.backdropFilter,
                    WebkitBackdropFilter: glass.card.WebkitBackdropFilter,
                    borderColor: glass.card.border,
                    boxShadow: glass.card.boxShadow,
                    transition: GLASS_TOKENS.transition.normal,
                }}
                aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            >
                {menuAberto ? "Fechar" : "Menu"}
            </button>

            <aside style={sidebarStyle}>
                <div style={{ padding: "0 20px 24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <button
                        onClick={() => setMenuRecolhido(!menuRecolhido)}
                        style={{
                            alignSelf: menuRecolhido ? "center" : "flex-end",
                            padding: "10px",
                            borderRadius: "10px",
                            border: "none",
                            cursor: "pointer",
                            background: theme.colors.borderSubtle,
                            color: theme.dark ? "#FFFFFF" : theme.colors.primary,
                            transition: GLASS_TOKENS.transition.fast,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        aria-label={menuRecolhido ? "Expandir menu" : "Recolher menu"}
                    >
                        {Icons.Chevron(menuRecolhido ? "right" : "left")}
                    </button>

                    <div style={{
                        textAlign: "center",
                        padding: "8px 0 16px",
                        borderBottom: `1px solid ${theme.colors.borderSubtle}`,
                        marginBottom: "16px",
                        opacity: menuRecolhido ? 0 : 1,
                        width: menuRecolhido ? 0 : "auto",
                        overflow: "hidden",
                        transition: "opacity 0.2s ease, width 0.3s ease",
                        whiteSpace: "nowrap",
                    }}>
                        <div style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "40px",
                            height: "40px",
                            borderRadius: "10px",
                            background: `linear-gradient(135deg, ${theme.colors.neon}, ${theme.colors.medium})`,
                            boxShadow: `${GLASS_TOKENS.shadow.glowAccent}, ${GLASS_TOKENS.shadow.sm}`,
                            marginBottom: "10px",
                        }}>
                            <span style={{ fontSize: "18px", fontWeight: 700, color: "#FFFFFF" }}>S</span>
                        </div>
                        {!menuRecolhido && (
                            <h2 style={{
                                margin: 0,
                                fontSize: "16px",
                                fontWeight: 700,
                                color: theme.colors.text,
                                letterSpacing: "-0.02em",
                            }}>SYSTEC</h2>
                        )}
                    </div>

                    <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        {filteredLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                style={({ isActive: active }) => {
                                    const isDark = theme.dark;
                                    const textColor = isDark ? "#FFFFFF" : theme.colors.primary;
                                    const activeColor = isDark ? theme.colors.neon : theme.colors.primary;
                                    const base = {
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: menuRecolhido ? "center" : "flex-start",
                                        gap: "10px",
                                        padding: "10px",
                                        borderRadius: "10px",
                                        border: "none",
                                        cursor: "pointer",
                                        background: active ? theme.colors.bgHover : theme.colors.borderSubtle,
                                        color: active ? activeColor : textColor,
                                        textDecoration: "none",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        transition: GLASS_TOKENS.transition.fast,
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        width: "100%",
                                        boxSizing: "border-box",
                                    };

                                    return {
                                        ...base,
                                        ":hover": {
                                            background: theme.colors.bgHover,
                                            color: active ? activeColor : textColor,
                                        },
                                    };
                                }}
                            >
                                <span style={{
                                    fontSize: "18px",
                                    fontWeight: 500,
                                    flexShrink: 0,
                                    width: menuRecolhido ? "40px" : "auto",
                                    minWidth: menuRecolhido ? "40px" : "60px",
                                    textAlign: "center",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}>{link.icon()}</span>
                                {!menuRecolhido && <span style={{ flex: 1 }}>{link.label}</span>}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div style={{
                    padding: "16px 20px 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                }}>
                    <button
                        onClick={toggleTema}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            padding: "10px",
                            borderRadius: "10px",
                            border: "none",
                            cursor: "pointer",
                            background: theme.colors.borderSubtle,
                            color: theme.dark ? "#FFFFFF" : theme.colors.primary,
                            transition: GLASS_TOKENS.transition.fast,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            width: "100%",
                            justifyContent: menuRecolhido ? "center" : "flex-start",
                            fontWeight: 500,
                            fontSize: "14px",
                        }}
                    >
                        <span style={{
                            fontSize: "18px",
                            marginRight: menuRecolhido ? 0 : "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>{theme.dark ? Icons.Sun() : Icons.Moon()}</span>
                        {!menuRecolhido && (
                            <span>{theme.dark ? "Tema Claro" : "Tema Escuro"}</span>
                        )}
                    </button>

                    <button
                        onClick={logout}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            padding: "10px",
                            borderRadius: "10px",
                            border: "none",
                            cursor: "pointer",
                            background: theme.colors.borderSubtle,
                            color: theme.dark ? "#FFFFFF" : theme.colors.primary,
                            transition: GLASS_TOKENS.transition.fast,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            width: "100%",
                            justifyContent: menuRecolhido ? "center" : "flex-start",
                            fontWeight: 500,
                            fontSize: "14px",
                        }}
                    >
                        <span style={{
                            fontSize: "18px",
                            marginRight: menuRecolhido ? 0 : "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>{Icons.Logout({ color: theme.dark ? "#EF4444" : "#DC2626" })}</span>
                        {!menuRecolhido && <span style={{ color: theme.dark ? "#EF4444" : "#DC2626" }}>Sair</span>}
                    </button>
                </div>
            </aside>

            <main style={mainStyle}>
                <header style={headerStyle}>
                    <div>
                        <h1 style={{
                            margin: 0,
                            fontSize: "28px",
                            fontWeight: 700,
                            color: theme.colors.text,
                            letterSpacing: "-0.02em",
                        }}>
                            {location.pathname === "/" ? "SYSTEC" :
                                location.pathname === "/dashboard" ? "Dashboard" :
                                    location.pathname.startsWith("/ordens") ? "Ordens de Serviço" :
                                        location.pathname.startsWith("/clientes") ? "Clientes" :
                                            location.pathname.startsWith("/funcionarios") ? "Funcionários" :
                                                location.pathname.startsWith("/usuarios") ? "Usuários" : "SYSTEC"}
                        </h1>
                        {usuario && (
                            <p style={{
                                margin: "4px 0 0",
                                fontSize: "13px",
                                color: theme.colors.textSubtle,
                                fontWeight: 500,
                            }}>
                                {usuario.nome} • {usuario.tipo === "ADMIN" ? "Administrador" : "Funcionário"}
                            </p>
                        )}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <button
                            onClick={toggleTema}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                padding: "10px 14px",
                                borderRadius: "10px",
                                border: "none",
                                cursor: "pointer",
                                background: theme.colors.borderSubtle,
                                color: theme.dark ? "#FFFFFF" : theme.colors.primary,
                                transition: GLASS_TOKENS.transition.fast,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                fontWeight: 500,
                                fontSize: "14px",
                            }}
                            aria-label={theme.dark ? "Alternar para modo claro" : "Alternar para modo escuro"}
                        >
                            <span style={{
                                fontSize: "18px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}>{theme.dark ? Icons.Sun() : Icons.Moon()}</span>
                            <span>{theme.dark ? "Claro" : "Escuro"}</span>
                        </button>

                        <div style={{
                            width: "1px",
                            height: "24px",
                            background: theme.colors.borderSubtle,
                        }} />

                        <button
                            onClick={logout}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                padding: "10px 14px",
                                borderRadius: "10px",
                                border: "none",
                                cursor: "pointer",
                                background: theme.colors.borderSubtle,
                                color: theme.dark ? "#EF4444" : "#DC2626",
                                transition: GLASS_TOKENS.transition.fast,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                fontWeight: 500,
                                fontSize: "14px",
                            }}
                        >
                            <span style={{
                                fontSize: "18px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}>{Icons.Logout({ color: theme.dark ? "#EF4444" : "#DC2626" })}</span>
                            <span>Sair</span>
                        </button>
                    </div>
                </header>

                {children}
            </main>
        </>
    );
}

export default Layout;