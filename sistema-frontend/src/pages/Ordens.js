import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import useTheme from "../hooks/useTheme";
import { useEffect, useState, useCallback, useMemo } from "react";
import API_URL, { getAuthHeaders } from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";
import Swal from "sweetalert2";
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
            <line x1="21" y1="12" x2="23" y2="23"></line>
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
    FileText: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="16" y2="17"></line>
            <line x1="8" y1="13" x2="8" y2="17"></line>
            <line x1="12" y1="13" x2="12" y2="17"></line>
        </svg>
    ),
    Eye: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>
    ),
    Download: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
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
    Edit: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 4 1 1 4-4-4-4z"></path>
        </svg>
    ),
    Trash: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
    ),
    Search: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
    ),
    Filter: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19.14 2.5 21.66 1.5 21.66 2.5 3.34 10 12.46 10 21.14 22 21 10 12.46"></polygon>
        </svg>
    ),
    Plus: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
    ),
    Times: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
    ),
    Paperclip: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.44 11.05a.75.75 0 0 1 0 1.06l-5.23 5.23a.75.75 0 0 1-1.06 0L3.53 10.28a.75.75 0 0 1 0-1.06l5.23-5.23a.75.75 0 0 1 1.06 0l8.73 8.73a.75.75 0 0 1 0 1.06z"></path>
            <path d="M5.27 15.28a.75.75 0 0 1 0-1.06l3.72-3.72a.75.75 0 0 1 1.06 0l3.5 3.5a.75.75 0 0 1-1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0z"></path>
        </svg>
    ),
    Chevron: (direction) => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {direction === "left" && <polyline points="15 18 9 12 15 6"></polyline>}
            {direction === "right" && <polyline points="9 18 15 12 9 6"></polyline>}
        </svg>
    ),
};

