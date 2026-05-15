const cardsData = [
    {
        id: 1,
        titulo: "Biblioteca Digital",
        autor: "João Silva",
        ano: 2024,
        area: "repositório",
        descricao: "Acesso a milhares de livros e artigos digitais",
        imagem: "../img/biblioteca.avif",
        conteudo: "A Biblioteca Digital oferece acesso gratuito a mais de 10.000 títulos académicos, incluindo livros, artigos e periódicos científicos.",
        acao: "biblioteca",
        icone: "📚"
    },
    {
        id: 2,
        titulo: "Upload",
        autor: "Sistema",
        ano: 2024,
        area: "recursos",
        descricao: "Clique para enviar o seu arquivo",
        imagem: "../img/apload-1481564527-612x612.webp",
        conteudo: "Envie a sua monografia ou artigo científico para o repositório da universidade. Formatos aceites: PDF, DOCX, ODT.",
        acao: "upload",
        icone: "📤"
    },
    {
        id: 3,
        titulo: "Download",
        autor: "Pedro Costa",
        ano: 2023,
        area: "repositório",
        descricao: "Descarregue monografias disponíveis",
        imagem: "../img/baixar-2165633927-2048x2048.jpg",
        conteudo: "Descarregue monografias, teses e artigos científicos disponíveis no repositório da UCT Joaquim Alberto Chissano.",
        acao: "download",
        icone: "📥"
    },
    {
        id: 4,
        titulo: "Recursos de Aprendizagem",
        autor: "Maria Santos",
        ano: 2024,
        area: "recursos",
        descricao: "Materiais didácticos interactivos",
        imagem: "../img/rescursos de apredizagem-1919863292-2048x2048.jpg",
        conteudo: "Videoaulas, exercícios interactivos e materiais de apoio para auxiliar nos estudos académicos.",
        acao: "recursos",
        icone: "🎓"
    },
    {
        id: 5,
        titulo: "Documentos Institucionais",
        autor: "Secretaria Académica",
        ano: 2023,
        area: "institucional",
        descricao: "Regulamentos e editais oficiais",
        imagem: "../img/institucional-1349104991-612x612.webp",
        conteudo: "Documentos oficiais da universidade: editais, calendários académicos, regulamentos e normas institucionais.",
        acao: "documentos",
        icone: "🏛️"
    },
    {
        id: 6,
        titulo: "Monografias Mais Acessadas",
        autor: "Diversos Autores",
        ano: 2023,
        area: "repositório",
        descricao: "Top 10 mais lidas do semestre",
        imagem: "../img/monografias mais acessadas-1728917330549-95adf1ba1fb8.avif",
        conteudo: "Ranking das monografias mais consultadas pelos estudantes nos últimos 6 meses.",
        acao: "ranking",
        icone: "🏆"
    },
    {
        id: 7,
        titulo: "Área do Orientador",
        autor: "Corpo Docente",
        ano: 2023,
        area: "investigação",
        descricao: "Ferramentas para orientadores",
        imagem: "../img/orientador-1740818576337-774016913c01.avif",
        conteudo: "Espaço exclusivo para orientadores acompanharem os seus orientandos, aprovarem trabalhos e fornecerem feedback.",
        acao: "orientador",
        icone: "👨‍🏫"
    },
    {
        id: 8,
        titulo: "Produção Científica",
        autor: "Núcleo de Pesquisa",
        ano: 2023,
        area: "investigação",
        descricao: "Artigos e papers publicados",
        imagem: "../img/producao cientifica-2212860064-612x612.jpg",
        conteudo: "Produção científica dos docentes e investigadores da UCT Joaquim Alberto Chissano.",
        acao: "cientifica",
        icone: "🔬"
    }
];
 
// ──────────────────────────────────────────────────────────
// 2. VARIÁVEIS GLOBAIS
// ──────────────────────────────────────────────────────────
let currentSort = 'default';
let currentFilterArea = '';
let currentFilterYear = '';
let currentSearchTerm = '';
 
