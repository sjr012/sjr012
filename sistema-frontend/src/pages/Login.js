import background from "../assets/background.jpeg";
import { toast } from "react-toastify";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../services/api";

function Login() {
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");
    const [carregando, setCarregando] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [focusLogin, setFocusLogin] = useState(false);
    const [focusSenha, setFocusSenha] = useState(false);

    const navigate = useNavigate();
    const loginInputRef = useRef(null);

    useEffect(() => {
        loginInputRef.current?.focus();
    }, []);

    const handleLogin = async (e) => {
        if (e) e.preventDefault();
        if (carregando) return;

        setCarregando(true);

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ login, senha }),
            });

            if (!response.ok) {
                toast.error("Login inválido!");
                return;
            }

            const data = await response.json();
            localStorage.setItem("token", data.token);
            localStorage.setItem("usuario", JSON.stringify(data.usuario));
            toast.success("Login realizado com sucesso!");
            navigate("/dashboard");
        } catch (error) {
            toast.error("Erro ao conectar com o servidor.");
        } finally {
            setCarregando(false);
        }
    };

    // Background ORIGINAL: altura 100vh + gradiente escuro 0.45 + imagem cover centralizada
    const pageStyle = {
        height: "100vh",
        backgroundImage: `
      linear-gradient(
        rgba(0, 0, 0, 0.45),
        rgba(0, 0, 0, 0.45)
      ),
      url(${background})
    `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
    };

    // Card Glassmorphism
    const cardStyle = {
        width: "100%",
        maxWidth: "400px",
        padding: "40px 36px",
        borderRadius: "20px",
        background: "rgba(255, 255, 255, 0.12)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow: `
      0 8px 32px rgba(8, 27, 143, 0.35),
      0 0 0 1px rgba(255, 255, 255, 0.08) inset,
      0 1px 0 rgba(255, 255, 255, 0.25) inset
    `,
        textAlign: "center",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
    };

    const cardGlowStyle = {
        position: "absolute",
        inset: "-50%",
        background: "radial-gradient(ellipse at 30% 20%, rgba(39, 194, 255, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(94, 219, 255, 0.1) 0%, transparent 50%)",
        pointerEvents: "none",
        animation: "shimmer 8s ease-in-out infinite",
    };

    const logoStyle = {
        width: "64px",
        height: "64px",
        borderRadius: "16px",
        background: "linear-gradient(135deg, #27C2FF 0%, #1F5DCC 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 20px",
        boxShadow: `
      0 0 24px rgba(39, 194, 255, 0.4),
      0 8px 24px rgba(8, 27, 143, 0.3)
    `,
        position: "relative",
        zIndex: 1,
    };

    const titleStyle = {
        margin: "0 0 6px",
        fontSize: "26px",
        fontWeight: 700,
        letterSpacing: "-0.02em",
        color: "#FFFFFF",
        position: "relative",
        zIndex: 1,
    };

    const subtitleStyle = {
        margin: "0 0 28px",
        fontSize: "14px",
        color: "rgba(255, 255, 255, 0.7)",
        fontWeight: 400,
        position: "relative",
        zIndex: 1,
    };

    const inputWrapperStyle = {
        position: "relative",
        marginBottom: "16px",
    };

    const labelStyle = {
        display: "block",
        textAlign: "left",
        marginBottom: "8px",
        fontSize: "12px",
        fontWeight: 500,
        color: "rgba(255, 255, 255, 0.6)",
        position: "relative",
        zIndex: 1,
    };

    const inputStyle = (isFocused) => ({
        width: "100%",
        padding: mostrarSenha ? "14px 48px 14px 16px" : "14px 16px",
        borderRadius: "10px",
        border: isFocused ? "2px solid #27C2FF" : "1px solid rgba(255, 255, 255, 0.18)",
        background: isFocused ? "rgba(255, 255, 255, 0.18)" : "rgba(255, 255, 255, 0.08)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        color: "#FFFFFF",
        fontSize: "15px",
        fontFamily: "inherit",
        outline: "none",
        boxSizing: "border-box",
        transition: "all 0.2s ease",
        boxShadow: isFocused ? "0 0 0 4px rgba(39, 194, 255, 0.15), 0 4px 16px rgba(8, 27, 143, 0.2)" : "none",
        position: "relative",
        zIndex: 1,
    });

    const toggleButtonStyle = {
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "6px 10px",
        color: "rgba(255, 255, 255, 0.55)",
        fontSize: "12px",
        fontWeight: 500,
        fontFamily: "inherit",
        textTransform: "none",
        letterSpacing: "0.2px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "color 0.2s ease, background 0.2s ease",
        borderRadius: "6px",
        zIndex: 2,
        ":hover": {
            color: "#FFFFFF",
            background: "rgba(255, 255, 255, 0.08)",
        },
    };

    const buttonStyle = {
        width: "100%",
        padding: "14px",
        borderRadius: "10px",
        border: "none",
        fontSize: "15px",
        fontWeight: 600,
        fontFamily: "inherit",
        color: "#FFFFFF",
        cursor: carregando ? "not-allowed" : "pointer",
        opacity: carregando ? 0.7 : 1,
        background: "linear-gradient(135deg, #27C2FF 0%, #1F5DCC 100%)",
        boxShadow: carregando ? "0 4px 16px rgba(8, 27, 143, 0.3)" : "0 0 24px rgba(39, 194, 255, 0.4), 0 8px 24px rgba(8, 27, 143, 0.3)",
        transition: "all 0.2s ease",
        position: "relative",
        zIndex: 1,
    };

    const footerStyle = {
        marginTop: "24px",
        fontSize: "12px",
        color: "rgba(255, 255, 255, 0.45)",
        position: "relative",
        zIndex: 1,
    };

    // Animação sutil de brilho
    const styleJsx = (
        <style jsx global>{`
        @keyframes shimmer {
          0%, 100% { opacity: 0.5; transform: translateX(-20px); }
          50% { opacity: 1; transform: translateX(20px); }
        }
      `}</style>
    );

    return (
        <div style={pageStyle}>
            {styleJsx}
            <div style={cardStyle}>
                <div style={cardGlowStyle} />

                <div style={logoStyle}>
                    <span style={{ fontSize: "28px", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>S</span>
                </div>

                <h1 style={titleStyle}>SYSTEC</h1>
                <p style={subtitleStyle}>Sistema de Ordem de Serviço</p>

                <form onSubmit={handleLogin} noValidate>
                    <div style={inputWrapperStyle}>
                        <label htmlFor="login" style={labelStyle}>Login</label>
                        <input
                            ref={loginInputRef}
                            id="login"
                            type="text"
                            autoComplete="username"
                            placeholder="Seu login"
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && !carregando && handleLogin(e)}
                            onFocus={() => setFocusLogin(true)}
                            onBlur={() => setFocusLogin(false)}
                            disabled={carregando}
                            style={inputStyle(focusLogin)}
                            aria-label="Login"
                        />
                    </div>

                    <div style={inputWrapperStyle}>
                        <label htmlFor="senha" style={labelStyle}>Senha</label>
                        <input
                            id="senha"
                            type={mostrarSenha ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder="Sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && !carregando && handleLogin(e)}
                            onFocus={() => setFocusSenha(true)}
                            onBlur={() => setFocusSenha(false)}
                            disabled={carregando}
                            style={inputStyle(focusSenha)}
                            aria-label="Senha"
                        />
                        <button
                            type="button"
                            onClick={() => setMostrarSenha(!mostrarSenha)}
                            style={toggleButtonStyle}
                            aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                            aria-pressed={mostrarSenha}
                        >
                            {mostrarSenha ? "ocultar" : "mostrar"}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={carregando}
                        style={buttonStyle}
                    >
                        {carregando ? "Entrando..." : "Entrar"}
                    </button>
                </form>

                <p style={footerStyle}>
                    {carregando ? "Aguarde..." : "SYSTEC v1.0"}
                </p>
            </div>
        </div>
    );
}

export default Login;