/* =============================================================================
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
  fonte: 'Notion · Agenda',
  temConfirmacao: true,
  semanas: [
    { data: '2026-08-23', texto: 'Romanos 12.3-8', titulo: 'Os Dons e o Corpo de Cristo', pregador: 'Leonardo' },
    { data: '2026-08-30', texto: 'Romanos 12.9-21', titulo: 'O amor e as suas manifestações', pregador: 'Nathalia' },
    { data: '2026-09-06', texto: 'Romanos 13.1-7', titulo: 'O Cristão e o Estado', pregador: 'Thiago' },
    { data: '2026-09-13', texto: 'Romanos 13.8-14', titulo: 'A urgência do Amor', pregador: 'Leonardo' },
    { data: '2026-09-20', texto: 'Romanos 14.1-12', titulo: 'Acolhendo os fracos na fé', pregador: 'Convidado' },
    { data: '2026-09-27', texto: 'Romanos 14.13-23', titulo: 'Liberdade e Responsabilidade', pregador: 'Thiago' },
    { data: '2026-10-04', texto: 'Romanos 15.1-6', titulo: 'Seguindo o exemplo de Cristo', pregador: 'Leonardo' },
    { data: '2026-10-11', texto: 'Romanos 15.7-13', titulo: 'Esperança para Judeus, Gentios e o Mundo', pregador: 'Thiago' },
    { data: '2026-10-18', texto: 'Romanos 15.14-21', titulo: 'A ambição Missionária de Paulo', pregador: 'Nathalia' },
    { data: '2026-10-25', texto: 'Romanos 15.22-33', titulo: 'Planos e Orações', pregador: 'Leonardo' },
    { data: '2026-11-01', texto: 'Romanos 16.1-16', titulo: 'Comunidade, afeição e hospitalidade', pregador: 'Nathalia' },
    { data: '2026-11-08', texto: 'Romanos 16.17-20', titulo: 'Cuidado com Falsos Ensinamentos', pregador: 'Thiago' },
    { data: '2026-11-15', texto: 'Romanos 16.21-27', titulo: 'A Doxologia Final: O Evangelho Eterno', pregador: 'Leonardo' },
    { data: '2026-11-22', texto: 'Tito 2.11-14', titulo: 'Dois adventos, uma espera', pregador: 'Carol' },
    { data: '2026-11-29', texto: 'Isaías 9.1-7', titulo: 'Esperança: luz para quem anda nas trevas', pregador: 'Thiago' },
    { data: '2026-12-06', texto: 'Lucas 3.1-18', titulo: 'Preparo: preparai o caminho', pregador: 'Leonardo' },
    { data: '2026-12-13', texto: 'Lucas 1.39-56', titulo: 'Alegria: o Deus que exalta os humildes', pregador: 'Nathalia' },
    { data: '2026-12-20', texto: 'Mateus 1.18-25', titulo: 'Deus entre os homens', pregador: 'Thiago', confirmado: true },
    { data: '2027-01-10', texto: 'Daniel 1.1-2', titulo: 'O Senhor Entregou', pregador: 'Leonardo' },
    { data: '2027-01-17', texto: 'Daniel 1.3-21', titulo: 'Novo Nome, Mesmo Deus', pregador: 'Carol' },
    { data: '2027-01-24', texto: 'Daniel 2.1-30', titulo: 'Há um Deus no Céu', pregador: 'Thiago' },
    { data: '2027-01-31', texto: 'Daniel 2.31-49', titulo: 'A Pedra que Enche a Terra', pregador: 'Leonardo' },
    { data: '2027-02-07', aviso: 'Sem culto — Domingo de Carnaval' },
    { data: '2027-02-14', texto: 'Daniel 3.1-18', titulo: 'E, Se Não…', pregador: 'Nathalia' },
    { data: '2027-02-21', texto: 'Daniel 3.19-30', titulo: 'O Quarto Homem no Fogo', pregador: 'Thiago' },
    { data: '2027-02-28', texto: 'Daniel 4.1-27', titulo: 'O Céu Governa', pregador: 'Leonardo' },
    { data: '2027-03-07', texto: 'Daniel 4.28-37', titulo: 'Da Grama ao Trono', pregador: 'Carol' },
    { data: '2027-03-14', texto: 'Daniel 5.1-31', titulo: 'Pesado na Balança', pregador: 'Thiago' },
    { data: '2027-03-21', texto: 'Daniel 6.1-18', titulo: 'Entregue à Morte', pregador: 'Leonardo' },
    { data: '2027-03-28', texto: 'Daniel 6.19-28', titulo: 'Ao Amanhecer', pregador: 'Nathalia' },
    { data: '2027-04-04', texto: 'Daniel 7.1-14', titulo: 'Um como Filho do Homem', pregador: 'Thiago' },
    { data: '2027-04-11', texto: 'Daniel 7.15-28', titulo: 'Os Santos Receberão o Reino', pregador: 'Leonardo' },
    { data: '2027-04-18', texto: 'Daniel 8.1-27', titulo: 'Até Quando?', pregador: 'Carol' },
    { data: '2027-04-25', texto: 'Daniel 9.1-19', titulo: 'Se Deus Já Prometeu, Por que Orar?', pregador: 'Thiago' },
    { data: '2027-05-02', texto: 'Daniel 9.20-27', titulo: 'As Setenta Semanas', pregador: 'Leonardo' },
    { data: '2027-05-09', texto: 'Daniel 10.1–11.1', titulo: 'A Guerra por Trás da Guerra', pregador: 'Nathalia' },
    { data: '2027-05-16', texto: 'Daniel 11.2-35', titulo: 'A História Escrita de Antemão', pregador: 'Thiago' },
    { data: '2027-05-23', texto: 'Daniel 11.36–12.3', titulo: 'O Rei Final e a Ressurreição', pregador: 'Leonardo' },
    { data: '2027-05-30', texto: 'Daniel 12.4-13', titulo: 'Descansarás e Te Levantarás', pregador: 'Carol' },
    { data: '2027-06-06', texto: 'Apocalipse 1', titulo: 'Início da série em Apocalipse (a definir)', pregador: 'Thiago' },
  ],
};