// ──────────────────────────────────────────────────────────
// 3. RENDERIZAR CARDS COM ANIMAÇÃO
// ──────────────────────────────────────────────────────────
function renderCards() {
    let filtered = cardsData.filter(card => {
        const matchSearch = currentSearchTerm === '' ||
            card.titulo.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            card.autor.toLowerCase().includes(currentSearchTerm.toLowerCase());
        return matchSearch;
    });
 
    if (currentFilterArea) filtered = filtered.filter(c => c.area === currentFilterArea);
    if (currentFilterYear) filtered = filtered.filter(c => c.ano === parseInt(currentFilterYear));
 
    if (currentSort === 'az') filtered.sort((a, b) => a.titulo.localeCompare(b.titulo));
    else if (currentSort === 'recent') filtered.sort((a, b) => b.ano - a.ano);
    else if (currentSort === 'old') filtered.sort((a, b) => a.ano - b.ano);
    else filtered.sort((a, b) => a.id - b.id);
 
    const container = document.querySelector('.cards-container');
    if (!container) return;
 
    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px;background:var(--surface);border-radius:var(--radius-md);">
                <h3 style="color:var(--violet);">📚 Nenhum resultado encontrado</h3>
                <p style="color:var(--text-muted);">Tente ajustar os filtros ou buscar por outro termo.</p>
                <button onclick="resetFilters()" class="filtro-btn" style="margin-top:20px;">Limpar filtros</button>
            </div>`;
        return;
    }
 
    container.innerHTML = filtered.map((card, i) => `
        <div class="card card-animado"
             data-id="${card.id}"
             style="animation-delay:${i * 0.07}s"
             onclick="abrirModal(${card.id})"
             title="Clique para ver detalhes">
            <div class="card-img-wrapper">
                <img src="${card.imagem}" alt="${card.titulo}" class="card-img"
                     onerror="this.src='../img/biblioteca.jpg'">
                <div class="card-overlay">
                    <span class="card-overlay-icon">${card.icone}</span>
                    <span class="card-overlay-texto">Ver detalhes</span>
                </div>
            </div>
            <div class="card-body">
                <span class="card-badge">${card.area}</span>
                <h3>${card.titulo}</h3>
                <p class="card-desc">${card.descricao}</p>
                <div class="card-meta">
                    <span>👤 ${card.autor}</span>
                    <span>📅 ${card.ano}</span>
                </div>
                <button class="btn btn-card" onclick="event.stopPropagation();abrirModal(${card.id})">
                    ${card.icone} Ver mais
                </button>
            </div>
        </div>
    `).join('');
 
    // Animar entrada dos cards
    setTimeout(() => {
        document.querySelectorAll('.card-animado').forEach(card => {
            card.classList.add('card-visivel');
        });
    }, 50);
 
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.innerHTML = `📄 A mostrar ${filtered.length} resultado${filtered.length !== 1 ? 's' : ''}`;
    }
}
 
// ──────────────────────────────────────────────────────────
// 4. MODAL — ABRIR COM ANIMAÇÃO
// ──────────────────────────────────────────────────────────
function abrirModal(id) {
    const card = cardsData.find(c => c.id === id);
    if (!card) return;
 
    // Verificar sessão para certas acções
    const sessao = getSessao();
 
    const modal = document.getElementById('modalDetalhes');
    const modalConteudo = document.getElementById('modalConteudo');
 
    // Botão de acção baseado no tipo de card
    let btnAcao = '';
    switch (card.acao) {
        case 'upload':
            if (sessao) {
                btnAcao = `<button class="modal-btn-primary" onclick="window.location.href='upload.html'">📤 Fazer Upload</button>`;
            } else {
                btnAcao = `<button class="modal-btn-primary" onclick="window.location.href='login.html'">🔐 Login para fazer Upload</button>`;
            }
            break;
        case 'download':
            btnAcao = `<button class="modal-btn-primary" onclick="simularDownload()">📥 Ver Downloads</button>`;
            break;
        case 'orientador':
            if (sessao && sessao.tipo === 'doc') {
                btnAcao = `<button class="modal-btn-primary" onclick="window.location.href='orientador.html'">👨‍🏫 Entrar na Área</button>`;
            } else {
                btnAcao = `<button class="modal-btn-primary" onclick="window.location.href='login.html'">🔐 Acesso Restrito a Docentes</button>`;
            }
            break;
        case 'recursos':
            btnAcao = `<button class="modal-btn-primary" onclick="window.location.href='recursos.html'">🎓 Ver Recursos</button>`;
            break;
        default:
            btnAcao = `<button class="modal-btn-primary" onclick="fecharModal()">✅ Entendido</button>`;
    }
 
    modalConteudo.innerHTML = `
        <div class="modal-img-wrapper">
            <img src="${card.imagem}" alt="${card.titulo}" class="modal-img"
                 onerror="this.src='../img/biblioteca.jpg'">
            <div class="modal-img-overlay">
                <span class="modal-icone">${card.icone}</span>
            </div>
        </div>
        <div class="modal-info">
            <span class="modal-badge">${card.area}</span>
            <h2 class="modal-titulo">${card.titulo}</h2>
            <p class="modal-texto">${card.conteudo}</p>
            <div class="modal-meta">
                <div class="modal-meta-item">
                    <span class="modal-meta-label">👤 Autor</span>
                    <span class="modal-meta-valor">${card.autor}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">📅 Ano</span>
                    <span class="modal-meta-valor">${card.ano}</span>
                </div>
                <div class="modal-meta-item">
                    <span class="modal-meta-label">📁 Área</span>
                    <span class="modal-meta-valor">${card.area}</span>
                </div>
            </div>
            <div class="modal-acoes">
                ${btnAcao}
                <button class="modal-btn-secondary" onclick="fecharModal()">✕ Fechar</button>
            </div>
        </div>
    `;
 
    modal.classList.add('modal-aberto');
    document.body.style.overflow = 'hidden';
 
    // Animação de entrada
    setTimeout(() => {
        modal.querySelector('.modal-box').classList.add('modal-box-visivel');
    }, 10);
}
 
// ──────────────────────────────────────────────────────────
// 5. MODAL — FECHAR
// ──────────────────────────────────────────────────────────
function fecharModal() {
    const modal = document.getElementById('modalDetalhes');
    const box = modal.querySelector('.modal-box');
 
    box.classList.remove('modal-box-visivel');
    setTimeout(() => {
        modal.classList.remove('modal-aberto');
        document.body.style.overflow = '';
    }, 300);
}
 
// ──────────────────────────────────────────────────────────
// 6. CRIAR MODAL NO DOM
// ──────────────────────────────────────────────────────────
function criarModal() {
    if (document.getElementById('modalDetalhes')) return;
 
    const modal = document.createElement('div');
    modal.id = 'modalDetalhes';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-box">
            <button class="modal-fechar" onclick="fecharModal()" aria-label="Fechar">✕</button>
            <div id="modalConteudo" class="modal-conteudo"></div>
        </div>
    `;
 
    // Fechar ao clicar fora
    modal.addEventListener('click', function(e) {
        if (e.target === modal) fecharModal();
    });
 
    document.body.appendChild(modal);
}
 
