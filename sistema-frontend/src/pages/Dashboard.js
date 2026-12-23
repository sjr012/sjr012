import { useEffect, useState, useMemo } from "react";
import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import API_URL, { apiFetch } from "../services/api";
import { useNavigate } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import { GLASS_STYLES, GLASS_TOKENS, SYSTEC_COLORS } from "../styles/theme";

// ============ ICONES SVG ============
const Icons = {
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
    Tool: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
    ),
    Check: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    ),
    AlertTriangle: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
    ),
    Clock: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
    ),
    Package: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 1 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
    ),
    ChevronLeft: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
    ),
    ChevronRight: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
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
    Logout: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
    ),
};

// ============ CONSTANTES ============
const STATUS_CONFIG = {
    ABERTA: { label: "Aberta", color: "#0D6EFD", bg: "rgba(13, 110, 253, 0.1)", border: "rgba(13, 110, 253, 0.2)", icon: Icons.AlertTriangle },
    EM_ANDAMENTO: { label: "Em andamento", color: "#FD7E14", bg: "rgba(253, 126, 20, 0.1)", border: "rgba(253, 126, 20, 0.2)", icon: Icons.Clock },
    AGUARDANDO_PECA: { label: "Aguardando peça", color: "#6F42C1", bg: "rgba(111, 66, 193, 0.1)", border: "rgba(111, 66, 193, 0.2)", icon: Icons.Package },
    FINALIZADA: { label: "Finalizada", color: "#198754", bg: "rgba(25, 135, 84, 0.1)", border: "rgba(25, 135, 84, 0.2)", icon: Icons.Check },
    ENTREGUE: { label: "Entregue", color: "#20C997", bg: "rgba(32, 201, 151, 0.1)", border: "rgba(32, 201, 151, 0.2)", icon: Icons.Check },
    CANCELADA: { label: "Cancelada", color: "#DC3545", bg: "rgba(220, 53, 69, 0.1)", border: "rgba(220, 53, 69, 0.2)", icon: Icons.AlertTriangle },
    FECHADA: { label: "Fechada", color: "#6C757D", bg: "rgba(108, 117, 125, 0.1)", border: "rgba(108, 117, 125, 0.2)", icon: Icons.Check },
};

const STATUS_ABERTOS = ["ABERTA", "EM_ANDAMENTO", "AGUARDANDO_PECA"];
const STATUS_FECHADOS = ["FECHADA", "FINALIZADA", "ENTREGUE"];
const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

// ============ COMPONENTES ============
const StatusBadge = ({ status, theme }) => {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.FECHADA;
    return (
        <span style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "6px 12px",
            borderRadius: GLASS_TOKENS.radius.full,
            fontSize: "11px",
            fontWeight: 600,
            background: cfg.bg,
            color: cfg.color,
            border: `1px solid ${cfg.border}`,
            whiteSpace: "nowrap",
        }}>
            {cfg.label}
        </span>
    );
};

