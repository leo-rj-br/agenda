/* =============================================================================
   Escala de Pregações · Comunidade Manifesto
   Página interna. Tudo é derivado de data/pregacoes.js (pregadores, séries,
   prazo) e data/escala.js (as semanas, sincronizadas do Notion).
   ========================================================================== */

(() => {
  'use strict';

  const CONF = window.PREGACOES;
  const ESCALA = window.ESCALA;
  if (!CONF || !ESCALA) return;

  const CFG = CONF.config || {};
  const ROT = window.ROTEIRO || { series: {}, semanas: {} };
  const roteiroDe = (s) => (ROT.semanas || {})[s.data] || null;
  const sobreSerie = (serie) => (serie && (ROT.series || {})[serie.id]) || null;
  const PRAZO = { diasAntes: 6, horaLimite: '23:59', ...(CFG.prazo || {}) };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

  /* -- Ícones (traço único, nunca emoji) ------------------------------------ */
  const svg = (d, w = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ico = {
    chev: svg('<path d="m6 9 6 6 6-6"/>', 2),
    cal: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>'),
    send: svg('<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4 18-7Z"/>'),
    copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
    link: svg('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>'),
    check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 2.2),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>', 1.8),
    book: svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', 1.8),
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>',
  };

  /* -- Datas ----------------------------------------------------------------
   * Datas são lidas como hora local (sem o deslocamento do parser ISO), e
   * "hoje" é sempre hoje no fuso da igreja — as mesmas regras da agenda.
   * ------------------------------------------------------------------- */

  const toDate = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const isoDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDias = (iso, n) => { const d = toDate(iso); d.setDate(d.getDate() + n); return isoDe(d); };
  const diasEntre = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);

  const withTime = (iso, hora) => {
    const h = /^\d{1,2}:\d{2}$/.test(hora || '') ? hora.padStart(5, '0') : '00:00';
    const dt = new Date(`${iso}T${h}:00${CFG.fuso || '-03:00'}`);
    return isNaN(dt) ? toDate(iso) : dt;
  };

  function hojeNoFuso() {
    const m = String(CFG.fuso || '-03:00').match(/^([+-])(\d{2}):?(\d{2})$/);
    const min = m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : -180;
    return new Date(Date.now() + min * 60000).toISOString().slice(0, 10);
  }

  const HOJE = hojeNoFuso();
  const ANO = HOJE.slice(0, 4);

  const nomeDia = (d, longo) => {
    const dow = DIAS[d.getDay()];
    return longo && dow !== 'domingo' && dow !== 'sábado' ? `${dow}-feira` : dow;
  };
  const sufixoAno = (iso) => (iso.slice(0, 4) !== ANO ? ` de ${iso.slice(0, 4)}` : '');
  // "domingo, 20 de dezembro" (+ ano, se não for o ano corrente)
  const fmtLongo = (iso) => { const d = toDate(iso); return `${nomeDia(d, true)}, ${d.getDate()} de ${MESES[d.getMonth()]}${sufixoAno(iso)}`; };
  // "seg, 14 dez"
  const fmtCurto = (iso) => { const d = toDate(iso); return `${nomeDia(d).slice(0, 3)}, ${d.getDate()} ${MES3[d.getMonth()]}`; };
  const fmtDiaMes = (iso) => { const d = toDate(iso); return `${d.getDate()} ${MES3[d.getMonth()]}`; };
  const fmtBarra = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

  function relativo(iso) {
    const n = diasEntre(HOJE, iso);
    if (n === 0) return 'hoje';
    if (n === 1) return 'amanhã';
    if (n === -1) return 'ontem';
    if (n > 0) return n < 14 ? `em ${n} dias` : `em ${Math.round(n / 7)} semanas`;
    return -n < 14 ? `há ${-n} dias` : `há ${Math.round(-n / 7)} semanas`;
  }

  /* -- Normalização ---------------------------------------------------------- */

  const pregadores = (CONF.pregadores || []).map((p, i) => ({ ...p, cor: (i % 6) + 1 }));
  const porNome = new Map(pregadores.map((p) => [p.nome.toLocaleLowerCase('pt-BR'), p]));
  const porId = new Map(pregadores.map((p) => [p.id, p]));

  const serieDe = (iso) => (CONF.series || []).find((s) => iso >= s.inicio && (!s.fim || iso <= s.fim)) || null;

  const semanasBase = (ESCALA.semanas || [])
    .filter((s) => s && /^\d{4}-\d{2}-\d{2}$/.test(s.data))
    .slice()
    .sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : 0));

  const primeiraData = semanasBase.length ? semanasBase[0].data : HOJE;

  const semanas = semanasBase.map((s, i) => {
    const pregacao = !s.aviso;
    const p = pregacao ? porNome.get(String(s.pregador || '').toLocaleLowerCase('pt-BR')) || null : null;
    const prazoData = addDias(s.data, -PRAZO.diasAntes);
    return {
      ...s,
      i,
      pregacao,
      pessoa: p,
      nomePregador: p ? p.nome : /convidad/i.test(s.pregador || '') ? 'Pregador convidado' : (s.pregador || 'A definir'),
      serie: pregacao ? serieDe(s.data) : null,
      prazoData,
      prazoFim: withTime(prazoData, PRAZO.horaLimite),
      passado: s.data < HOJE,
    };
  });

  // Posição na série ("3 de 20") — só quando a série inteira está na escala;
  // se o começo dela já saiu do site, a contagem estaria errada.
  for (const s of CONF.series || []) {
    const lista = semanas.filter((w) => w.serie === s);
    if (!lista.length || s.inicio < primeiraData) continue;
    lista.forEach((w, k) => { w.pos = k + 1; w.total = lista.length; });
  }

  // Domingos sem nada na escala (entre hoje e a última data): aparecem como
  // "nada agendado", para que um buraco na escala não passe despercebido.
  const datas = new Set(semanas.map((s) => s.data));
  const vazios = [];
  if (semanas.length) {
    const ultimo = semanas[semanas.length - 1].data;
    let d = addDias(HOJE, (7 - toDate(HOJE).getDay()) % 7); // próximo domingo (ou hoje)
    for (; d <= ultimo; d = addDias(d, 7)) {
      if (!datas.has(d)) vazios.push({ data: d, vazio: true, passado: false, i: `v${d}` });
    }
  }
  const linhaDoTempo = [...semanas, ...vazios].sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : 0));

  const proximaDe = (p) => semanas.find((s) => s.pregacao && !s.passado && (!p || s.pessoa === p)) || null;

  /* -- Estado ---------------------------------------------------------------- */

  const ui = {
    eu: null,              // pregador escolhido
    filtro: 'todas',
    mostrarPassado: false,
    aberto: null,          // data da linha aberta
  };

  try { ui.eu = porId.get(localStorage.getItem('pregacoes:eu')) || null; } catch (_) {}

  /* -- Prazo ----------------------------------------------------------------- */

  // Situação do título de uma pregação que ainda vai acontecer.
  function situacao(s) {
    if (s.confirmado) return { chave: 'confirmado', rotulo: 'Título confirmado' };
    const agora = new Date();
    if (agora > s.prazoFim) {
      return ESCALA.temConfirmacao
        ? { chave: 'pendente', rotulo: 'Título pendente' }
        : { chave: 'encerrado', rotulo: `Prazo foi ${fmtCurto(s.prazoData)}` };
    }
    const n = diasEntre(HOJE, s.prazoData);
    if (n === 0) return { chave: 'hoje', rotulo: 'Prazo do título é hoje' };
    if (n <= 7) return { chave: 'perto', rotulo: n === 1 ? 'Prazo do título amanhã' : `Prazo do título em ${n} dias` };
    return { chave: 'futuro', rotulo: `Título até ${fmtCurto(s.prazoData)}` };
  }

  /* ======================================================================
     QUEM É VOCÊ
     ==================================================================== */

  function iniciais(nome) {
    return nome.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  }

  function renderQuem() {
    const host = $('#quem');
    host.innerHTML = pregadores.map((p) => {
      const prox = proximaDe(p);
      return `
        <button type="button" class="pessoa" data-eu="${p.id}" aria-pressed="${ui.eu === p}">
          <span class="avatar" data-c="${p.cor}" aria-hidden="true">${escape(iniciais(p.nome))}</span>
          <span class="pessoa__txt">
            <b>${escape(p.nome)}</b>
            <small>${prox ? `próxima: ${fmtDiaMes(prox.data)}` : 'nenhuma agendada'}</small>
          </span>
        </button>`;
    }).join('') + (ui.eu ? `<button type="button" class="pessoa pessoa--todos" data-eu="">Ver como visitante</button>` : '');
  }

  function escolher(id, rolar) {
    ui.eu = porId.get(id) || null;
    try {
      if (ui.eu) localStorage.setItem('pregacoes:eu', ui.eu.id);
      else localStorage.removeItem('pregacoes:eu');
    } catch (_) {}
    if (!ui.eu && ui.filtro === 'minhas') ui.filtro = 'todas';
    history.replaceState(null, '', ui.eu ? `#${ui.eu.id}` : location.pathname);
    renderTudo();
    if (rolar && ui.eu) $('#destaque').scrollIntoView({ behavior: prefersMotion() ? 'smooth' : 'auto', block: 'start' });
  }

  /* ======================================================================
     DESTAQUE — a próxima pregação
     ==================================================================== */

  function renderDestaque() {
    const host = $('#destaque');
    const s = proximaDe(ui.eu);

    if (!s) {
      host.innerHTML = `
        <div class="wrap">
          <div class="cartao cartao--vazio" data-reveal>
            <p class="eyebrow">${ui.eu ? `Olá, ${escape(ui.eu.nome)}` : 'Próxima pregação'}</p>
            <h2 class="cartao__vazio">${ui.eu ? 'Você não tem pregação agendada na escala por enquanto.' : 'Nenhuma pregação agendada por enquanto.'}</h2>
            <p class="cartao__nota">Assim que uma nova semana entrar no Notion, ela aparece aqui.</p>
          </div>
        </div>`;
      return;
    }

    const sit = situacao(s);
    const prazoPassou = new Date() > s.prazoFim;
    const depois = semanas.filter((w) => w.pregacao && !w.passado && w !== s && (!ui.eu || w.pessoa === ui.eu)).slice(0, 3);
    const eyebrow = ui.eu
      ? `Olá, ${escape(ui.eu.nome)} · sua próxima pregação`
      : (diasEntre(HOJE, s.data) <= 6 ? 'Este domingo' : 'Próxima pregação');

    host.innerHTML = `
      <div class="wrap">
        <article class="cartao" data-reveal>
          <div class="cartao__grid">
            <div class="cartao__main">
              <p class="cartao__eyebrow"><span class="dot"></span>${eyebrow}</p>
              <p class="cartao__data"><b>${escape(cap(fmtLongo(s.data)))}</b> · ${relativo(s.data)}${ocasiaoHTML(s)}</p>

              <p class="eyebrow cartao__rot">Texto</p>
              <h2 class="cartao__texto">${s.texto ? escape(s.texto) : '<span class="tbd">Texto a definir</span>'}</h2>

              <dl class="cartao__fatos">
                <div class="fact"><dt>${s.confirmado ? 'Título' : 'Título sugerido'}</dt><dd class="cartao__titulo">${s.titulo ? escape(s.titulo) : '—'}</dd></div>
                ${!ui.eu ? `<div class="fact"><dt>Quem prega</dt><dd>${quemHTML(s)}</dd></div>` : ''}
                ${s.serie ? `<div class="fact"><dt>Série</dt><dd>${escape(nomeSerie(s.serie))}${s.pos ? ` <span class="muted">· ${s.pos} de ${s.total}</span>` : ''}</dd></div>` : ''}
                ${s.observacao ? `<div class="fact"><dt>Observação</dt><dd>${escape(s.observacao)}</dd></div>` : ''}
              </dl>

              <div class="cartao__acoes">
                ${!s.confirmado ? enviarHTML(s, 'btn--primary', CFG.whatsappGrupo ? 'Enviar título no grupo' : 'Enviar título pelo WhatsApp') : ''}
                <button class="btn btn--quiet" type="button" data-copiar="${s.i}">${ico.copy} Copiar texto e título</button>
              </div>
              ${!s.confirmado && CFG.whatsappGrupo ? `<p class="cartao__dica">O botão copia a mensagem pronta e abre o ${escape(CFG.destinatario)}: é só colar, ajustar o título se mudou, e enviar.</p>` : ''}

              ${roteiroHTML(s)}
            </div>

            <aside class="cartao__lado">
              <div class="prazo prazo--${sit.chave}">
                <p class="eyebrow">Título final ${s.confirmado ? '' : sit.chave === 'pendente' ? '· pendente' : prazoPassou ? '· prazo encerrado' : '· prazo'}</p>
                ${s.confirmado
                  ? `<p class="prazo__ok">${ico.check} Confirmado</p>`
                  : `<p class="prazo__quando">${escape(cap(fmtLongo(s.prazoData)))}</p>
                     <div class="prazo__clock num" id="relogio" role="timer"></div>
                     <p class="prazo__para">Para o ${escape(CFG.destinatario || 'time de mídia')}${PRAZO.horaLimite && PRAZO.horaLimite !== '23:59' ? `, até ${escape(PRAZO.horaLimite)}` : ''}.</p>`}
              </div>
              ${ui.eu ? calendarioHTML() : ''}
              ${depois.length ? `
                <div class="depois">
                  <p class="eyebrow">${ui.eu ? 'Suas próximas' : 'Na sequência'}</p>
                  <ul>
                    ${depois.map((w) => `
                      <li><button type="button" data-ir="${w.data}">
                        <span class="depois__d num">${fmtDiaMes(w.data)}</span>
                        <span class="depois__t">${escape(w.texto || 'Texto a definir')}${!ui.eu ? ` <i>· ${escape(w.nomePregador)}</i>` : ''}</span>
                      </button></li>`).join('')}
                  </ul>
                </div>` : ''}
            </aside>
          </div>
        </article>
      </div>`;

    host.dataset.data = s.data;
    tickRelogio();
  }

  function tickRelogio() {
    const host = $('#relogio');
    if (!host) return;
    const s = semanas.find((w) => w.data === $('#destaque').dataset.data);
    if (!s) return;
    const diff = s.prazoFim - new Date();
    if (diff <= 0) {
      host.innerHTML = `<p class="prazo__fim">Encerrado · a pregação é ${relativo(s.data)}</p>`;
      return;
    }
    const d = Math.floor(diff / 864e5);
    const h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4);
    const un = (n, l) => `<div><span class="prazo__n">${String(n).padStart(2, '0')}</span><span class="prazo__u">${l}</span></div>`;
    host.innerHTML = d > 0 ? un(d, d === 1 ? 'dia' : 'dias') + un(h, 'horas') + un(m, 'min')
      : un(h, 'horas') + un(m, 'min') + un(Math.floor((diff % 6e4) / 1000), 'seg');
  }

  // Assinatura do calendário: arquivo .ics por pregador, gerado a cada
  // publicação (scripts/gerar-calendarios.js). Assinando uma vez, mudanças
  // na escala chegam sozinhas ao calendário do celular.
  function calendarioHTML() {
    const url = icsUrl(ui.eu);
    return `
      <details class="assinar">
        <summary>${ico.cal} Minhas pregações no calendário</summary>
        <div class="assinar__corpo">
          <p>Cada pregação entra no domingo, e o prazo do título entra na segunda-feira antes. Quando a escala muda, o seu calendário atualiza sozinho.</p>
          <a class="btn btn--ghost" href="${url.replace(/^https?:/, 'webcal:')}">${ico.cal} Assinar no iPhone / Mac / Outlook</a>
          <p class="assinar__g">No <b>Google Agenda</b> (computador): <i>Outras agendas</i> → <i>+</i> → <i>Do URL</i>, e cole o endereço:</p>
          <button class="assinar__url" type="button" data-copiar-txt="${escape(url)}">${ico.copy}<span>${escape(url)}</span></button>
        </div>
      </details>`;
  }

  function icsUrl(p) {
    const base = (CFG.url || location.href.replace(/[#?].*$/, '')).replace(/\/?$/, '/');
    return `${base}ics/${p.id}.ics`;
  }

  /* ======================================================================
     ESCALA — lista agrupada por série
     ==================================================================== */

  function grupos(lista) {
    const out = [];
    for (const s of lista) {
      const serie = s.serie || (s.pregacao ? null : serieDe(s.data));
      const ult = out[out.length - 1];
      if (ult && ult.serie === serie) ult.itens.push(s);
      else out.push({ serie, itens: [s] });
    }
    return out;
  }

  function renderLista() {
    const host = $('#lista');
    const minhas = ui.filtro === 'minhas' && ui.eu;
    let lista = linhaDoTempo;
    if (minhas) lista = lista.filter((s) => s.pessoa === ui.eu);

    const passadas = lista.filter((s) => s.passado);
    const futuras = lista.filter((s) => !s.passado);

    $('#escalaSub').textContent = minhas
      ? `${futuras.length} ${futuras.length === 1 ? 'pregação agendada' : 'pregações agendadas'} para ${ui.eu.nome}`
      : 'Todos os domingos, série por série';

    seriesMostradas = new Set();
    let html = '';
    if (passadas.length) {
      html += `
        <button class="past-toggle" id="verPassado" type="button" aria-expanded="${ui.mostrarPassado}">
          <span class="past-toggle__chev">${ico.chev}</span>
          ${ui.mostrarPassado ? 'Ocultar' : 'Mostrar'} ${passadas.length} ${passadas.length === 1 ? 'pregação anterior' : 'pregações anteriores'}
          <span class="past-toggle__rule"></span>
        </button>`;
      if (ui.mostrarPassado) html += grupos(passadas).map(grupoHTML).join('');
    }

    if (!futuras.length) {
      html += `<div class="empty"><h3>Nada pela frente na escala</h3>
        <p>${minhas ? 'Você não tem pregação agendada por enquanto.' : 'Assim que novas semanas entrarem no Notion, elas aparecem aqui.'}</p></div>`;
    } else {
      html += grupos(futuras).map(grupoHTML).join('');
    }

    host.innerHTML = html;
    if (ui.aberto) {
      const el = $(`.sem[data-data="${ui.aberto}"]`);
      if (el) el.classList.add('is-open');
    }
  }

  function nomeSerie(s) { return s.subtitulo ? `${s.nome} — ${s.subtitulo}` : s.nome; }

  function grupoHTML(g) {
    let cab = '';
    if (g.serie) {
      // Datas e contagem da série inteira, não só da parte visível agora.
      const todas = semanas.filter((w) => w.serie === g.serie);
      const visiveis = g.itens.filter((s) => s.pregacao).length;
      const a = todas.length ? todas[0].data : g.itens[0].data;
      const b = todas.length ? todas[todas.length - 1].data : g.itens[g.itens.length - 1].data;
      const n = todas.length;
      const conta = ui.filtro === 'minhas' && ui.eu
        ? `${visiveis} de ${n} ${n === 1 ? 'domingo' : 'domingos'}`
        : `${n} ${n === 1 ? 'domingo' : 'domingos'}`;
      cab = `
        <div class="grupo__cab">
          <h3>${escape(g.serie.nome)}${g.serie.subtitulo ? ` <span>${escape(g.serie.subtitulo)}</span>` : ''}</h3>
          <p class="num">${fmtDiaMes(a)}${a !== b ? ` – ${fmtDiaMes(b)}` : ''} ${b.slice(0, 4)} · ${conta}</p>
        </div>`;
      const sobre = sobreSerie(g.serie);
      if (sobre && !seriesMostradas.has(g.serie.id)) {
        seriesMostradas.add(g.serie.id);
        cab += serieInfoHTML(g.serie, sobre);
      }
    }
    return `<section class="grupo${g.serie ? '' : ' grupo--solto'}">${cab}${g.itens.map(linhaHTML).join('')}</section>`;
  }

  function quemHTML(s) {
    if (!s.pessoa) return `<span class="quem-pill"><span class="avatar avatar--sm avatar--neutro" aria-hidden="true">${s.nomePregador === 'Pregador convidado' ? '+' : '?'}</span>${escape(s.nomePregador)}</span>`;
    const voce = ui.eu === s.pessoa;
    return `<span class="quem-pill${voce ? ' is-voce' : ''}"><span class="avatar avatar--sm" data-c="${s.pessoa.cor}" aria-hidden="true">${escape(iniciais(s.pessoa.nome))}</span>${escape(s.pessoa.nome)}${voce ? ' <em>você</em>' : ''}</span>`;
  }

  function diaHTML(iso) {
    const d = toDate(iso);
    // O ano fica no cabeçalho da série; aqui ele seria lido como dia ("jan 27").
    return `<div class="sem__dia"><b class="num">${d.getDate()}</b><small>${MES3[d.getMonth()]}</small></div>`;
  }

  function linhaHTML(s) {
    if (s.vazio) {
      return `<div class="sem sem--vazio" data-data="${s.data}">
        <div class="sem__linha">${diaHTML(s.data)}<div class="sem__main"><p class="sem__aviso">Nada agendado neste domingo</p></div></div>
      </div>`;
    }
    if (!s.pregacao) {
      return `<div class="sem sem--aviso" data-data="${s.data}">
        <div class="sem__linha">${diaHTML(s.data)}<div class="sem__main"><p class="sem__aviso">${escape(s.aviso)}</p></div></div>
      </div>`;
    }

    const voce = ui.eu && s.pessoa === ui.eu;
    const prox = proximaDe(null) === s;
    const sit = !s.passado ? situacao(s) : null;
    let badge = '';
    if (sit && (sit.chave === 'confirmado')) badge = `<span class="badge badge--ok">${ico.check}<span>Confirmado</span></span>`;
    else if (sit && (sit.chave === 'hoje' || sit.chave === 'perto')) badge = `<span class="badge badge--next">${ico.clock}<span>${sit.chave === 'hoje' ? 'Prazo hoje' : `Prazo ${relativo(s.prazoData)}`}</span></span>`;
    else if (sit && sit.chave === 'pendente') badge = `<span class="badge badge--pend">Título pendente</span>`;

    const cls = ['sem', s.passado ? 'sem--passado' : '', voce ? 'sem--voce' : '', prox ? 'sem--prox' : ''].filter(Boolean).join(' ');

    return `
      <div class="${cls}" data-data="${s.data}" id="d${s.data}">
        <button class="sem__linha sem__btn" type="button" aria-expanded="false">
          ${diaHTML(s.data)}
          <div class="sem__main">
            <p class="sem__texto">${s.texto ? escape(s.texto) : '<span class="tbd">Texto a definir</span>'}${s.pos ? ` <span class="sem__pos num">${s.pos}/${s.total}</span>` : ''}${roteiroDe(s) && roteiroDe(s).ocasiao ? ` <span class="sem__ocasiao">${escape(roteiroDe(s).ocasiao)}</span>` : ''}</p>
            <p class="sem__titulo">${s.titulo ? `${s.confirmado ? '' : '<span class="sem__sug">sugestão</span> '}${escape(s.titulo)}` : '<span class="tbd">sem título sugerido</span>'}</p>
            <p class="sem__quem-m">${escape(s.nomePregador)}${voce ? ' · você' : ''}</p>
          </div>
          <div class="sem__quem">${quemHTML(s)}</div>
          <div class="sem__aside">${badge}<span class="sem__chev">${ico.chev}</span></div>
        </button>
        <div class="sem__body"><div>${s.passado ? passadoHTML(s) : detalheHTML(s, sit)}</div></div>
      </div>`;
  }

  function detalheHTML(s, sit) {
    return `
      <div class="sem__inner">
        <dl class="sem__fatos">
          <div class="fact"><dt>Quem prega</dt><dd>${escape(s.nomePregador)}</dd></div>
          <div class="fact"><dt>Título final até</dt><dd>${escape(cap(fmtLongo(s.prazoData)))}${sit ? ` <span class="muted">· ${escape(sit.chave === 'confirmado' ? 'confirmado' : sit.chave === 'encerrado' || sit.chave === 'pendente' ? 'prazo encerrado' : relativo(s.prazoData))}</span>` : ''}</dd></div>
          ${s.serie ? `<div class="fact"><dt>Série</dt><dd>${escape(nomeSerie(s.serie))}${s.pos ? ` · ${s.pos} de ${s.total}` : ''}</dd></div>` : ''}
          ${s.observacao ? `<div class="fact fact--largo"><dt>Observação</dt><dd>${escape(s.observacao)}</dd></div>` : ''}
        </dl>
        ${roteiroHTML(s)}
        <div class="sem__acoes">
          ${!s.confirmado ? enviarHTML(s, 'btn--ghost', 'Enviar título') : ''}
          <button class="btn btn--quiet" type="button" data-copiar="${s.i}">${ico.copy} Copiar</button>
          <button class="btn btn--quiet" type="button" data-copiar-link="${s.data}">${ico.link} Link desta semana</button>
        </div>
      </div>`;
  }

  function passadoHTML(s) {
    return `
      <div class="sem__inner">
        <dl class="sem__fatos">
          <div class="fact"><dt>Quem pregou</dt><dd>${escape(s.nomePregador)}</dd></div>
          ${s.serie ? `<div class="fact"><dt>Série</dt><dd>${escape(nomeSerie(s.serie))}${s.pos ? ` · ${s.pos} de ${s.total}` : ''}</dd></div>` : ''}
          ${s.observacao ? `<div class="fact fact--largo"><dt>Observação</dt><dd>${escape(s.observacao)}</dd></div>` : ''}
        </dl>
      </div>`;
  }

  function alternar(data, abrir) {
    const el = $(`.sem[data-data="${data}"]`);
    if (!el || !el.querySelector('.sem__btn')) return;
    const vai = abrir ?? !el.classList.contains('is-open');
    $$('.sem.is-open').forEach((o) => { if (o !== el) { o.classList.remove('is-open'); o.querySelector('.sem__btn').setAttribute('aria-expanded', 'false'); } });
    el.classList.toggle('is-open', vai);
    el.querySelector('.sem__btn').setAttribute('aria-expanded', String(vai));
    ui.aberto = vai ? data : null;
  }

  function irPara(data) {
    const s = semanas.find((w) => w.data === data);
    if (!s) return;
    if (ui.filtro === 'minhas' && s.pessoa !== ui.eu) { ui.filtro = 'todas'; renderFiltro(); }
    if (s.passado && !ui.mostrarPassado) ui.mostrarPassado = true;
    renderLista();
    alternar(data, true);
    const el = $(`.sem[data-data="${data}"]`);
    if (el) el.scrollIntoView({ behavior: prefersMotion() ? 'smooth' : 'auto', block: 'center' });
  }

  /* -- Filtro (Todas | Só as minhas) --------------------------------------- */

  function renderFiltro() {
    $$('.seg button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.filtro === ui.filtro)));
    posicionarPill();
  }

  function posicionarPill() {
    const ativo = $('.seg button[aria-selected="true"]');
    const pill = $('.seg__pill');
    if (!ativo || !pill) return;
    pill.style.width = `${ativo.offsetWidth}px`;
    pill.style.transform = `translateX(${ativo.offsetLeft - 3}px)`;
  }

  /* ======================================================================
     AÇÕES — WhatsApp, copiar
     ==================================================================== */

  // Mensagem para colar no grupo. Já vem com o título sugerido: se ele não
  // mudou, é só enviar; se mudou, o pregador troca antes de enviar.
  function mensagem(s) {
    return [
      `*Pregação de ${fmtLongo(s.data)} (${fmtBarra(s.data)})*${s.pessoa ? ` — ${s.pessoa.nome}` : ''}`,
      `Texto: ${s.texto || 'a definir'}`,
      `Título: ${s.titulo || ''}`,
    ].join('\n');
  }

  function waLink(s) {
    const num = String(CFG.whatsapp || '').replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(mensagem(s))}`;
  }

  // Com grupo configurado: o link abre o grupo e o clique copia a mensagem
  // (link de grupo não aceita texto pronto). Sem grupo: wa.me com o texto.
  function enviarHTML(s, classe, rotulo) {
    const grupo = CFG.whatsappGrupo;
    return `<a class="btn ${classe}" href="${escape(grupo || waLink(s))}" target="_blank" rel="noopener"${grupo ? ` data-enviar="${s.i}"` : ''}>${ico.send} ${escape(rotulo)}</a>`;
  }

  function ocasiaoHTML(s) {
    const r = roteiroDe(s);
    return r && r.ocasiao ? ` · <span class="ocasiao">${escape(r.ocasiao)}</span>` : '';
  }

  /* -- Roteiro: proposição, ênfase e aplicação de cada domingo ------------- */

  let seriesMostradas = new Set();

  function roteiroHTML(s) {
    const r = roteiroDe(s);
    if (!r || !(r.proposicao || r.enfase || r.cosmovisao || r.esfera || r.nota)) return '';
    const sobre = sobreSerie(s.serie);
    const item = (rot, txt) => `<div><dt>${rot}</dt><dd>${escape(txt)}</dd></div>`;
    return `
      <section class="roteiro" aria-label="Roteiro da série para este domingo">
        <div class="roteiro__cab">
          <p class="eyebrow">Roteiro da série</p>
          <p class="roteiro__livre">Sugestões para lapidar no estudo do texto</p>
          ${sobre ? `<button type="button" class="roteiro__serie" data-sobre="${escape(s.serie.id)}">Grande ideia da série</button>` : ''}
        </div>
        ${r.proposicao ? `<blockquote class="roteiro__prop"><span>Proposição</span>${escape(r.proposicao)}</blockquote>` : ''}
        <dl class="roteiro__itens">
          ${r.enfase ? item('Ênfase e Cristo', r.enfase) : ''}
          ${r.cosmovisao ? item('Cosmovisão', r.cosmovisao) : ''}
          ${r.esfera ? item('Esfera para aplicar', r.esfera) : ''}
        </dl>
        ${r.nota ? `<p class="roteiro__nota"><b>Cuidado pastoral${r.ocasiao ? ` · ${escape(r.ocasiao)}` : ''}</b>${escape(r.nota)}</p>` : ''}
      </section>`;
  }

  function serieInfoHTML(serie, sb) {
    return `
      <details class="serie-info" id="sobre-${escape(serie.id)}">
        <summary>Sobre a série${sb.titulo ? ` · <i>${escape(sb.titulo)}</i>` : ''}</summary>
        <div class="serie-info__corpo">
          ${sb.grandeIdeia ? `<blockquote class="roteiro__prop"><span>Grande ideia da série</span>${escape(sb.grandeIdeia)}</blockquote>` : ''}
          <dl class="roteiro__itens">
            ${sb.pergunta ? `<div><dt>A pergunta do livro</dt><dd>${escape(sb.pergunta)}</dd></div>` : ''}
            ${sb.cristo ? `<div><dt>Como pregar Cristo</dt><dd>${escape(sb.cristo)}</dd></div>` : ''}
            ${sb.postura && sb.postura.length ? `<div><dt>Postura escatológica</dt><dd><ul>${sb.postura.map((x) => `<li>${escape(x)}</li>`).join('')}</ul></dd></div>` : ''}
          </dl>
          ${sb.avisos && sb.avisos.length ? `<ul class="serie-info__avisos">${sb.avisos.map((x) => `<li>${escape(x)}</li>`).join('')}</ul>` : ''}
        </div>
      </details>`;
  }

  function abrirSobre(id) {
    let el = document.getElementById(`sobre-${id}`);
    if (!el && ui.filtro === 'minhas') { ui.filtro = 'todas'; renderFiltro(); renderLista(); el = document.getElementById(`sobre-${id}`); }
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ behavior: prefersMotion() ? 'smooth' : 'auto', block: 'start' });
  }

  function resumo(s) {
    return [
      `${cap(fmtLongo(s.data))} · ${s.nomePregador}`,
      `Texto: ${s.texto || 'a definir'}`,
      s.titulo ? `${s.confirmado ? 'Título' : 'Título sugerido'}: ${s.titulo}` : '',
    ].filter(Boolean).join('\n');
  }

  async function copiar(txt, aviso) {
    try {
      await navigator.clipboard.writeText(txt);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (__) {}
      ta.remove();
    }
    toast(aviso);
  }

  let tToast;
  function toast(msg) {
    const el = $('#toast');
    el.innerHTML = `${ico.check}<span>${escape(msg)}</span>`;
    el.classList.add('is-on');
    clearTimeout(tToast);
    tToast = setTimeout(() => el.classList.remove('is-on'), 2200);
  }

  /* ======================================================================
     UTILITÁRIOS
     ==================================================================== */

  function escape(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const prefersMotion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

  let io;
  function observarReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
      return;
    }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.03 });
    $$('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
  }

  function aplicarTema(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('agenda:tema', t); } catch (_) {}
  }

  /* ======================================================================
     LIGAÇÕES E INÍCIO
     ==================================================================== */

  function renderTudo() {
    renderQuem();
    renderDestaque();
    renderFiltro();
    renderLista();
    observarReveal();
  }

  function bind() {
    document.addEventListener('click', (ev) => {
      const t = ev.target;

      const eu = t.closest('[data-eu]');
      if (eu) { escolher(eu.dataset.eu, true); return; }

      const btn = t.closest('.sem__btn');
      if (btn) { alternar(btn.closest('.sem').dataset.data); return; }

      const ir = t.closest('[data-ir]');
      if (ir) { irPara(ir.dataset.ir); return; }

      const env = t.closest('[data-enviar]');
      if (env) {
        // Não impede o link: ele segue abrindo o grupo enquanto a mensagem é copiada.
        const s = semanas[Number(env.dataset.enviar)];
        if (s) copiar(mensagem(s), 'Mensagem copiada: cole no grupo');
        return;
      }

      const sob = t.closest('[data-sobre]');
      if (sob) { abrirSobre(sob.dataset.sobre); return; }

      const cp = t.closest('[data-copiar]');
      if (cp) { const s = semanas[Number(cp.dataset.copiar)]; if (s) copiar(resumo(s), 'Copiado'); return; }

      const cpl = t.closest('[data-copiar-link]');
      if (cpl) {
        copiar(`${location.href.replace(/#.*$/, '')}#${cpl.dataset.copiarLink}`, 'Link copiado');
        return;
      }

      const cpt = t.closest('[data-copiar-txt]');
      if (cpt) { copiar(cpt.dataset.copiarTxt, 'Endereço copiado'); return; }

      if (t.closest('#verPassado')) { ui.mostrarPassado = !ui.mostrarPassado; renderLista(); return; }

      const seg = t.closest('.seg button');
      if (seg) {
        if (seg.dataset.filtro === 'minhas' && !ui.eu) {
          toast('Escolha seu nome primeiro');
          $('.quem').scrollIntoView({ behavior: prefersMotion() ? 'smooth' : 'auto', block: 'center' });
          $('.pessoa') && $('.pessoa').focus({ preventScroll: true });
          return;
        }
        ui.filtro = seg.dataset.filtro;
        renderFiltro();
        renderLista();
        return;
      }

      if (t.closest('#tema')) aplicarTema(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    const head = $('.head');
    addEventListener('scroll', () => head.classList.toggle('is-stuck', scrollY > 8), { passive: true });
    addEventListener('resize', posicionarPill);
    addEventListener('hashchange', lerHash);
  }

  function lerHash() {
    const h = decodeURIComponent(location.hash.replace('#', '')).toLowerCase();
    if (!h) return;
    if (porId.has(h)) { if (ui.eu !== porId.get(h)) escolher(h, false); return; }
    if (/^\d{4}-\d{2}-\d{2}$/.test(h)) setTimeout(() => irPara(h), 200);
  }

  function init() {
    $('#tema').innerHTML = ico.sun + ico.moon;
    const dia = DIAS[toDate(addDias('2026-12-20', -PRAZO.diasAntes)).getDay()]; // dia da semana do prazo (qualquer domingo serve de base)
    $('#prazoRegra').textContent = dia === 'segunda' || dia === 'terça' || dia === 'quarta' || dia === 'quinta' || dia === 'sexta' ? `${dia}-feira` : dia;
    const fonte = $('#fonte');
    if (fonte && ESCALA.fonte) fonte.textContent = `Escala sincronizada de ${ESCALA.fonte}.`;

    // Link pessoal (#thiago) tem prioridade sobre a escolha salva.
    const h = decodeURIComponent(location.hash.replace('#', '')).toLowerCase();
    if (porId.has(h)) {
      ui.eu = porId.get(h);
      try { localStorage.setItem('pregacoes:eu', ui.eu.id); } catch (_) {}
    }

    renderTudo();
    bind();
    setInterval(tickRelogio, 1000);
    if (/^\d{4}-\d{2}-\d{2}$/.test(h)) setTimeout(() => irPara(h), 240);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
