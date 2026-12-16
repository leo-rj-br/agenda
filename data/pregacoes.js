/* =============================================================================
 *  ESCALA DE PREGAÇÕES — configuração
 *  -----------------------------------------------------------------------
 *  Página interna em agenda.comunidademanifesto.com/pregacoes/ — não está
 *  no menu do site nem nos buscadores, mas qualquer pessoa com o link abre.
 *
 *  Este arquivo muda pouco: pregadores, séries e prazo. As semanas em si
 *  (data, texto, título sugerido, pregador) ficam em data/escala.js, que é
 *  gerado a partir do Notion por scripts/sincronizar-notion.js.
 *
 *  Antes de commitar, rode: node scripts/validar-pregacoes.js
 * ========================================================================== */

window.PREGACOES = {
  config: {
    fuso: '-03:00',

    // Prazo para comunicar o título final: quantos dias ANTES do domingo.
    // 6 = segunda-feira da mesma semana. `horaLimite` é até quando vale
    // esse dia (o contador da página usa essa hora).
    prazo: { diasAntes: 6, horaLimite: '23:59' },

    // Onde o título final é comunicado. O botão "Enviar título" copia a
    // mensagem pronta e abre este grupo — o pregador só cola e envia (o
    // WhatsApp não deixa um link preencher mensagem dentro de um grupo).
    // Atenção: quem tiver o convite do grupo consegue entrar nele, e ele
    // fica visível no código desta página.
    whatsappGrupo: 'https://chat.whatsapp.com/LJWDJeAaTuuAw88WLDzh8N',
    destinatario: 'grupo Departamento de Ensino',

    // Sem grupo: número com DDI e DDD, só dígitos (ex.: '5521999998888').
    // Sem os dois, o WhatsApp abre e o pregador escolhe o contato.
    whatsapp: '',

    // Endereço público da página: usado nos links de assinatura do calendário.
    url: 'https://agenda.comunidademanifesto.com/pregacoes/',
  },

  // `nome` tem que ser igual ao que aparece na coluna "Responsável" do
  // Notion. `id` vira o link pessoal: /pregacoes/#thiago
  pregadores: [
    { id: 'leonardo', nome: 'Leonardo' },
    { id: 'nathalia', nome: 'Nathalia' },
    { id: 'thiago',   nome: 'Thiago' },
    { id: 'carol',    nome: 'Carol' },
  ],

  // Cada série vale do domingo `inicio` ao domingo `fim` (inclusive). Sem
  // `fim`, vale até o fim da escala. A posição de cada pregação na série
  // ("3 de 20") é contada sozinha.
  series: [
    { id: 'romanos',    nome: 'Romanos',    inicio: '2026-01-04', fim: '2026-11-15' },
    { id: 'advento-26', nome: 'Advento',    inicio: '2026-11-22', fim: '2026-12-20' },
    { id: 'daniel',     nome: 'Daniel',     subtitulo: 'Um Reino de Outra Natureza',
      inicio: '2027-01-10', fim: '2027-05-30' },
    { id: 'apocalipse', nome: 'Apocalipse', inicio: '2027-06-06' },
  ],
};