const KPICard = ({ label, value, icon: Icon, trend, trendColor, theme }) => {
    const baseStyle = useMemo(() => ({
        ...GLASS_STYLES.card(theme.dark),
        background: theme.dark ? "rgba(255, 255, 255, 0.04)" : "rgba(255, 255, 255, 0.06)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
    }), [theme.dark]);

    const [hovered, setHovered] = useState(false);

    return (
        <div
            style={{ ...baseStyle, transform: hovered ? "translateY(-4px)" : "none", boxShadow: hovered
                ? (theme.dark ? "0 16px 48px rgba(8,27,143,0.5), 0 0 0 1px rgba(255,255,255,0.08) inset" : "0 16px 48px rgba(8,27,143,0.25), 0 0 0 1px rgba(255,255,255,0.1) inset")
                : "none" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div style={{
                width: "44px", height: "44px", borderRadius: "12px",
                background: `linear-gradient(135deg, ${trendColor}22, ${trendColor}44)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "16px",
            }}><Icon style={{ width: "24px", height: "24px", color: trendColor }} /></div>
            <div style={{ fontSize: "13px", fontWeight: 500, color: theme.colors.textMuted, marginBottom: "4px" }}>{label}</div>
            <div style={{ fontSize: "36px", fontWeight: 700, color: theme.colors.text, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: trend ? "8px" : 0 }}>{value}</div>
            {trend && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "4px 10px", borderRadius: GLASS_TOKENS.radius.full, fontSize: "11px", fontWeight: 600, background: `${trendColor}22`, color: trendColor, border: `1px solid ${trendColor}44` }}>
                    <span>▲</span> {trend} vs mês anterior
                </div>
            )}
        </div>
    );
};

const StatusCard = ({ cfg, count, onClick, theme, navigate }) => {
    const [hovered, setHovered] = useState(false);
    const baseStyle = useMemo(() => ({
        ...GLASS_STYLES.card(theme.dark),
        background: theme.dark ? "rgba(255, 255, 255, 0.04)" : "rgba(255, 255, 255, 0.06)",
        textAlign: "left",
        cursor: "pointer",
        borderLeft: `4px solid ${cfg.color}`,
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
    }), [theme.dark, cfg.color]);

    return (
        <button
            onClick={onClick}
            style={{ ...baseStyle, transform: hovered ? "translateY(-2px)" : "none", boxShadow: hovered
                ? (theme.dark ? "0 12px 32px rgba(8,27,143,0.4)" : "0 12px 32px rgba(8,27,143,0.2)")
                : "none" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            aria-label={`${count} ordens ${cfg.label.toLowerCase()}`}
        >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <cfg.icon style={{ width: "24px", height: "24px", color: cfg.color }} />
                <span style={{ padding: "4px 10px", borderRadius: GLASS_TOKENS.radius.full, fontSize: "10px", fontWeight: 600, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>{count}</span>
            </div>
            <div style={{ fontSize: "13px", fontWeight: 500, color: theme.colors.textMuted, marginBottom: "4px" }}>{cfg.label}</div>
            <div style={{ fontSize: "28px", fontWeight: 700, color: theme.colors.text, letterSpacing: "-0.02em" }}>{count}</div>
        </button>
    );
};

const ChartCard = ({ title, children, theme }) => (
    <div style={{
        ...GLASS_STYLES.card(theme.dark),
        background: theme.dark ? "rgba(255, 255, 255, 0.04)" : "rgba(255, 255, 255, 0.06)",
    }}>
        <h2 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>{title}</h2>
        {children}
    </div>
);

const EmptyState = ({ icon, title, desc, padding = "48px", theme }) => (
    <div className="glass-empty" style={{ padding }}>
        <div className="glass-empty-icon">{icon}</div>
        <div className="glass-empty-title">{title}</div>
        <div className="glass-empty-desc">{desc}</div>
    </div>
);

const AlertItem = ({ ordem, severityColors, theme, statusConfig, navigate }) => {
    const sc = severityColors[ordem.severity];
    return (
        <button key={ordem.id} onClick={() => navigate(`/ordens/${ordem.id}`)} style={{
            ...GLASS_STYLES.card(theme.dark),
            padding: "14px", borderRadius: "12px", textAlign: "left",
            background: sc.bg, border: `1px solid ${sc.border}`, color: sc.color,
            cursor: "pointer", transition: "all 0.2s ease",
        }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: sc.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", flexShrink: 0, boxShadow: `0 4px 12px ${sc.color}44` }}>
                    {ordem.severity === "danger" ? <Icons.AlertTriangle style={{ width: "20px", height: "20px" }} /> : ordem.severity === "warning" ? <Icons.Clock style={{ width: "20px", height: "20px" }} /> : <Icons.Package style={{ width: "20px", height: "20px" }} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: theme.colors.text, marginBottom: "2px" }}>OS #{ordem.id} — {ordem.cliente?.nome || "Cliente não informado"}</div>
                    <div style={{ fontSize: "13px", color: theme.colors.textMuted }}>{statusConfig[ordem.status]?.label || ordem.status} há {ordem.diasAberta} dias</div>
                </div>
            </div>
        </button>
    );
};

// ============ DASHBOARD PRINCIPAL ============
function Dashboard() {
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(false);
    const [clientes, setClientes] = useState([]);
    const [funcionarios, setFuncionarios] = useState([]);
    const [ordens, setOrdens] = useState([]);

    const usuario = useMemo(() => {
        try {
            return JSON.parse(localStorage.getItem("usuario"));
        } catch {
            localStorage.removeItem("usuario");
            return null;
        }
    }, []);

    useEffect(() => { carregarDados(); }, []);

    const carregarDados = async () => {
        setLoading(true);
        try {
            if (usuario?.tipo === "ADMIN") {
                const [ordensRes, clientesRes, funcionariosRes] = await Promise.all([
                    apiFetch(`${API_URL}/ordens?page=0&size=100`),
                    apiFetch(`${API_URL}/clientes`),
                    apiFetch(`${API_URL}/funcionarios`)
                ]);
                if (ordensRes.ok) { const data = await ordensRes.json(); setOrdens(data.content || []); }
                if (clientesRes.ok) setClientes(await clientesRes.json());
                if (funcionariosRes.ok) setFuncionarios(await funcionariosRes.json());
            } else {
                const ordensRes = await apiFetch(`${API_URL}/ordens`);
                if (ordensRes.ok) { const data = await ordensRes.json(); setOrdens(data.content || []); }
            }
        } finally { setLoading(false); }
    };

    // ===== COMPUTADOS =====
    const kpis = useMemo(() => [
        { key: "clientes", label: "Clientes", value: clientes.length, icon: Icons.Users, trend: "+2%", trendColor: SYSTEC_COLORS.neon },
        { key: "funcionarios", label: "Funcionários", value: funcionarios.length, icon: Icons.UserCog, trend: "+1%", trendColor: SYSTEC_COLORS.accent },
        { key: "abertas", label: "OS Abertas", value: ordens.filter(o => STATUS_ABERTOS.includes(o.status)).length, icon: Icons.Tool, trend: null, trendColor: SYSTEC_COLORS.neon },
        { key: "finalizadas", label: "OS Finalizadas", value: ordens.filter(o => STATUS_FECHADOS.includes(o.status)).length, icon: Icons.Check, trend: "+5%", trendColor: "#198754" },
    ], [clientes.length, funcionarios.length, ordens]);

    const statusCards = useMemo(() => Object.entries(STATUS_CONFIG)
        .map(([key, cfg]) => ({ key, ...cfg, count: ordens.filter(o => o.status === key).length }))
        .filter(c => c.count > 0 || ["ABERTA", "EM_ANDAMENTO", "FINALIZADA"].includes(c.key))
    , [ordens]);

    const dadosFuncionarios = useMemo(() => funcionarios
        .map(f => ({ nome: f.nome, total: ordens.filter(o => o.funcionario?.id === f.id).length }))
        .filter(f => f.total > 0)
    , [funcionarios, ordens]);

    const dadosMensais = useMemo(() => {
        const mapa = {};
        ordens.forEach(o => { if (!o.dataAbertura) return; const m = MESES[new Date(o.dataAbertura).getMonth()]; mapa[m] = (mapa[m] || 0) + 1; });
        return Object.entries(mapa).map(([mes, total]) => ({ mes, total }));
    }, [ordens]);

    const calcularDiasAberta = (data) => { if (!data) return 0; return Math.floor((Date.now() - new Date(data).getTime()) / (1000 * 60 * 60 * 24)); };

    const alertasOrdens = useMemo(() => ordens
        .filter(o => STATUS_ABERTOS.includes(o.status))
        .map(o => ({ ...o, diasAberta: calcularDiasAberta(o.dataAbertura) }))
        .filter(o => o.diasAberta >= 7 || o.status === "AGUARDANDO_PECA")
        .map(o => ({ ...o, severity: o.diasAberta >= 30 ? "danger" : o.diasAberta >= 15 ? "warning" : "info" }))
        .sort((a, b) => b.diasAberta - a.diasAberta)
        .slice(0, 5)
    , [ordens]);

    const totalOrdens = ordens.length;
    const finalizadasCount = ordens.filter(o => STATUS_FECHADOS.includes(o.status)).length;
    const percentualFechadas = totalOrdens === 0 ? 0 : Math.round((finalizadasCount / totalOrdens) * 100);

    const pieChartData = useMemo(() => Object.entries(STATUS_CONFIG)
        .map(([key, cfg]) => ({ name: cfg.label, value: ordens.filter(o => o.status === key).length, color: cfg.color }))
        .filter(d => d.value > 0)
    , [ordens]);

    if (loading) {
        return (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "300px", color: theme.colors.textMuted }}>
                <div className="glass-spinner" />
            </div>
        );
    }

    return (
        <div className="glass-animate-in" style={{
            ...GLASS_STYLES.card(theme.dark),
            padding: "24px",
        }}>
            {/* Header */}
            <header style={{ ...GLASS_STYLES.card(theme.dark), marginBottom: "24px", display: "flex", alignItems: "center", justifyContent: "flex-start", flexWrap: "wrap", gap: "12px", padding: "16px 24px" }}>
                {usuario && (
                    <p style={{ margin: 0, fontSize: "16px", color: theme.colors.text, fontWeight: 500 }}>
                        Bem-vindo, {usuario.nome}
                    </p>
                )}
            </header>

                {/* KPIs Grid */}
                <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", marginBottom: "28px" }} aria-label="Indicadores principais">
                    {kpis.map(kpi => <KPICard key={kpi.key} {...kpi} theme={theme} />)}
                </section>

                {/* Status Cards */}
                <section style={{ marginBottom: "28px" }} aria-label="Ordens por status">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
                        {statusCards.map(s => <StatusCard key={s.key} cfg={s} count={s.count} onClick={() => navigate(`/ordens?status=${s.key}`)} theme={theme} navigate={navigate} />)}
                    </div>
                </section>

                {/* Charts Grid */}
                <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))", gap: "20px", marginBottom: "28px" }} aria-label="Gráficos">
                    <ChartCard title="Ordens por Status" theme={theme}>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={70} outerRadius={100} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                                    {pieChartData.map((d, i) => <Cell key={d.name} fill={d.color} />)}
                                </Pie>
                                <Tooltip contentStyle={{ ...GLASS_STYLES.toast, padding: "12px 16px" }} formatter={(v, n) => [v, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartCard>

                    <ChartCard title="Ordens por Funcionário" theme={theme}>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={dadosFuncionarios.length ? dadosFuncionarios : [{ nome: "Sem dados", total: 0 }]}>
                                <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.borderSubtle} />
                                <XAxis dataKey="nome" tick={{ fill: theme.colors.textMuted, fontSize: 11 }} axisLine={{ stroke: theme.colors.borderSubtle }} />
                                <YAxis allowDecimals={false} tick={{ fill: theme.colors.textMuted, fontSize: 11 }} axisLine={{ stroke: theme.colors.borderSubtle }} />
                                <Tooltip contentStyle={{ ...GLASS_STYLES.toast, padding: "12px 16px" }} />
                                <Bar dataKey="total" fill={`url(#barGradient)`} radius={[6, 6, 0, 0]} maxBarWidth={48}>
                                    {dadosFuncionarios.map((_, i) => <Cell key={i} fill={`rgba(39, 194, 255, ${0.4 + i * 0.1})`} />)}
                                </Bar>
                                <defs>
                                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={SYSTEC_COLORS.neon} stopOpacity={0.9} />
                                        <stop offset="100%" stopColor={SYSTEC_COLORS.medium} stopOpacity={0.5} />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>

                    <ChartCard title="Evolução Mensal" theme={theme}>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={dadosMensais.length ? dadosMensais : [{ mes: "—", total: 0 }]}>
                                <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.borderSubtle} />
                                <XAxis dataKey="mes" tick={{ fill: theme.colors.textMuted, fontSize: 11 }} axisLine={{ stroke: theme.colors.borderSubtle }} />
                                <YAxis allowDecimals={false} tick={{ fill: theme.colors.textMuted, fontSize: 11 }} axisLine={{ stroke: theme.colors.borderSubtle }} />
                                <Tooltip contentStyle={{ ...GLASS_STYLES.toast, padding: "12px 16px" }} />
                                <Bar dataKey="total" fill={`url(#monthGradient)`} radius={[6, 6, 0, 0]} maxBarWidth={56} />
                                <defs>
                                    <linearGradient id="monthGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={SYSTEC_COLORS.accent} stopOpacity={0.8} />
                                        <stop offset="100%" stopColor={SYSTEC_COLORS.corporate} stopOpacity={0.4} />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </section>

                {/* Alertas & Finalização */}
                <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "20px", marginBottom: "28px" }}>
                    <div style={GLASS_STYLES.card(theme.dark)}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                                <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>⚠ Alertas ({alertasOrdens.length})</h2>
                                {alertasOrdens.length > 0 && <button onClick={() => navigate("/ordens?alertas=true")} style={{ ...GLASS_STYLES.button.ghost(theme.dark), fontSize: "13px" }}>Ver todas</button>}
                            </div>
                            {alertasOrdens.length === 0 ? (
                                <EmptyState icon="✅" title="Nenhum alerta" desc="Todas as ordens estão dentro do prazo." padding="32px" theme={theme} />
                            ) : (
                                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                    {alertasOrdens.map(o => <AlertItem key={o.id} ordem={o} severityColors={{ danger: { bg: "rgba(220, 53, 69, 0.1)", color: "#DC3545", border: "rgba(220, 53, 69, 0.2)" }, warning: { bg: "rgba(253, 126, 20, 0.1)", color: "#FD7E14", border: "rgba(253, 126, 20, 0.2)" }, info: { bg: "rgba(111, 66, 193, 0.1)", color: "#6F42C1", border: "rgba(111, 66, 193, 0.2)" } }} theme={theme} statusConfig={STATUS_CONFIG} navigate={navigate} />)}
                                </div>
                            )}
                            </div>

                    <div style={GLASS_STYLES.card(theme.dark)}>
                        <h2 style={{ margin: "0 0 24px", fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>Indicador de Finalização</h2>
                        <div style={{ marginBottom: "20px" }}>
                            <div style={{ width: "100%", height: "16px", background: theme.colors.borderSubtle, borderRadius: "8px", overflow: "hidden", position: "relative" }}>
                                <div style={{ width: `${percentualFechadas}%`, height: "100%", background: `linear-gradient(90deg, ${SYSTEC_COLORS.neon}, ${SYSTEC_COLORS.accent})`, borderRadius: "8px", transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontSize: "12px", fontWeight: 600 }}>{percentualFechadas}%</div>
                            </div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                            <div style={{ textAlign: "center", padding: "16px", background: theme.colors.bgHover, borderRadius: GLASS_TOKENS.radius.md, border: `1px solid ${theme.colors.borderSubtle}` }}>
                                <div style={{ fontSize: "28px", fontWeight: 700, color: SYSTEC_COLORS.neon }}>{finalizadasCount}</div>
                                <div style={{ fontSize: "13px", color: theme.colors.textMuted }}>Finalizadas</div>
                            </div>
                            <div style={{ textAlign: "center", padding: "16px", background: theme.colors.bgHover, borderRadius: GLASS_TOKENS.radius.md, border: `1px solid ${theme.colors.borderSubtle}` }}>
                                <div style={{ fontSize: "28px", fontWeight: 700, color: SYSTEC_COLORS.accent }}>{ordens.length - finalizadasCount}</div>
                                <div style={{ fontSize: "13px", color: theme.colors.textMuted }}>Em aberto</div>
                            </div>
                            <div style={{ textAlign: "center", padding: "16px", background: theme.colors.bgHover, borderRadius: GLASS_TOKENS.radius.md, border: `1px solid ${theme.colors.borderSubtle}` }}>
                                <div style={{ fontSize: "28px", fontWeight: 700, color: theme.colors.text }}>{ordens.length}</div>
                                <div style={{ fontSize: "13px", color: theme.colors.textMuted }}>Total</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Últimas Ordens */}
                <div style={GLASS_STYLES.card(theme.dark)}>
                    <h2 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>Últimas Ordens de Serviço</h2>
                    {ordens.length === 0 ? (
                        <EmptyState icon="📋" title="Nenhuma ordem cadastrada" desc="Comece criando sua primeira ordem de serviço." theme={theme} />
                    ) : (
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
                                <thead>
                                    <tr>
                                        <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>ID</th>
                                        <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>Descrição</th>
                                        <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left", minWidth: "160px" }}>Status</th>
                                        <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>Cliente</th>
                                        <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>Funcionário</th>
                                        <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>Abertura</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ordens.slice(-5).reverse().map((ordem, index) => (
                                        <tr key={ordem.id} style={{
                                            ...GLASS_STYLES.table.row(theme.dark),
                                            background: index % 2 === 0
                                                ? (theme.dark ? "rgba(255, 255, 255, 0.02)" : "rgba(8, 27, 143, 0.03)")
                                                : "transparent",
                                        }}>
                                            <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px" }}><span style={{ fontFamily: "monospace", fontSize: "13px", fontWeight: 600, color: theme.colors.primary }}>#{ordem.id}</span></td>
                                            <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px", maxWidth: "300px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ordem.descricao}</td>
                                            <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px" }}><StatusBadge status={ordem.status} theme={theme} /></td>
                                            <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px" }}>{ordem.cliente?.nome || "—"}</td>
                                            <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px" }}>{ordem.funcionario?.nome || "—"}</td>
                                            <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px", color: theme.colors.textMuted, fontSize: "13px" }}>{ordem.dataAbertura ? new Date(ordem.dataAbertura).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "—"}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
    );
}

export default Dashboard;