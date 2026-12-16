#!/usr/bin/env node
/* =============================================================================
 * Gera data/escala.js a partir da base "Agenda" do Notion.
 *
 * O Notion continua sendo o lugar onde a escala é editada; este script só
 * copia para o site o que interessa aos pregadores: as pregações (data,
 * texto, título sugerido, pregador) e os domingos sem culto. Reuniões e
 * estudos ficam de fora.
 *
 * Uso:
 *   NOTION_TOKEN=secret_xxx node scripts/sincronizar-notion.js
 *   node scripts/sincronizar-notion.js --json linhas.json   (sem Notion: lê
 *        um JSON com as linhas já normalizadas — útil para testar)
 *
 * Roda sozinho pelo workflow .github/workflows/sincronizar-pregacoes.yml,
 * se o segredo NOTION_TOKEN estiver configurado no repositório.
 *
 * Colunas lidas no Notion (os nomes têm que ser exatamente estes):
 *   Data, Tema (título), Texto Bíblico, Responsável, Tipo
 * Colunas opcionais — se existirem, também são lidas:
 *   Título confirmado (caixa de seleção), Observação (texto)
 * ========================================================================== */

'use strict';

const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const SAIDA = path.join(RAIZ, 'data/escala.js');

// IDs da base "Agenda" do Notion (workspace da Comunidade Manifesto).
const NOTION_DATABASE = process.env.NOTION_DATABASE || '2d40c65d726580938a8ec8988984f923';
const NOTION_DATA_SOURCE = process.env.NOTION_DATA_SOURCE || '2d40c65d-7265-8187-aa26-000b1c27414b';

// Quanto do passado entra no site (o resto continua só no Notion).
const DIAS_DE_HISTORICO = 120;

/* -- Livros: abreviação → nome por extenso -------------------------------- */

const LIVROS = {
  gn: 'Gênesis', ex: 'Êxodo', êx: 'Êxodo', lv: 'Levítico', nm: 'Números', dt: 'Deuteronômio',
  js: 'Josué', jz: 'Juízes', rt: 'Rute', '1sm': '1 Samuel', '2sm': '2 Samuel',
  '1rs': '1 Reis', '2rs': '2 Reis', '1cr': '1 Crônicas', '2cr': '2 Crônicas', ed: 'Esdras',
  ne: 'Neemias', et: 'Ester', jó: 'Jó', sl: 'Salmos', pv: 'Provérbios', ec: 'Eclesiastes',
  ct: 'Cânticos', is: 'Isaías', jr: 'Jeremias', lm: 'Lamentações', ez: 'Ezequiel',
  dn: 'Daniel', os: 'Oseias', jl: 'Joel', am: 'Amós', ob: 'Obadias', jn: 'Jonas',
  mq: 'Miqueias', na: 'Naum', hc: 'Habacuque', sf: 'Sofonias', ag: 'Ageu', zc: 'Zacarias',
  ml: 'Malaquias', mt: 'Mateus', mc: 'Marcos', lc: 'Lucas', jo: 'João', at: 'Atos',
  rm: 'Romanos', '1co': '1 Coríntios', '2co': '2 Coríntios', gl: 'Gálatas', ef: 'Efésios',
  fp: 'Filipenses', cl: 'Colossenses', '1ts': '1 Tessalonicenses', '2ts': '2 Tessalonicenses',
  '1tm': '1 Timóteo', '2tm': '2 Timóteo', tt: 'Tito', fm: 'Filemom', hb: 'Hebreus',
  tg: 'Tiago', '1pe': '1 Pedro', '2pe': '2 Pedro', '1jo': '1 João', '2jo': '2 João',
  '3jo': '3 João', jd: 'Judas', ap: 'Apocalipse',
};

// "Rm. 16.21-27" → "Romanos 16.21-27"; "Lucas 3:1-18" → "Lucas 3.1-18".
function normalizarTexto(t) {
  let s = String(t || '').trim().replace(/\s+/g, ' ');
  if (!s) return '';
  s = s.replace(/^(\d?\s?[A-Za-zÀ-ú]{1,3})\.?\s+(?=\d)/, (m, abrev) => {
    const nome = LIVROS[abrev.replace(/\s/g, '').toLowerCase()];
    return nome ? `${nome} ` : m;
  });
  return s.replace(/(\d)\s*:\s*(\d)/g, '$1.$2');
}

/* -- Títulos -------------------------------------------------------------- */