function Ordens() {

    const theme = useTheme();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [paginaAtual, setPaginaAtual] = useState(1);
    const [totalPaginasBackend, setTotalPaginasBackend] = useState(1);
    const [loading, setLoading] = useState(false);
    const [salvando, setSalvando] = useState(false);
    const [excluindoId, setExcluindoId] = useState(null);
    const [atualizandoStatusId, setAtualizandoStatusId] = useState(null);
    const [enviandoAnexo, setEnviandoAnexo] = useState(false);

    const [clientes, setClientes] = useState([]);
    const [funcionarios, setFuncionarios] = useState([]);
    const [ordens, setOrdens] = useState([]);

    const [arquivoSelecionado, setArquivoSelecionado] = useState(null);
    const [anexos, setAnexos] = useState([]);
    const [ordemSelecionada, setOrdemSelecionada] = useState(null);
    const [modalAnexosAberto, setModalAnexosAberto] = useState(false);

    const [descricao, setDescricao] = useState("");
    const [clienteId, setClienteId] = useState("");
    const [funcionarioId, setFuncionarioId] = useState("");
    const [busca, setBusca] = useState("");
    const [filtroStatus, setFiltroStatus] = useState("");

    const [editando, setEditando] = useState(false);
    const [ordemEditando, setOrdemEditando] = useState(null);


    const itensPorPagina = 5;

    const carregarDados = useCallback(async () => {
        setLoading(true);
        const usuario = JSON.parse(localStorage.getItem("usuario"));

        try {
            if (usuario?.tipo === "ADMIN") {
                const [ordensRes, clientesRes, funcionariosRes] = await Promise.all([
                    fetch(
                        `${API_URL}/ordens?page=${paginaAtual - 1}&size=${itensPorPagina}`,
                        {
                            headers: getAuthHeaders()
                        }
                    ),
                    fetch(`${API_URL}/clientes`, {
                        headers: getAuthHeaders()
                    }),
                    fetch(`${API_URL}/funcionarios`, {
                        headers: getAuthHeaders()
                    })
                ]);

                if (ordensRes.ok) {
                    const data = await ordensRes.json();

                    setOrdens(data.content || []);
                    setTotalPaginasBackend(data.totalPages || 1);
                }

                if (clientesRes.ok) {
                    setClientes(await clientesRes.json());
                }

                if (funcionariosRes.ok) {
                    setFuncionarios(await funcionariosRes.json());
                }

            } else {
                const ordensRes = await fetch(
                    `${API_URL}/ordens?page=${paginaAtual - 1}&size=${itensPorPagina}`,
                    {
                        headers: getAuthHeaders()
                    }
                );

                if (ordensRes.ok) {
                    const data = await ordensRes.json();

                    setOrdens(data.content || []);
                    setTotalPaginasBackend(data.totalPages || 1);
                }
            }

        } catch (error) {
            toast.error("Erro ao carregar dados.");
        }

        finally {
            setLoading(false);
        }
    }, [paginaAtual]);

    useEffect(() => {
        const status = searchParams.get("status");

        if (status) {
            setFiltroStatus(status);
        }
    }, [searchParams]);

    useEffect(() => {
        carregarDados();
    }, [carregarDados]);

    useEffect(() => {
        setPaginaAtual(1);
    }, [busca, filtroStatus]);

// ============ STATUS CONFIG ============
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

const STATUS_ABERTOS = ["ABERTA", "EM_ANDAMENTO", "AGUARDANDO_PECA"];
const STATUS_FECHADOS = ["FECHADA", "FINALIZADA", "ENTREGUE"];

    const salvarOrdem = async () => {

        if (salvando) return;

        setSalvando(true);

        try {

            if (!descricao || !clienteId || !funcionarioId) {
                toast.warning("Preencha todos os campos.");
                return;
            }

            const url = editando
                ? `${API_URL}/ordens/${ordemEditando}`
                : `${API_URL}/ordens`;

            const metodo = editando ? "PUT" : "POST";

            const response = await fetch(url, {
                method: metodo,
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    descricao,
                    cliente: {
                        id: Number(clienteId)
                    },
                    funcionario: {
                        id: Number(funcionarioId)
                    }
                })
            });

            if (!response.ok) {
                toast.error("Erro ao salvar ordem.");
                return;
            }

            toast.success(
                editando
                    ? "Ordem atualizada com sucesso!"
                    : "Ordem cadastrada com sucesso!"
            );

            setDescricao("");
            setClienteId("");
            setFuncionarioId("");

            setEditando(false);
            setOrdemEditando(null);

            carregarDados();

        } finally {

            setSalvando(false);
        }
    };

    const editarOrdem = (ordem) => {
        setEditando(true);
        setOrdemEditando(ordem.id);

        setDescricao(ordem.descricao);
        setClienteId(ordem.cliente?.id || "");
        setFuncionarioId(ordem.funcionario?.id || "");
    };

    const cancelarEdicao = () => {
        setDescricao("");
        setClienteId("");
        setFuncionarioId("");

        setEditando(false);
        setOrdemEditando(null);
    };

    const excluirOrdem = async (id) => {
        const confirmacao = await Swal.fire({
            title: "Excluir ordem?",
            text: "Essa ação não poderá ser desfeita.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sim, excluir",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#d9534f",
            cancelButtonColor: "#6c757d"
        });

        if (!confirmacao.isConfirmed) {
            return;
        }

        if (excluindoId === id) return;

        setExcluindoId(id);

        try {
            const response = await fetch(`${API_URL}/ordens/${id}`, {
                method: "DELETE",
                headers: getAuthHeaders()
            });

            if (!response.ok) {
                toast.error("Erro ao excluir ordem.");
                return;
            }

            toast.success("Ordem excluída com sucesso!");
            carregarDados();

        } finally {
            setExcluindoId(null);
        }
    };

    const atualizarStatus = async (id, status) => {

        if (atualizandoStatusId === id) return;

        setAtualizandoStatusId(id);

        try {
            const response = await fetch(
                `${API_URL}/ordens/${id}/status`,
                {
                    method: "PUT",
                    headers: getAuthHeaders(),
                    body: JSON.stringify({ status })
                }
            );

            if (!response.ok) {
                toast.error("Erro ao atualizar status.");
                return;
            }

            toast.success("Status atualizado!");
            carregarDados();

        } finally {
            setAtualizandoStatusId(null);
        }
    };

    const carregarAnexos = async (ordemId) => {
        const response = await fetch(`${API_URL}/anexos/ordem/${ordemId}`, {
            headers: getAuthHeaders()
        });

        const data = await response.json();

        setAnexos(data);
        setOrdemSelecionada(ordemId);
        setModalAnexosAberto(true);
    };

    const enviarAnexo = async () => {

        if (enviandoAnexo) return;

        if (!ordemSelecionada) {
            toast.warning("Selecione uma ordem primeiro.");
            return;
        }

        if (!arquivoSelecionado) {
            toast.warning("Selecione um arquivo.");
            return;
        }

        setEnviandoAnexo(true);

        try {
            const formData = new FormData();
            formData.append("arquivo", arquivoSelecionado);

            const token = localStorage.getItem("token");

            const response = await fetch(`${API_URL}/anexos/upload/${ordemSelecionada}`, {
                method: "POST",
                headers: {
                    Authorization: token ? `Bearer ${token}` : ""
                },
                body: formData
            });

            if (!response.ok) {
                toast.error("Erro ao enviar anexo.");
                return;
            }

            toast.success("Anexo enviado com sucesso!");

            setArquivoSelecionado(null);
            carregarAnexos(ordemSelecionada);

        } finally {
            setEnviandoAnexo(false);
        }
    };

    const baixarAnexo = async (id, nomeArquivo) => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/anexos/download/${id}`,
                {
                    headers: {
                        Authorization: token ? `Bearer ${token}` : ""
                    }
                }
            );

            if (!response.ok) {
                toast.error("Erro ao baixar arquivo.");
                return;
            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = nomeArquivo;

            document.body.appendChild(link);
            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        } catch (error) {
            toast.error("Erro ao baixar anexo.");
        }
    };

    const visualizarAnexo = async (id) => {
        try {
            const response = await fetch(
                `${API_URL}/anexos/download/${id}`,
                {
                    headers: getAuthHeaders()
                }
            );

            if (!response.ok) {
                toast.error("Erro ao visualizar anexo.");
                return;
            }

            const url = await response.text();

            window.open(url, "_blank");

        } catch (error) {
            toast.error("Erro ao visualizar anexo.");
        }
    };

    const obterIconeAnexo = (tipoArquivo) => {
        if (!tipoArquivo) return "📎";

        if (tipoArquivo.startsWith("image/")) {
            return "🖼️";
        }

        if (tipoArquivo === "application/pdf") {
            return "📄";
        }

        if (
            tipoArquivo === "application/zip" ||
            tipoArquivo === "application/x-zip-compressed"
        ) {
            return "🗜️";
        }

        return "📎";
    };

    const isImagem = (tipoArquivo) => {
        return tipoArquivo?.startsWith("image/");
    };

    const formatarDataHora = (valor) => {

        if (!valor) return "-";

        const data = new Date(valor);

        return data.toLocaleString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const gerarPdfOrdem = async (ordem) => {


        const doc = new jsPDF();

        const urlOrdem =
            `https://sistema-frontend-orjl.onrender.com/ordens/${ordem.id}`;

        const qrCode = await QRCode.toDataURL(urlOrdem);

        // CABEÇALHO
        doc.setFillColor(15, 42, 95);

        doc.rect(
            0,
            0,
            210,
            28,
            "F"
        );

        doc.setTextColor(255, 255, 255);

        doc.setFontSize(20);

        doc.text(
            "SYSTEC",
            20,
            14
        );

        doc.setFontSize(11);

        doc.text(
            "Sistema de Ordem de Serviço",
            20,
            22
        );

        // TÍTULO
        doc.setTextColor(0, 0, 0);

        doc.setFontSize(16);

        doc.text(
            `Ordem de Serviço #${ordem.id}`,
            20,
            42
        );

        doc.setFontSize(10);

        doc.text(
            `Gerado em: ${formatarDataHora(new Date())}`,
            20,
            49
        );

        // QR CODE
        doc.addImage(
            qrCode,
            "PNG",
            160,
            35,
            32,
            32
        );

        doc.setFontSize(8);

        doc.text(
            "Escaneie para abrir a OS",
            152,
            71
        );

        // TABELA
        autoTable(doc, {
            startY: 78,

            head: [
                ["Campo", "Informação"]
            ],

            body: [
                ["Número da OS", ordem.id],

                ["Status", formatarStatus(ordem.status)],

                [
                    "Cliente",
                    ordem.cliente?.nome || "-"
                ],

                [
                    "Funcionário",
                    ordem.funcionario?.nome || "-"
                ],

                [
                    "Data de Abertura",
                    formatarDataHora(ordem.dataAbertura)
                ],

                [
                    "Data de Fechamento",
                    ordem.dataFechamento
                        ? formatarDataHora(ordem.dataFechamento)
                        : "Em aberto"
                ]
            ],

            styles: {
                fontSize: 10,
                cellPadding: 4
            },

            headStyles: {
                fillColor: [15, 42, 95],
                textColor: [255, 255, 255]
            },

            alternateRowStyles: {
                fillColor: [245, 247, 250]
            }
        });

        // DESCRIÇÃO
        const finalY =
            doc.lastAutoTable.finalY + 12;

        doc.setFontSize(12);

        doc.text(
            "Descrição do Serviço",
            20,
            finalY
        );

        doc.setFontSize(10);

        const descricaoFormatada =
            doc.splitTextToSize(
                ordem.descricao || "-",
                170
            );

        doc.text(
            descricaoFormatada,
            20,
            finalY + 8
        );

        // ASSINATURAS
        const assinaturaY =
            finalY + 45;

        doc.line(
            20,
            assinaturaY,
            90,
            assinaturaY
        );

        doc.text(
            "Assinatura do responsável",
            25,
            assinaturaY + 7
        );

        doc.line(
            120,
            assinaturaY,
            190,
            assinaturaY
        );

        doc.text(
            "Assinatura do cliente",
            135,
            assinaturaY + 7
        );

        // RODAPÉ
        doc.setFontSize(8);

        doc.setTextColor(100);

        doc.text(
            "Documento gerado automaticamente pelo sistema SYSTEC.",
            20,
            285
        );

        // ABRIR PDF
        const pdfBlob = doc.output("blob");

        const pdfUrl = URL.createObjectURL(pdfBlob);

        window.open(
            pdfUrl,
            "_blank"
        );
    };

    const usuarioLogado = JSON.parse(localStorage.getItem("usuario"));
    const isAdmin = usuarioLogado?.tipo === "ADMIN";

    const formatarStatus = (status) => {
        const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.FECHADA;
        return cfg.label;
    };

    const STATUS_ABERTOS = ["ABERTA", "EM_ANDAMENTO", "AGUARDANDO_PECA"];
    const STATUS_FECHADOS = ["FECHADA", "FINALIZADA", "ENTREGUE"];

    const ordensFiltradas = ordens
        .filter((ordem) => {
            const textoBusca = busca.toLowerCase();

            const correspondeBusca =
                ordem.descricao?.toLowerCase().includes(textoBusca) ||
                ordem.cliente?.nome?.toLowerCase().includes(textoBusca) ||
                ordem.funcionario?.nome?.toLowerCase().includes(textoBusca) ||
                String(ordem.id).includes(textoBusca);

            const correspondeStatus =
                filtroStatus === "" || ordem.status === filtroStatus;

            return correspondeBusca && correspondeStatus;
        })
        .sort((a, b) => b.id - a.id);

    return (

        <div>

            {isAdmin && (
                <div style={GLASS_STYLES.card(theme.dark)}>
                    <h2 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>
                        {editando ? "Editar Ordem" : "Nova Ordem"}
                    </h2>

                    <input
                        style={GLASS_STYLES.input(theme.dark)}
                        placeholder="Descrição do problema"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />

                    <select
                        style={GLASS_STYLES.input(theme.dark)}
                        value={clienteId}
                        onChange={(e) => setClienteId(e.target.value)}
                    >
                        <option value="">Selecione o cliente</option>

                        {clientes.map((cliente) => (
                            <option key={cliente.id} value={cliente.id}>
                                {cliente.nome}
                            </option>
                        ))}
                    </select>

                    <select
                        style={GLASS_STYLES.input(theme.dark)}
                        value={funcionarioId}
                        onChange={(e) => setFuncionarioId(e.target.value)}
                    >
                        <option value="">Selecione o funcionário</option>

                        {funcionarios.map((funcionario) => (
                            <option key={funcionario.id} value={funcionario.id}>
                                {funcionario.nome}
                            </option>
                        ))}
                    </select>

                    <button
                        style={{
                            ...GLASS_STYLES.button.primary(theme.dark),
                            opacity: salvando ? 0.7 : 1,
                            cursor: salvando ? "not-allowed" : "pointer"
                        }}
                        disabled={salvando}
                        onClick={salvarOrdem}
                    >
                        {salvando
                            ? "Salvando..."
                            : editando
                                ? "Salvar Alterações"
                                : "Abrir Ordem"}
                    </button>

                    {editando && (
                        <button
                            style={{
                                ...GLASS_STYLES.button.secondary(theme.dark),
                                marginTop: "10px"
                            }}
                            onClick={cancelarEdicao}
                        >
                            Cancelar Edição
                        </button>
                    )}
                </div>
            )}

            <div style={GLASS_STYLES.card(theme.dark)}>
                <h2 style={{ margin: "0 0 20px", fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>Ordens Cadastradas</h2>
                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        flexWrap: "wrap",
                        marginBottom: "20px"
                    }}
                >
                    <input
                        style={{
                            ...GLASS_STYLES.input(theme.dark),
                            flex: "1",
                            minWidth: "220px"
                        }}
                        placeholder="Buscar por ID, descrição, cliente ou funcionário"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />

                    <select
                        style={{
                            ...GLASS_STYLES.input(theme.dark),
                            maxWidth: "220px"
                        }}
                        value={filtroStatus}
                        onChange={(e) => setFiltroStatus(e.target.value)}
                    >
                        <option value="">Todos os status</option>
                        <option value="ABERTA">Aberta</option>
                        <option value="EM_ANDAMENTO">Em andamento</option>
                        <option value="AGUARDANDO_PECA">Aguardando peça</option>
                        <option value="FINALIZADA">Finalizada</option>
                        <option value="ENTREGUE">Entregue</option>
                        <option value="CANCELADA">Cancelada</option>
                        <option value="FECHADA">Fechada</option>
                    </select>
                </div>

                <p>
                    Exibindo {ordensFiltradas.length} de {ordens.length} ordens.
                </p>

                {loading && (
                    <p
                        style={{
                            fontWeight: "bold",
                            color: "#1e88e5"
                        }}
                    >
                        Carregando ordens...
                    </p>
                )}

                {ordens.length === 0 ? (
                    <p>Nenhuma ordem cadastrada.</p>
                ) : (
                {ordens.length === 0 ? (
                    <EmptyState icon={<Icons.FileText />} title="Nenhuma ordem cadastrada" desc="Comece criando sua primeira ordem de serviço." theme={theme} />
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
                                    <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>Fechamento</th>
                                    <th style={{ ...GLASS_STYLES.table.header(theme.dark), padding: "14px 16px", textAlign: "left" }}>Ação</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ordensFiltradas.map((ordem) => (
                                    <tr key={ordem.id} style={GLASS_STYLES.table.row(theme.dark)}>
                                        <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px" }}>
                                            <span style={{ fontFamily: "monospace", fontSize: "13px", fontWeight: 600, color: theme.colors.primary }}>#{ordem.id}</span>
                                        </td>
                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px", maxWidth: "300px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                            {ordem.descricao}
                                        </td>
                                        <td style={{ ...GLASS_STYLES.table.row(theme.dark), padding: "14px 16px" }}>
                                            <StatusBadge status={ordem.status} theme={theme} />
                                        </td>
                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>{ordem.cliente?.nome || "—"}</td>
                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>{ordem.funcionario?.nome || "—"}</td>
                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px", color: theme.colors.textMuted, fontSize: "13px" }}>
                                            {ordem.dataAbertura ? new Date(ordem.dataAbertura).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "—"}
                                        </td>
                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>

                                                <button
                                                    style={theme.smallButton}
                                                    onClick={() => navigate(`/ordens/${ordem.id}`)}
                                                >
                                                    Detalhes
                                                </button>

                                                <button
                                                    style={theme.smallButton}
                                                    onClick={() => gerarPdfOrdem(ordem)}
                                                >
                                                    PDF
                                                </button>

                                                <button
                                                    style={theme.smallButton}
                                                    onClick={() => carregarAnexos(ordem.id)}
                                                >
                                                    Anexos
                                                </button>

                                                {isAdmin && (
                                                    <>
                                                        <button
                                                            style={theme.smallButton}
                                                            onClick={() => editarOrdem(ordem)}
                                                        >
                                                            Editar
                                                        </button>

                                                        <button
                                                            style={{
                                                                ...theme.smallButton,
                                                                background: "#d9534f",
                                                                opacity: excluindoId === ordem.id ? 0.7 : 1,
                                                                cursor: excluindoId === ordem.id
                                                                    ? "not-allowed"
                                                                    : "pointer"
                                                            }}
                                                            disabled={excluindoId === ordem.id}
                                                            onClick={() => excluirOrdem(ordem.id)}
                                                        >
                                                            {excluindoId === ordem.id
                                                                ? "Excluindo..."
                                                                : "Excluir"}
                                                        </button>
                                                    </>
                                                )}

                                                <select
                                                    value={ordem.status}
                                                    disabled={atualizandoStatusId === ordem.id}
                                                    onChange={(e) =>
                                                        atualizarStatus(ordem.id, e.target.value)
                                                    }
                                                    style={{
                                                        padding: "8px",
                                                        borderRadius: "8px",
                                                        border: "1px solid #ccc",
                                                        fontWeight: "bold",
                                                        opacity: atualizandoStatusId === ordem.id ? 0.7 : 1,
                                                        cursor: atualizandoStatusId === ordem.id
                                                            ? "not-allowed"
                                                            : "pointer"
                                                    }}
                                                >

                                                    <option value="ABERTA">
                                                        Aberta
                                                    </option>

                                                    <option value="EM_ANDAMENTO">
                                                        Em andamento
                                                    </option>

                                                    <option value="AGUARDANDO_PECA">
                                                        Aguardando peça
                                                    </option>

                                                    <option value="FINALIZADA">
                                                        Finalizada
                                                    </option>

                                                    <option value="ENTREGUE">
                                                        Entregue
                                                    </option>

                                                    <option value="CANCELADA">
                                                        Cancelada
                                                    </option>

                                                    <option value="FECHADA">
                                                        Fechada
                                                    </option>

                                                </select>
                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "10px",
                                marginTop: "20px",
                                flexWrap: "wrap"
                            }}
                        >
                            <button
                                style={theme.smallButton}
                                disabled={paginaAtual === 1}
                                onClick={() => setPaginaAtual(paginaAtual - 1)}
                            >
                                Anterior
                            </button>

                            <span
                                style={{
                                    fontWeight: "bold"
                                }}
                            >
                                Página {paginaAtual} de {totalPaginasBackend}
                            </span>

                            <button
                                style={theme.smallButton}
                                disabled={paginaAtual === totalPaginasBackend}
                                onClick={() => setPaginaAtual(paginaAtual + 1)}
                            >
                                Próxima
                            </button>
                        </div>
                    </div>

                )}
            </section>

            {modalAnexosAberto && (
                <section
                    onClick={() => setModalAnexosAberto(false)}
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(0,0,0,0.6)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 9999,
                        padding: "20px"
                    }}
                >

                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: "#162338",
                            border: "1px solid #2c3e5c",
                            borderRadius: "14px",

                            width: "95%",
                            maxWidth: "800px",

                            height: "75vh",
                            overflowY: "auto",

                            padding: "25px",
                            color: "#fff",

                            boxShadow: "0 10px 30px rgba(0,0,0,0.35)"
                        }}
                    >

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "20px",
                                gap: "12px"
                            }}
                        >
                            <h2 style={{ margin: 0 }}>
                                Anexos da Ordem #{ordemSelecionada}
                            </h2>

                            <button
                                style={{
                                    ...theme.smallButton,
                                    background: "#6c757d"
                                }}
                                onClick={() => setModalAnexosAberto(false)}
                            >
                                Fechar
                            </button>
                        </div>

                        <input
                            style={theme.input}
                            type="file"
                            onChange={(e) => setArquivoSelecionado(e.target.files[0])}
                        />

                        <button
                            style={{
                                ...theme.button,
                                opacity: enviandoAnexo ? 0.7 : 1,
                                cursor: enviandoAnexo ? "not-allowed" : "pointer"
                            }}
                            disabled={enviandoAnexo}
                            onClick={enviarAnexo}
                        >
                            {enviandoAnexo ? "Enviando..." : "Enviar Anexo"}
                        </button>

                        <h3 style={{ marginTop: "20px" }}>
                            Arquivos anexados
                        </h3>

                        {anexos.length === 0 ? (
                            <p>Nenhum anexo encontrado.</p>
                        ) : (
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
                                    gap: "18px",
                                    marginTop: "20px"
                                }}
                            >
                                {anexos.map((anexo) => (
                                    <div
                                        key={anexo.id}
                                        style={{
                                            background:
                                                localStorage.getItem("tema") === "dark"
                                                    ? "#1f2937"
                                                    : "#fff",

                                            border:
                                                localStorage.getItem("tema") === "dark"
                                                    ? "1px solid #374151"
                                                    : "1px solid #e5e7eb",

                                            borderRadius: "14px",
                                            padding: "15px",

                                            boxShadow:
                                                localStorage.getItem("tema") === "dark"
                                                    ? "0 4px 12px rgba(0,0,0,0.35)"
                                                    : "0 4px 12px rgba(0,0,0,0.08)"
                                        }}
                                    >
                                        {isImagem(anexo.tipoArquivo) ? (
                                            <img
                                                src={anexo.caminhoArquivo}
                                                alt={anexo.nomeArquivo}
                                                onClick={() => visualizarAnexo(anexo.id)}
                                                style={{
                                                    width: "100%",
                                                    height: "150px",
                                                    objectFit: "cover",
                                                    borderRadius: "10px",
                                                    marginBottom: "12px",
                                                    cursor: "pointer"
                                                }}
                                            />
                                        ) : (
                                            <div
                                                style={{
                                                    height: "150px",
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    fontSize: "52px",
                                                    background: "#f3f4f6",
                                                    borderRadius: "10px",
                                                    marginBottom: "12px"
                                                }}
                                            >
                                                {obterIconeAnexo(anexo.tipoArquivo)}

                                                <span
                                                    style={{
                                                        fontSize: "12px",
                                                        marginTop: "8px",
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    {anexo.tipoArquivo === "application/pdf"
                                                        ? "PDF"
                                                        : anexo.tipoArquivo?.includes("zip")
                                                            ? "ZIP"
                                                            : "Arquivo"}
                                                </span>
                                            </div>
                                        )}

                                        <h4
                                            style={{
                                                margin: "0 0 6px",
                                                wordBreak: "break-word",
                                                color: "#fff",
                                                fontWeight: "600"
                                            }}
                                        >
                                            {anexo.nomeArquivo}
                                        </h4>

                                        <p
                                            style={{
                                                fontSize: "13px",
                                                color: "#9fb3d1",
                                                opacity: 1,
                                                marginBottom: "12px"
                                            }}
                                        >
                                            {anexo.tipoArquivo}
                                        </p>

                                        <div
                                            style={{
                                                display: "flex",
                                                gap: "8px",
                                                flexWrap: "wrap"
                                            }}
                                        >
                                            <button
                                                style={theme.smallButton}
                                                onClick={() => visualizarAnexo(anexo.id)}
                                            >
                                                Visualizar
                                            </button>

                                            <button
                                                style={{
                                                    ...theme.smallButton,
                                                    background: "#198754"
                                                }}
                                                onClick={() =>
                                                    baixarAnexo(anexo.id, anexo.nomeArquivo)
                                                }
                                            >
                                                Baixar
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
}

export default Ordens;