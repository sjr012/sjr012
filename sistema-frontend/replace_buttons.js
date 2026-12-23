const fs = require('fs');

const filePath = 'C:/Users/josue/sistema/sistema-frontend/src/pages/Ordens.js';
const content = fs.readFileSync(filePath, 'utf8');

const oldBlock = `                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>

                                                <button
                                                    style={theme.smallButton}
                                                    onClick={() => navigate(\`/ordens/\${ordem.id}\`)}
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
                                            </div>`;

const newBlock = `                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                                            <button
                                                style={{
                                                    ...GLASS_STYLES.button.ghost(theme.dark),
                                                    padding: "8px 12px",
                                                    fontSize: "13px"
                                                }}
                                                onClick={() => navigate(\`/ordens/\${ordem.id}\`)}
                                            >
                                                <Icons.Eye style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                Detalhes
                                            </button>

                                            <button
                                                style={{
                                                    ...GLASS_STYLES.button.ghost(theme.dark),
                                                    padding: "8px 12px",
                                                    fontSize: "13px"
                                                }}
                                                onClick={() => gerarPdfOrdem(ordem)}
                                            >
                                                <Icons.FileText style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                PDF
                                            </button>

                                            <button
                                                style={{
                                                    ...GLASS_STYLES.button.ghost(theme.dark),
                                                    padding: "8px 12px",
                                                    fontSize: "13px"
                                                }}
                                                onClick={() => carregarAnexos(ordem.id)}
                                            >
                                                <Icons.Paperclip style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                Anexos
                                            </button>

                                            {isAdmin && (
                                                <>
                                                    <button
                                                        style={{
                                                            ...GLASS_STYLES.button.ghost(theme.dark),
                                                            padding: "8px 12px",
                                                            fontSize: "13px"
                                                        }}
                                                        onClick={() => editarOrdem(ordem)}
                                                    >
                                                        <Icons.Edit style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                        Editar
                                                    </button>

                                                    <button
                                                        style={{
                                                            ...GLASS_STYLES.button.danger(theme.dark),
                                                            padding: "8px 12px",
                                                            fontSize: "13px",
                                                            opacity: excluindoId === ordem.id ? 0.7 : 1,
                                                            cursor: excluindoId === ordem.id ? "not-allowed" : "pointer"
                                                        }}
                                                        disabled={excluindoId === ordem.id}
                                                        onClick={() => excluirOrdem(ordem.id)}
                                                    >
                                                        {excluindoId === ordem.id ? "Excluindo..." : <Icons.Trash style={{ width: "16px", height: "16px", marginRight: "6px" }} /> Excluir}
                                                    </button>
                                                </>
                                            )}
                                        </div>`;

const fs = require('fs');
const filePath = 'C:/Users/josue/sistema/sistema-frontend/src/pages/Ordens.js';
const content = fs.readFileSync(filePath, 'utf8');

const oldBlock = `                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>

                                                <button
                                                    style={theme.smallButton}
                                                    onClick={() => navigate(\`/ordens/\${ordem.id}\`)}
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
                                            </div>`;

const newBlock = `                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                                            <button
                                                style={{
                                                    ...GLASS_STYLES.button.ghost(theme.dark),
                                                    padding: "8px 12px",
                                                    fontSize: "13px"
                                                }}
                                                onClick={() => navigate(\`/ordens/\${ordem.id}\`)}
                                            >
                                                <Icons.Eye style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                Detalhes
                                            </button>

                                            <button
                                                style={{
                                                    ...GLASS_STYLES.button.ghost(theme.dark),
                                                    padding: "8px 12px",
                                                    fontSize: "13px"
                                                }}
                                                onClick={() => gerarPdfOrdem(ordem)}
                                            >
                                                <Icons.FileText style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                PDF
                                            </button>

                                            <button
                                                style={{
                                                    ...GLASS_STYLES.button.ghost(theme.dark),
                                                    padding: "8px 12px",
                                                    fontSize: "13px"
                                                }}
                                                onClick={() => carregarAnexos(ordem.id)}
                                            >
                                                <Icons.Paperclip style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                Anexos
                                            </button>

                                            {isAdmin && (
                                                <>
                                                    <button
                                                        style={{
                                                            ...GLASS_STYLES.button.ghost(theme.dark),
                                                            padding: "8px 12px",
                                                            fontSize: "13px"
                                                        }}
                                                        onClick={() => editarOrdem(ordem)}
                                                    >
                                                        <Icons.Edit style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                        Editar
                                                    </button>

                                                    <button
                                                        style={{
                                                            ...GLASS_STYLES.button.danger(theme.dark),
                                                            padding: "8px 12px",
                                                            fontSize: "13px",
                                                            opacity: excluindoId === ordem.id ? 0.7 : 1,
                                                            cursor: excluindoId === ordem.id ? "not-allowed" : "pointer"
                                                        }}
                                                        disabled={excluindoId === ordem.id}
                                                        onClick={() => excluirOrdem(ordem.id)}
                                                    >
                                                        {excluindoId === ordem.id ? "Excluindo..." : <Icons.Trash style={{ width: "16px", height: "16px", marginRight: "6px" }} /> Excluir}
                                                    </button>
                                                </>
                                            )}
                                        </div>`;

// Find the exact location by searching for the unique pattern
const searchPattern = '                                        <td style={{ ...GLASS_STYLES.table.row, padding: "14px 16px" }}>';
const idx = content.indexOf(searchPattern);

if (idx >= 0) {
    // Find the end of the action buttons section (after the closing </div> of the buttons)
    let startIdx = idx;
    let braceCount = 0;
    let inJSX = false;
    let endIdx = -1;
    
    for (let i = startIdx; i < content.length; i++) {
        const char = content[i];
        if (char === '<') {
            // Check if it's a closing div
            if (content.substring(i, i+6) === '</div>') {
                braceCount--;
                if (braceCount === 0) {
                    endIdx = i + 6;
                    break;
                }
            } else if (content.substring(i, i+4) === '<div') {
                braceCount++;
            }
        } else if (char === '>') {
            // Handle self-closing tags
        }
    }
    
    // Fallback: use a simpler approach - find the closing </div> after the last button
    if (endIdx === -1) {
        // Find the last </div> before the select element
        const selectIdx = content.indexOf('<select', idx);
        if (selectIdx > 0) {
            const divEndIdx = content.lastIndexOf('</div>', selectIdx);
            if (divEndIdx > idx) {
                endIdx = divEndIdx + 6;
            }
        }
    }
    
    if (endIdx > idx) {
        const before = content.substring(0, idx);
        const after = content.substring(endIdx);
        const newContent = before + newBlock + after;
        fs.writeFileSync('C:/Users/josue/sistema/sistema-frontend/src/pages/Ordens.js', newContent, 'utf8');
        console.log('Replacement successful!');
    } else {
        console.log('Could not find end of block');
    }
} else {
    console.log('Search pattern not found!');
}