// Palavras que continuam com maiúscula quando um título TODO EM CAIXA ALTA
// é convertido para caixa normal.
const NOMES_PROPRIOS = ['Deus', 'Cristo', 'Jesus', 'Senhor', 'Espírito', 'Israel', 'Igreja',
  'Pai', 'Filho', 'Reino', 'Natal', 'Páscoa', 'Advento', 'Babilônia', 'Jerusalém', 'Emanuel'];
const PROPRIOS = new Map(NOMES_PROPRIOS.map((p) => [p.toLocaleLowerCase('pt-BR'), p]));

function caixaNormal(s) {
  const baixo = s.toLocaleLowerCase('pt-BR');
  let r = baixo.replace(/[\p{L}]+/gu, (w) => PROPRIOS.get(w) || w);
  r = r.charAt(0).toLocaleUpperCase('pt-BR') + r.slice(1);
  return r;
}

// "ADVENTO MSG 1 | ESPERANÇA: LUZ PARA QUEM ANDA NAS TREVAS"
//   → "Esperança: luz para quem anda nas trevas"
// O prefixo antes de " | " é o nome da série, que o site já mostra.
function normalizarTitulo(t) {
  let s = String(t || '').trim().replace(/\s+/g, ' ');
  if (s.includes(' | ')) s = s.split(' | ').slice(1).join(' | ').trim();
  if (s && !/\p{Ll}/u.test(s)) s = caixaNormal(s);
  return s.replace(/\.$/, '');
}

/* -- Linhas do Notion → semanas do site ----------------------------------- */

// Recebe linhas já normalizadas:
//   { data, tema, texto, responsavel, tipo, confirmado?, observacao? }
function paraSemanas(linhas) {
  const semanas = [];
  for (const l of linhas) {
    if (!l.data) continue;
    const data = l.data.slice(0, 10);
    const tipo = String(l.tipo || '');
    if (/reuni|estudo/i.test(tipo)) continue;

    const texto = normalizarTexto(l.texto);
    const responsavel = String(l.responsavel || '').trim();
    const tema = String(l.tema || '').trim();

    // Domingo sem pregação: feriado, carnaval, evento especial.
    const semPregador = !responsavel || /^(evento|reunião)$/i.test(responsavel);
    if (semPregador) {
      const aviso = tema || texto || 'Sem pregação';
      semanas.push({ data, aviso: /\p{Ll}/u.test(aviso) ? aviso : caixaNormal(aviso) });
      continue;
    }

    // Às vezes a passagem foi escrita no Tema ("Isaías 62") e o Texto
    // Bíblico ficou vazio. Sem passagem nenhuma, a semana entra "a definir".
    let passagem = /\d/.test(texto) ? texto : '';
    let titulo = normalizarTitulo(tema);
    if (!passagem && /^\d?\s?\p{L}+\.?\s+\d/u.test(tema)) {
      passagem = normalizarTexto(tema);
      titulo = '';
    }

    semanas.push(limpar({
      data,
      texto: passagem,
      titulo,
      pregador: responsavel,
      confirmado: l.confirmado,
      observacao: l.observacao,
    }));
  }
  semanas.sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : 0));
  return semanas;
}

function limpar(o) {
  const r = {};
  for (const [k, v] of Object.entries(o)) {
    // `confirmado: false` é o padrão: não precisa ocupar espaço no arquivo.
    if (v === undefined || v === null || v === '' || v === false) continue;
    r[k] = typeof v === 'string' ? v.trim() : v;
  }
  return r;
}

/* -- Escrita do arquivo --------------------------------------------------- */

