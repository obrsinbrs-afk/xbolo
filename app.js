const telaHome    = document.getElementById('tela-home');
const telaDetalhe = document.getElementById('tela-detalhe');
const listaEl     = document.getElementById('lista-receitas');
const videoFrame  = document.getElementById('video-frame');
const detalheScroll = document.getElementById('detalhe-scroll');

/* ---- SVGs inline reutilizáveis ---- */
const svgCheck = `<svg viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" fill="none"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const svgArrow = `<svg viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const svgClock = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M12 7v5l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const svgPlate = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const svgIng   = `<svg viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const svgChef  = `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3a4 4 0 014 4c0 .34-.04.67-.1 1H16a3 3 0 010 6H8a3 3 0 010-6h.1A4.02 4.02 0 018 7a4 4 0 014-4zM9 18h6v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ---- RENDERIZA LISTA ---- */
function renderLista() {
  listaEl.innerHTML = receitas.map(r => `
    <div class="card-item" onclick="abrirReceita(${r.id})" role="button" tabindex="0" aria-label="${r.nome}">

      <div class="card-thumb th${r.id}">
        <div class="card-thumb-inner"></div>
        <div class="xb-mock" aria-hidden="true">
          <div class="xb-bun-top"></div>
          <div class="xb-fill"></div>
          <div class="xb-bun-bot"></div>
        </div>
      </div>

      <div class="card-info">
        <h2 class="card-nome">${r.nome}</h2>
        <div class="card-meta">
          <span class="badge badge-tempo">${svgClock} ${r.tempo}</span>
          <span class="badge ${r.dificuldade === 'Fácil' ? 'badge-facil' : 'badge-medio'}">${r.dificuldade}</span>
          <span class="badge badge-rend">${r.rendimento}</span>
        </div>
      </div>

      <div class="card-arrow" aria-hidden="true">${svgArrow}</div>
    </div>
  `).join('');

  /* teclado */
  listaEl.querySelectorAll('.card-item').forEach(el => {
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') el.click();
    });
  });
}

/* ---- ABRE RECEITA ---- */
function abrirReceita(id) {
  const r = receitas.find(x => x.id === id);
  if (!r) return;

  /* injeta vídeo */
  videoFrame.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${r.youtubeId}?rel=0&modestbranding=1"
      title="Receita ${r.nome}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen>
    </iframe>`;

  /* monta ingredientes */
  const ings = r.ingredientes.map(i => `
    <li>
      <span class="check-icon" aria-hidden="true">${svgCheck}</span>
      <span>${i}</span>
    </li>`).join('');

  /* monta preparo */
  const steps = r.preparo.map((p, i) => `
    <li class="prep-item">
      <span class="prep-num" aria-label="Passo ${i+1}">${i+1}</span>
      <span class="prep-text">${p}</span>
    </li>`).join('');

  /* monta conteúdo rolável */
  detalheScroll.innerHTML = `
    <div class="video-info-bar">
      ${svgClock}
      <span>Vídeo de referência para esta receita • YouTube</span>
    </div>

    <div class="detalhe-inner">

      <div class="detalhe-hero">
        <div class="detalhe-emoji-nome">
          <span class="detalhe-big-emoji" aria-hidden="true">${r.emoji}</span>
          <h2 class="detalhe-nome">${r.nome}</h2>
        </div>
        <div class="detalhe-badges">
          <span class="badge badge-lg badge-tempo">${r.tempo}</span>
          <span class="badge badge-lg badge-rend">${r.rendimento}</span>
          <span class="badge badge-lg ${r.dificuldade === 'Fácil' ? 'badge-facil' : 'badge-medio'}">${r.dificuldade}</span>
        </div>
      </div>

      <div class="secao">
        <h3 class="secao-titulo">${svgIng} Ingredientes</h3>
        <ul class="lista-ing">${ings}</ul>
      </div>

      <div class="secao">
        <h3 class="secao-titulo">${svgChef} Modo de Preparo</h3>
        <ul class="lista-prep">${steps}</ul>
      </div>

      <div class="secao">
        <button class="btn-compartilhar" onclick="compartilhar('${r.nome}')">
          ${svgShare} Compartilhar esta receita
        </button>
      </div>

    </div>`;

  /* troca telas */
  telaHome.classList.add('hidden');
  telaDetalhe.classList.remove('hidden');
  detalheScroll.scrollTop = 0;
}

/* ---- VOLTA HOME ---- */
function voltarHome() {
  telaDetalhe.classList.add('hidden');
  telaHome.classList.remove('hidden');
  videoFrame.innerHTML = ''; /* para o vídeo */
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---- COMPARTILHAR ---- */
function compartilhar(nome) {
  if (navigator.share) {
    navigator.share({
      title: `X-Bolo — ${nome}`,
      text: `Aprendi a fazer ${nome} sem fogão! 🍔✨`,
      url: window.location.href
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      alert('Link copiado! Compartilhe onde quiser.');
    }).catch(() => {
      alert('Copie o link: ' + window.location.href);
    });
  }
}

/* ---- INIT ---- */
renderLista();
