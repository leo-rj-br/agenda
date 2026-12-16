#!/usr/bin/env node
/* =============================================================================
 * Gera um calendário (.ics) por pregador em pregacoes/ics/<id>.ics, e um
 * com a escala inteira em pregacoes/ics/escala.ics.
 *
 * Quem assina um desses endereços no celular recebe sozinho cada mudança da
 * escala: cada pregação entra no domingo e o prazo do título entra no dia
 * do prazo (a segunda-feira antes).
 *
 * Roda no workflow de publicação, logo antes de empacotar o site — os
 * arquivos não ficam no repositório (ver .gitignore).
 *
 * Rodar manualmente: node scripts/gerar-calendarios.js
 * ========================================================================== */

'use strict';

const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const DESTINO = path.join(RAIZ, 'pregacoes/ics');

global.window = {};
require(path.join(RAIZ, 'data/pregacoes.js'));
require(path.join(RAIZ, 'data/escala.js'));
require(path.join(RAIZ, 'data/roteiro.js'));
const CONF = global.window.PREGACOES;
const ESCALA = global.window.ESCALA;
const ROTEIRO = global.window.ROTEIRO || { semanas: {} };

const PRAZO = { diasAntes: 6, ...(CONF.config.prazo || {}) };
const URL_PAGINA = (CONF.config.url || '').replace(/\/?$/, '/');

const addDias = (iso, n) => {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return dt.toISOString().slice(0, 10);
};
const zData = (iso) => iso.replace(/-/g, '');
const barra = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/[,;]/g, '\\$&').replace(/\r?\n/g, '\\n');

// Linhas de .ics não podem passar de 75 bytes: as maiores são dobradas.
function dobrar(linha) {
  const bytes = Buffer.from(linha, 'utf8');
  if (bytes.length <= 75) return linha;
  const partes = [];
  let atual = '';
  for (const ch of linha) {
    const limite = partes.length ? 74 : 75;
    if (Buffer.byteLength(atual + ch, 'utf8') > limite) { partes.push(atual); atual = ''; }
    atual += ch;
  }
  partes.push(atual);
  return partes.join('\r\n ');
}

const serieDe = (iso) => (CONF.series || []).find((s) => iso >= s.inicio && (!s.fim || iso <= s.fim));

function eventos(semanas, comPrazo) {
  const agora = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const out = [];
  for (const s of semanas) {
    const serie = serieDe(s.data);
    const r = (ROTEIRO.semanas || {})[s.data] || {};
    const desc = [
      s.titulo ? `${s.confirmado ? 'Título' : 'Título sugerido'}: ${s.titulo}` : '',
      r.proposicao ? `Proposição: ${r.proposicao}` : '',
      serie ? `Série: ${serie.nome}${serie.subtitulo ? ` — ${serie.subtitulo}` : ''}` : '',
      s.observacao || '',
      URL_PAGINA ? `${URL_PAGINA}#${s.data}` : '',
    ].filter(Boolean).join('\n');

    out.push(
      'BEGIN:VEVENT',
      `UID:pregacao-${s.data}@agenda.comunidademanifesto.com`,
      `DTSTAMP:${agora}`,
      `DTSTART;VALUE=DATE:${zData(s.data)}`,
      `DTEND;VALUE=DATE:${zData(addDias(s.data, 1))}`,
      `SUMMARY:${esc(`Pregação: ${s.texto || 'texto a definir'}${comPrazo ? '' : ` (${s.pregador})`}`)}`,
      `DESCRIPTION:${esc(desc)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    );

    if (comPrazo && !s.confirmado) {
      const prazo = addDias(s.data, -PRAZO.diasAntes);
      out.push(
        'BEGIN:VEVENT',
        `UID:prazo-titulo-${s.data}@agenda.comunidademanifesto.com`,
        `DTSTAMP:${agora}`,
        `DTSTART;VALUE=DATE:${zData(prazo)}`,
        `DTEND;VALUE=DATE:${zData(addDias(prazo, 1))}`,
        `SUMMARY:${esc(`Enviar título final — pregação de ${barra(s.data)}`)}`,
        `DESCRIPTION:${esc(`Comunicar no ${CONF.config.destinatario || 'time de mídia'} o título da pregação de ${barra(s.data)} (${s.texto || 'texto a definir'}).${s.titulo ? `\nSugestão: ${s.titulo}` : ''}`)}`,
        'TRANSP:TRANSPARENT',
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc('Enviar o título da pregação')}`,
        'TRIGGER;RELATED=START:PT9H', 'END:VALARM', // 9h do dia do prazo
        'END:VEVENT',
      );
    }
  }
  return out;
}

function calendario(nome, semanas, comPrazo) {
  const linhas = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Comunidade Manifesto//Pregacoes//PT-BR',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(nome)}`, 'X-WR-TIMEZONE:America/Sao_Paulo',
    'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H',
    ...eventos(semanas, comPrazo),
    'END:VCALENDAR',
  ];
  return linhas.map(dobrar).join('\r\n') + '\r\n';
}

fs.mkdirSync(DESTINO, { recursive: true });
const pregacoes = (ESCALA.semanas || []).filter((s) => !s.aviso);

let n = 0;
for (const p of CONF.pregadores || []) {
  const minhas = pregacoes.filter((s) => String(s.pregador).toLowerCase() === p.nome.toLowerCase());
  fs.writeFileSync(path.join(DESTINO, `${p.id}.ics`), calendario(`Minhas pregações · Manifesto`, minhas, true));
  n++;
}
fs.writeFileSync(path.join(DESTINO, 'escala.ics'), calendario('Escala de pregações · Manifesto', pregacoes, false));
console.log(`✓ ${n + 1} calendários gerados em pregacoes/ics/`);