function js(v) {
  return `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function linhaSemana(s) {
  const campos = Object.entries(s).map(([k, v]) => `${k}: ${typeof v === 'boolean' ? v : js(v)}`);
  return `    { ${campos.join(', ')} },`;
}

function escrever(semanas, temConfirmacao, fonte) {
  const conteudo = `/* =============================================================================
 *  ESCALA DE PREGAÇÕES — as semanas
 *  -----------------------------------------------------------------------
 *  GERADO a partir do Notion por scripts/sincronizar-notion.js. Se a
 *  sincronização automática estiver ligada, edite a escala no Notion —
 *  mudanças feitas aqui à mão são substituídas na próxima sincronização.
 *
 *  Cada semana:
 *    data         "AAAA-MM-DD" — o domingo
 *    texto        a passagem (fixa)
 *    titulo       título sugerido — o pregador pode alterar
 *    pregador     nome igual ao de data/pregacoes.js (ou "Convidado")
 *    confirmado   true quando o título final já foi comunicado
 *    observacao   nota curta (Ceia, batismo, culto especial…)
 *    aviso        no lugar de tudo acima: domingo sem pregação
 * ========================================================================== */

window.ESCALA = {
  fonte: ${js(fonte)},
  temConfirmacao: ${temConfirmacao},
  semanas: [
${semanas.map(linhaSemana).join('\n')}
  ],
};
`;
  const antes = fs.existsSync(SAIDA) ? fs.readFileSync(SAIDA, 'utf8') : '';
  if (antes === conteudo) {
    console.log('✓ data/escala.js já estava atualizado — nada mudou.');
    return false;
  }
  fs.writeFileSync(SAIDA, conteudo);
  console.log(`✓ data/escala.js atualizado: ${semanas.length} semanas.`);
  return true;
}

/* -- Notion --------------------------------------------------------------- */

const texto = (rt) => (rt || []).map((t) => t.plain_text).join('');

function linhaDoNotion(page) {
  const p = page.properties || {};
  const prop = (nome) => p[nome];
  const conf = prop('Título confirmado');
  const obs = prop('Observação');
  return {
    data: prop('Data') && prop('Data').date ? prop('Data').date.start : null,
    tema: prop('Tema') ? texto(prop('Tema').title) : '',
    texto: prop('Texto Bíblico') ? texto(prop('Texto Bíblico').rich_text) : '',
    responsavel: prop('Responsável') && prop('Responsável').select ? prop('Responsável').select.name : '',
    tipo: prop('Tipo') && prop('Tipo').select ? prop('Tipo').select.name : '',
    confirmado: conf && conf.type === 'checkbox' ? conf.checkbox : undefined,
    observacao: obs && obs.type === 'rich_text' ? texto(obs.rich_text) : undefined,
  };
}

async function consultar(url, versao, corpo, token) {
  const r = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': versao,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(corpo),
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(`Notion respondeu ${r.status}: ${json.message || r.statusText}`);
    err.status = r.status;
    throw err;
  }
  return json;
}

async function buscarNotion(token, desde) {
  const base = {
    filter: { property: 'Data', date: { on_or_after: desde } },
    sorts: [{ property: 'Data', direction: 'ascending' }],
    page_size: 100,
  };
  // API atual (fontes de dados); se não der, a API anterior (bases).
  const rotas = [
    [`https://api.notion.com/v1/data_sources/${NOTION_DATA_SOURCE}/query`, '2025-09-03'],
    [`https://api.notion.com/v1/databases/${NOTION_DATABASE}/query`, '2022-06-28'],
  ];
  let ultimoErro;
  for (const [url, versao] of rotas) {
    try {
      const paginas = [];
      let cursor;
      do {
        const res = await consultar(url, versao, cursor ? { ...base, start_cursor: cursor } : base, token);
        paginas.push(...res.results);
        cursor = res.has_more ? res.next_cursor : null;
      } while (cursor);
      return paginas;
    } catch (e) {
      ultimoErro = e;
      if (e.status === 401) break; // token errado: não adianta tentar a outra rota
    }
  }
  throw ultimoErro;
}

/* -- Principal ------------------------------------------------------------ */

function hojeMenos(dias) {
  const d = new Date(Date.now() - 3 * 3600e3 - dias * 864e5); // fuso de Brasília
  return d.toISOString().slice(0, 10);
}

async function main() {
  const desde = hojeMenos(DIAS_DE_HISTORICO);
  const i = process.argv.indexOf('--json');
  let linhas;
  let fonte = 'Notion · Agenda';

  if (i !== -1) {
    linhas = JSON.parse(fs.readFileSync(process.argv[i + 1], 'utf8'));
    linhas = linhas.filter((l) => l.data && l.data.slice(0, 10) >= desde);
  } else {
    const token = process.env.NOTION_TOKEN;
    if (!token) {
      console.log('NOTION_TOKEN não definido — sincronização ignorada (o site continua com a escala atual).');
      return;
    }
    const paginas = await buscarNotion(token, desde);
    linhas = paginas.map(linhaDoNotion);
  }

  const semanas = paraSemanas(linhas);
  if (!semanas.length) {
    console.error('✗ Nenhuma semana encontrada — data/escala.js NÃO foi alterado.');
    process.exit(1);
  }
  const temConfirmacao = linhas.some((l) => typeof l.confirmado === 'boolean');
  escrever(semanas, temConfirmacao, fonte);
}

if (require.main === module) {
  main().catch((e) => { console.error(`✗ ${e.message}`); process.exit(1); });
}

module.exports = { normalizarTexto, normalizarTitulo, paraSemanas, linhaDoNotion };
