#!/usr/bin/env node
/* =============================================================================
 * Valida data/pregacoes.js e data/escala.js antes de publicar.
 *
 * Roda a cada push, via .github/workflows/pages.yml. Se falhar, a publicação
 * é BLOQUEADA e a página continua no ar na última versão boa.
 *
 * Rodar manualmente: node scripts/validar-pregacoes.js
 * ========================================================================== */

'use strict';

const path = require('path');

const raiz = path.join(__dirname, '..');
const erros = [];
const avisos = [];

global.window = {};
for (const f of ['data/pregacoes.js', 'data/escala.js']) {
  try {
    require(path.join(raiz, f));
  } catch (e) {
    console.error(`✗ ${f} tem erro de sintaxe — a página de pregações ficaria em branco.\n`);
    console.error(e.message);
    process.exit(1);
  }
}

const CONF = global.window.PREGACOES;
const ESCALA = global.window.ESCALA;
if (!CONF) erros.push('data/pregacoes.js não definiu window.PREGACOES.');
if (!ESCALA) erros.push('data/escala.js não definiu window.ESCALA.');

const reData = /^\d{4}-\d{2}-\d{2}$/;
const ehData = (s) => reData.test(s || '') && !isNaN(new Date(`${s}T12:00:00Z`));
const domingo = (s) => new Date(`${s}T12:00:00Z`).getUTCDay() === 0;

if (CONF) {
  const cfg = CONF.config || {};
  if (!/^[+-]\d{2}:?\d{2}$/.test(cfg.fuso || '')) erros.push(`config.fuso inválido: "${cfg.fuso}"`);
  const prazo = cfg.prazo || {};
  if (!Number.isInteger(prazo.diasAntes) || prazo.diasAntes < 0 || prazo.diasAntes > 13) {
    erros.push('config.prazo.diasAntes deve ser um número inteiro entre 0 e 13.');
  }
  if (prazo.horaLimite && !/^\d{2}:\d{2}$/.test(prazo.horaLimite)) erros.push('config.prazo.horaLimite deve ser "HH:MM".');
  if (cfg.whatsapp && !/^\d{10,15}$/.test(String(cfg.whatsapp))) {
    erros.push('config.whatsapp deve ter só dígitos, com DDI e DDD (ex.: 5521999998888).');
  }

  const ids = new Set();
  for (const p of CONF.pregadores || []) {
    if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) erros.push(`pregador com id inválido: "${p.id}" (use letras minúsculas sem acento).`);
    if (ids.has(p.id)) erros.push(`pregador repetido: "${p.id}"`);
    ids.add(p.id);
    if (!p.nome) erros.push(`pregador "${p.id}" sem nome.`);
  }

  const series = CONF.series || [];
  series.forEach((s, i) => {
    if (!s.nome) erros.push(`série #${i + 1} sem nome.`);
    if (!ehData(s.inicio)) erros.push(`série "${s.nome}": inicio inválido "${s.inicio}".`);
    if (s.fim && !ehData(s.fim)) erros.push(`série "${s.nome}": fim inválido "${s.fim}".`);
    if (s.fim && s.fim < s.inicio) erros.push(`série "${s.nome}": fim antes do início.`);
    const prox = series[i + 1];
    if (prox && (!s.fim || s.fim >= prox.inicio)) erros.push(`séries "${s.nome}" e "${prox.nome}" se sobrepõem (ou estão fora de ordem).`);
  });
}

if (ESCALA && CONF) {
  const nomes = new Set((CONF.pregadores || []).map((p) => p.nome.toLowerCase()));
  const vistas = new Set();
  (ESCALA.semanas || []).forEach((s, i) => {
    const onde = `semana ${s && s.data ? s.data : `#${i + 1}`}`;
    if (!s || !ehData(s.data)) { erros.push(`${onde}: data inválida.`); return; }
    if (!domingo(s.data)) avisos.push(`${onde}: não é um domingo.`);
    if (vistas.has(s.data)) avisos.push(`${onde}: há mais de uma pregação nesta data.`);
    vistas.add(s.data);
    if (s.aviso) return;
    if (!s.pregador) erros.push(`${onde}: sem pregador.`);
    else if (!nomes.has(s.pregador.toLowerCase()) && !/convidad/i.test(s.pregador)) {
      avisos.push(`${onde}: "${s.pregador}" não está em pregadores (data/pregacoes.js) — não terá link pessoal.`);
    }
    if (!s.texto) avisos.push(`${onde}: texto bíblico a definir.`);
  });
}

for (const a of avisos) console.warn(`! ${a}`);
if (erros.length) {
  console.error(`\n✗ ${erros.length} erro(s) — a publicação foi bloqueada:\n`);
  for (const e of erros) console.error(`  • ${e}`);
  process.exit(1);
}
console.log(`✓ Pregações válidas: ${(ESCALA.semanas || []).length} semanas, ${(CONF.pregadores || []).length} pregadores.`);