// ──────────────────────────────────────────────────────────
// 7. INJECTAR CSS DO MODAL E CARDS
// ──────────────────────────────────────────────────────────
function injectarEstilos() {
    if (document.getElementById('estilos-portal')) return;
 
    const style = document.createElement('style');
    style.id = 'estilos-portal';
    style.textContent = `
        /* ── CARDS MELHORADOS ── */
        .card {
            cursor: pointer;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
            position: relative;
            overflow: hidden;
        }
        .card:hover {
            transform: translateY(-6px);
            box-shadow: 0 16px 40px rgba(11,45,72,0.18);
        }
        .card-animado {
            opacity: 0;
            transform: translateY(24px);
            transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .card-visivel {
            opacity: 1;
            transform: translateY(0);
        }
        .card-img-wrapper {
            position: relative;
            overflow: hidden;
        }
        .card-overlay {
            position: absolute;
            inset: 0;
            background: rgba(11,45,72,0.75);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            opacity: 0;
            transition: opacity 0.25s ease;
        }
        .card:hover .card-overlay {
            opacity: 1;
        }
        .card-overlay-icon { font-size: 2rem; }
        .card-overlay-texto {
            color: white;
            font-weight: 600;
            font-size: 0.9rem;
            letter-spacing: 0.5px;
        }
        .card-body { padding: 14px; }
        .card-badge {
            display: inline-block;
            background: var(--violet-pale, #F3EAFF);
            color: var(--violet, #7B2FBE);
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            padding: 3px 10px;
            border-radius: 50px;
            margin-bottom: 8px;
        }
        .card-desc {
            font-size: 0.82rem;
            color: var(--text-mid, #3D5166);
            margin: 6px 0 10px;
        }
        .card-meta {
            display: flex;
            justify-content: space-between;
            font-size: 0.78rem;
            color: var(--text-muted, #6B839A);
            margin-bottom: 12px;
        }
        .btn-card {
            width: 100%;
            text-align: center;
            font-size: 0.85rem;
            padding: 8px 0;
        }
 
        /* ── MODAL OVERLAY ── */
        .modal-overlay {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(11,45,72,0.65);
            backdrop-filter: blur(6px);
            z-index: 9999;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .modal-aberto {
            display: flex !important;
        }
        .modal-box {
            background: white;
            border-radius: 20px;
            max-width: 680px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            box-shadow: 0 30px 80px rgba(0,0,0,0.25);
            transform: scale(0.92) translateY(20px);
            opacity: 0;
            transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease;
        }
        .modal-box-visivel {
            transform: scale(1) translateY(0) !important;
            opacity: 1 !important;
        }
        .modal-fechar {
            position: absolute;
            top: 14px; right: 14px;
            background: rgba(11,45,72,0.1);
            border: none;
            border-radius: 50%;
            width: 36px; height: 36px;
            font-size: 1rem;
            cursor: pointer;
            z-index: 10;
            transition: background 0.2s;
            display: flex; align-items: center; justify-content: center;
        }
        .modal-fechar:hover { background: #e74c3c; color: white; }
        .modal-conteudo { }
        .modal-img-wrapper {
            position: relative;
            height: 220px;
            overflow: hidden;
            border-radius: 20px 20px 0 0;
        }
        .modal-img {
            width: 100%; height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
        }
        .modal-box:hover .modal-img { transform: scale(1.04); }
        .modal-img-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(11,45,72,0.7), transparent);
            display: flex; align-items: flex-end; padding: 20px;
        }
        .modal-icone { font-size: 2.5rem; }
        .modal-info { padding: 24px 28px 28px; }
        .modal-badge {
            display: inline-block;
            background: var(--violet-pale, #F3EAFF);
            color: var(--violet, #7B2FBE);
            font-size: 0.72rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            padding: 4px 12px;
            border-radius: 50px;
            margin-bottom: 10px;
        }
        .modal-titulo {
            font-size: 1.6rem;
            color: var(--navy, #0B2D48);
            margin-bottom: 12px;
            font-weight: 700;
            line-height: 1.2;
        }
        .modal-texto {
            color: var(--text-mid, #3D5166);
            font-size: 0.95rem;
            line-height: 1.65;
            margin-bottom: 20px;
        }
        .modal-meta {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            background: var(--bg, #F0F4F8);
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 24px;
        }
        .modal-meta-item {
            display: flex; flex-direction: column; gap: 4px;
            text-align: center;
        }
        .modal-meta-label {
            font-size: 0.72rem;
            color: var(--text-muted, #6B839A);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .modal-meta-valor {
            font-size: 0.9rem;
            color: var(--navy, #0B2D48);
            font-weight: 600;
        }
        .modal-acoes {
            display: flex; gap: 12px; flex-wrap: wrap;
        }
        .modal-btn-primary {
            flex: 1;
            background: var(--navy, #0B2D48);
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 50px;
            font-weight: 600;
            font-size: 0.9rem;
            cursor: pointer;
            transition: background 0.2s, transform 0.2s;
            min-width: 140px;
        }
        .modal-btn-primary:hover {
            background: var(--violet, #7B2FBE);
            transform: translateY(-2px);
        }
        .modal-btn-secondary {
            background: var(--bg, #F0F4F8);
            color: var(--text-mid, #3D5166);
            border: 1.5px solid var(--border, #D8E4EE);
            padding: 12px 20px;
            border-radius: 50px;
            font-weight: 600;
            font-size: 0.9rem;
            cursor: pointer;
            transition: background 0.2s;
        }
        .modal-btn-secondary:hover { background: #e0e8f0; }
 
        /* ── SESSÃO NO HEADER ── */
        .user-sessao {
            display: flex;
            align-items: center;
            gap: 10px;
            background: rgba(255,255,255,0.12);
            padding: 7px 14px;
            border-radius: 50px;
            border: 1px solid rgba(255,255,255,0.2);
            font-size: 0.85rem;
            color: white;
        }
        .user-sessao-nome { font-weight: 600; }
        .user-sessao-sair {
            background: rgba(255,255,255,0.15);
            border: none;
            color: white;
            padding: 4px 10px;
            border-radius: 50px;
            cursor: pointer;
            font-size: 0.78rem;
            transition: background 0.2s;
        }
        .user-sessao-sair:hover { background: #e74c3c; }
 
        /* ── TOAST ── */
        #toast-portal {
            position: fixed;
            bottom: 28px; right: 28px;
            background: var(--navy, #0B2D48);
            color: white;
            padding: 13px 22px;
            border-radius: 50px;
            font-size: 0.88rem;
            font-weight: 500;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateY(100px);
            opacity: 0;
            transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.35s ease;
            border-left: 4px solid var(--gold, #E8A020);
            max-width: 380px;
        }
        #toast-portal.toast-visivel {
            transform: translateY(0);
            opacity: 1;
        }
 
        /* Fechar modal com ESC */
        @media (max-width: 600px) {
            .modal-meta { grid-template-columns: 1fr 1fr; }
            .modal-acoes { flex-direction: column; }
            .modal-btn-primary, .modal-btn-secondary { width: 100%; }
            .modal-titulo { font-size: 1.3rem; }
        }
    `;
    document.head.appendChild(style);
}
 
// ──────────────────────────────────────────────────────────
// 8. GESTÃO DE SESSÃO
// ──────────────────────────────────────────────────────────
function getSessao() {
    try {
        const s = localStorage.getItem('sessao_ativa');
        return s ? JSON.parse(s) : null;
    } catch(e) { return null; }
}
 
function mostrarSessaoNoHeader() {
    const sessao = getSessao();
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
 
    // Remover bloco de sessão anterior se existir
    const anterior = document.getElementById('bloco-sessao');
    if (anterior) anterior.remove();
 
    if (sessao) {
        const nome = sessao.nome || sessao.email || 'Utilizador';
        const bloco = document.createElement('div');
        bloco.id = 'bloco-sessao';
        bloco.className = 'user-sessao';
        bloco.innerHTML = `
            <span>👤</span>
            <span class="user-sessao-nome">${nome}</span>
            <button class="user-sessao-sair" onclick="terminarSessao()">Sair</button>
        `;
        navLinks.after(bloco);
    }
}
 
function terminarSessao() {
    localStorage.removeItem('sessao_ativa');
    mostrarSessaoNoHeader();
    mostrarToast('✅ Sessão terminada com sucesso!');
}
 
// ──────────────────────────────────────────────────────────
// 9. TOAST (NOTIFICAÇÃO)
// ──────────────────────────────────────────────────────────
let toastTimer;
function mostrarToast(msg) {
    let toast = document.getElementById('toast-portal');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-portal';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('toast-visivel');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('toast-visivel'), 3500);
}
 
// ──────────────────────────────────────────────────────────
// 10. FILTROS E ORDENAÇÃO
// ──────────────────────────────────────────────────────────
function sortCards(type, btnElement) {
    currentSort = type;
    document.querySelectorAll('.sort-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
    renderCards();
}
 
function applyFilters() {
    currentFilterArea = document.getElementById('filterArea')?.value || '';
    currentFilterYear = document.getElementById('filterYear')?.value || '';
    renderCards();
}
 
function resetFilters() {
    currentFilterArea = '';
    currentFilterYear = '';
    currentSearchTerm = '';
    currentSort = 'default';
 
    const areaSelect = document.getElementById('filterArea');
    const yearSelect = document.getElementById('filterYear');
    const searchInput = document.getElementById('searchInput');
    if (areaSelect) areaSelect.value = '';
    if (yearSelect) yearSelect.value = '';
    if (searchInput) searchInput.value = '';
 
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-sort') === 'default') btn.classList.add('active');
    });
    renderCards();
}
 
// ──────────────────────────────────────────────────────────
// 11. BUSCA
// ──────────────────────────────────────────────────────────
function doSearch() {
    const searchInput = document.getElementById('searchInput');
    currentSearchTerm = searchInput ? searchInput.value : '';
    currentSort = 'default';
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-sort') === 'default') btn.classList.add('active');
    });
    renderCards();
}
 
function setupSearchEnter() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') { e.preventDefault(); doSearch(); }
        });
        // Busca em tempo real
        searchInput.addEventListener('input', function() {
            currentSearchTerm = this.value;
            renderCards();
        });
    }
}
 
// ──────────────────────────────────────────────────────────
// 12. SIMULAR DOWNLOAD (enquanto não há backend)
// ──────────────────────────────────────────────────────────
function simularDownload() {
    fecharModal();
    mostrarToast('📥 A redirecionar para a secção de downloads...');
    setTimeout(() => {
        const sessao = getSessao();
        if (!sessao) {
            if (confirm('Para descarregar ficheiros precisa de estar autenticado. Deseja fazer login?')) {
                window.location.href = 'login.html';
            }
        } else {
            mostrarToast('📥 Downloads disponíveis em breve!');
        }
    }, 500);
}
 
// ──────────────────────────────────────────────────────────
// 13. NOTÍCIAS CLICÁVEIS
// ──────────────────────────────────────────────────────────
function setupNoticias() {
    const noticiasData = [
        { titulo: "Novo sistema de busca inteligente", data: "15 Março 2024", descricao: "Implementamos IA para ajudar na localização de monografias por assunto." },
        { titulo: "Parceria com bibliotecas internacionais", data: "10 Março 2024", descricao: "Acesso a mais de 10.000 documentos estrangeiros." },
        { titulo: "Webinar: Como elaborar sua monografia", data: "05 Março 2024", descricao: "Inscreva-se para o evento online do dia 20/03." }
    ];
 
    document.querySelectorAll('.noticia-card').forEach((card, i) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const n = noticiasData[i];
            if (n) {
                sessionStorage.setItem('noticiaDetalhes', JSON.stringify(n));
                mostrarToast(`📰 "${n.titulo}" — em breve teremos a página de notícias!`);
            }
        });
    });
}
 
// ──────────────────────────────────────────────────────────
// 14. LINKS DO FOOTER
// ──────────────────────────────────────────────────────────
function setupFooterLinks() {
    document.querySelectorAll('.footer-section ul li a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            mostrarToast(`🔗 "${this.innerText}" — secção em desenvolvimento.`);
        });
    });
}
 
// ──────────────────────────────────────────────────────────
// 15. BOTÃO VOLTAR AO TOPO
// ──────────────────────────────────────────────────────────
function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}
 
function setupBackToTop() {
    window.addEventListener('scroll', function() {
        const btn = document.getElementById("btnTopo");
        if (btn) {
            btn.style.display = (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20)
                ? "block" : "none";
        }
    });
}
 
// ──────────────────────────────────────────────────────────
// 16. FECHAR MODAL COM TECLA ESC
// ──────────────────────────────────────────────────────────
function setupEscModal() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('modalDetalhes');
            if (modal && modal.classList.contains('modal-aberto')) fecharModal();
        }
    });
}
 
// ──────────────────────────────────────────────────────────
// 17. VERIFICAR BUSCA VIA URL (?busca=...)
// ──────────────────────────────────────────────────────────
function checkBuscaURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const buscaParam = urlParams.get('busca');
    if (buscaParam) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = buscaParam;
            currentSearchTerm = buscaParam;
            renderCards();
            mostrarToast(`🔍 A mostrar resultados para: "${buscaParam}"`);
        }
    }
}
 
// ──────────────────────────────────────────────────────────
// 18. INICIALIZAÇÃO PRINCIPAL
// ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    // 1. Injectar estilos
    injectarEstilos();
 
    // 2. Criar modal
    criarModal();
 
    // 3. Renderizar cards
    renderCards();
 
    // 4. Mostrar sessão no header (se estiver logado)
    mostrarSessaoNoHeader();
 
    // 5. Configurar busca
    setupSearchEnter();
 
    // 6. Configurar notícias
    setupNoticias();
 
    // 7. Configurar footer
    setupFooterLinks();
 
    // 8. Configurar botão topo
    setupBackToTop();
 
    // 9. Fechar modal com ESC
    setupEscModal();
 
    // 10. Verificar busca na URL
    checkBuscaURL();
 
    // 11. Notificação de boas-vindas após cadastro ou login
    const msgBoasVindas = localStorage.getItem('msg_boas_vindas');
    if (msgBoasVindas) {
        setTimeout(() => mostrarToast(msgBoasVindas), 600);
        localStorage.removeItem('msg_boas_vindas');
    } else {
        const sessao = getSessao();
        if (sessao) {
            setTimeout(() => {
                mostrarToast(`👋 Bem-vindo(a) de volta, ${sessao.nome || 'utilizador'}!`);
            }, 800);
        }
    }
 
    console.log('✅ Portal de Monografia inicializado com sucesso!');
});
 