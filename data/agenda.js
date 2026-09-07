/* =============================================================================
 *  AGENDA DE EVENTOS — Comunidade Manifesto
 *  -----------------------------------------------------------------------
 *  Este é o ÚNICO arquivo que precisa ser editado para atualizar a agenda.
 *  Não é preciso mexer em HTML, CSS ou JavaScript.
 *
 *  COMO ADICIONAR UM EVENTO
 *  -------------------------
 *  Acrescente um item em `eventos`, na ordem que preferir — o site ordena
 *  por data sozinho. Só `data` e `categoria` são obrigatórios:
 *
 *      { data: '2026-12-06', categoria: 'ceia', horario: '09:00' }
 *
 *  Sem `titulo`, o site usa o nome da categoria (ex.: "Ceia do Senhor"). Use
 *  `titulo` só quando o evento precisar de um nome próprio:
 *
 *      { data: '2026-09-25', categoria: 'conferencia', horario: '19:00',
 *        titulo: 'Manifesto CONF 26' }
 *
 *  Sem `descricao`, o site usa a `descricaoPadrao` da categoria (ver abaixo)
 *  — então não é preciso repetir o mesmo texto em todo evento de Ceia do
 *  Senhor, por exemplo. Só use `descricao` no evento para um texto diferente
 *  do padrão daquela categoria.
 *
 *  CAMPOS DE CADA EVENTO
 *  -----------------------
 *    data        "AAAA-MM-DD", primeiro dia do evento (obrigatório)
 *    categoria   id de uma categoria da lista abaixo (obrigatório)
 *    fim         "AAAA-MM-DD" — último dia, só em eventos de mais de um dia
 *    titulo      nome próprio do evento, se diferente do nome da categoria
 *    horario     hora de início, "HH:MM" — sem isso o evento entra como um
 *                evento de dia inteiro (sem hora) na agenda e no .ics
 *    horarioFim  hora de término, "HH:MM" (opcional, só com `horario`)
 *    local       onde acontece — sem isso usa `config.localPadrao`
 *    descricao   parágrafo sobre o evento — sem isso usa a descricaoPadrao da categoria
 *    link        inscrição, formulário ou página com mais detalhes
 *
 *  Datas repetidas não são erro: um mesmo dia pode ter mais de um evento
 *  (é o caso de 1º de novembro de 2026, com Ceia do Senhor e Comunhão dos
 *  Santos no mesmo domingo). Dois dias seguidos com horários diferentes
 *  (como a Manifesto CONF 26) entram como dois eventos separados, um por dia.
 *
 *  Antes de commitar, rode: node scripts/validar-agenda.js
 * ========================================================================== */

window.AGENDA = {
  config: {
    igreja: 'Comunidade Manifesto',
    // Fuso dos eventos. Datas e horários são sempre lidos neste fuso, então
    // quem acessar de fora do Brasil recebe um .ics no instante correto.
    fuso: '-03:00',
    // Local padrão dos eventos presenciais — usado quando o evento não
    // define o seu próprio `local`.
    localPadrao: 'Comunidade Manifesto',
  },

  // A cor é só decoração — o nome da categoria aparece sempre por escrito
  // ao lado dela, nunca é a única forma de identificar um evento.
  // `texto` é a cor do texto sobre o fundo `cor` (preta ou branca, a que
  // melhor contrasta). `descricaoPadrao` é o texto usado por todo evento
  // dessa categoria que não define a própria `descricao`.
  categorias: [
    {
      id: 'ceia', nome: 'Ceia do Senhor', cor: '#b8f943', texto: '#111111',
      descricaoPadrao:
        'Um momento especial da igreja reunida para celebrar a obra consumada de Cristo na cruz. Ao repartirmos o pão e o cálice em memória de Jesus, lembramos o Seu sacrifício pelo perdão dos nossos pecados, fortalecemos nossos laços de unidade como um só corpo e renovamos nossa esperança no Seu retorno. É uma celebração de gratidão, comunhão e compromisso comunitário com a Nova Aliança.',
    },
    {
      id: 'comunhao', nome: 'Comunhão dos Santos', cor: '#af10ff', texto: '#ffffff',
      descricaoPadrao:
        'A Comunhão dos Santos é um tempo de celebração, fraternidade e alegria, inspirado nas festas ágapes da igreja do primeiro século. Reunimo-nos ao redor da mesa para comer, conversar, rir, celebrar e desfrutar da companhia uns dos outros, criando espaços intencionais para cultivar amizades e relacionamentos profundos. Mais do que um encontro social, é uma oportunidade de vivermos a beleza de pertencermos uns aos outros em Cristo, fortalecendo os vínculos da comunidade e crescendo juntos em amor e comunhão.',
    },
    {
      id: 'lideres', nome: 'Reunião de Líderes', cor: '#ddd0bf', texto: '#111111',
      descricaoPadrao:
        'Um tempo dedicado àqueles que servem na liderança da Comunidade Manifesto, para buscarmos juntos direção, alinhamento e sabedoria para cuidar bem da igreja. À luz das Escrituras, conversamos sobre os desafios e responsabilidades do ministério, compartilhamos percepções, oramos uns pelos outros e discernimos os próximos passos da comunidade. Um espaço de comunhão, prestação de contas e encorajamento, lembrando que toda liderança cristã existe para servir, cuidar e conduzir o povo de Deus com fidelidade.',
    },
    { id: 'mulheres', nome: 'Reunião de Mulheres', cor: '#f33bb3', texto: '#ffffff' },
    {
      id: 'homens', nome: 'Reunião dos Homens', cor: '#3b47f3', texto: '#ffffff',
      descricaoPadrao:
        'Um tempo dedicado aos homens da Comunidade Manifesto para estarmos juntos, fortalecermos nossa caminhada com Cristo e crescermos uns com os outros. A Reunião dos Homens é uma oportunidade de alinhamento, ensino, comunhão e vulnerabilidade, onde compartilhamos desafios, aprendizados e experiências da vida cristã, buscando encorajar, edificar e desafiar uns aos outros a viver com fidelidade nossa vocação como homens de Deus, dentro de casa, na igreja, no trabalho e na sociedade.',
    },
    {
      id: 'membresia', nome: 'Reunião de Membresia', cor: '#fc7921', texto: '#ffffff',
      descricaoPadrao:
        'Um encontro destinado aos membros da Comunidade Manifesto para conversarmos sobre a vida, a missão e os caminhos da nossa igreja. É um espaço de participação, transparência e comunhão, onde compartilhamos decisões, desafios, projetos e aquilo que temos discernido como comunidade. Buscamos cultivar uma membresia consciente e participativa, entendendo que cada membro é parte do corpo de Cristo e chamado a contribuir para sua edificação e missão.',
    },
    { id: 'financas', nome: 'Seminário Finanças', cor: '#24ba94', texto: '#ffffff' },
    { id: 'novo-estudo', nome: 'Seminário Introdução Novo Estudo', cor: '#23c8e8', texto: '#111111' },
    { id: 'criancas', nome: 'Dia das Crianças', cor: '#fe0000', texto: '#ffffff' },
    { id: 'infantil-online', nome: 'Reunião Dpt. Infantil (Online)', cor: '#832c2b', texto: '#ffffff' },
    { id: 'ordenacao', nome: 'Ordenação Pastoral', cor: '#e0d112', texto: '#111111' },
    { id: 'conferencia', nome: 'Conferência Manifesto', cor: '#0f1343', texto: '#ffffff' },
    {
      id: 'confraternizacao', nome: 'Confraternização', cor: '#1f6f4a', texto: '#ffffff',
      descricaoPadrao:
        'Um tempo para celebrarmos juntos a fidelidade de Deus ao longo de mais um ano e desfrutarmos da alegria de pertencermos uns aos outros. Em meio a comida, conversas, brincadeiras e boas risadas, abrimos espaço para agradecer, recordar aquilo que Deus fez entre nós e fortalecer os vínculos que sustentam nossa vida em comunidade. Uma oportunidade de celebrar não apenas o encerramento de um ciclo, mas a graça de caminharmos juntos como família da fé.',
    },
    {
      id: 'cantata', nome: 'Cantata de Natal', cor: '#c9971b', texto: '#111111',
      descricaoPadrao:
        'Uma celebração do nascimento de Jesus Cristo, reunindo a comunidade para recordar e proclamar a boa notícia do Evangelho: Deus veio ao nosso encontro na pessoa de seu Filho. Por meio da música, da leitura das Escrituras e da adoração, somos conduzidos à história do nascimento de Cristo e convidados a contemplar a beleza da encarnação, o cumprimento das promessas de Deus e a esperança que encontramos em Jesus. Um momento para celebrar, adorar e anunciar que o Salvador nasceu.',
    },
  ],

  eventos: [
    /* -------------------------------------------------------------------
     * 2026 — 2º semestre
     * ---------------------------------------------------------------- */
    { data: '2026-09-06', categoria: 'ceia', horario: '09:00' },
    { data: '2026-09-19', categoria: 'homens', horario: '15:00' },
    { data: '2026-09-25', categoria: 'conferencia', horario: '19:00', titulo: 'Manifesto CONF 26' },
    { data: '2026-09-26', categoria: 'conferencia', horario: '09:00', titulo: 'Manifesto CONF 26' },

    { data: '2026-10-04', categoria: 'ceia', horario: '09:00' },
    { data: '2026-10-24', categoria: 'criancas', horario: '10:00' },

    { data: '2026-11-01', categoria: 'ceia', horario: '09:00' },
    { data: '2026-11-01', categoria: 'comunhao', horario: '09:00', titulo: 'Comunhão dos Santos (Churrasco)' },

    { data: '2026-12-06', categoria: 'ceia', horario: '09:00' },
    { data: '2026-12-13', categoria: 'lideres', horario: '12:00' },
    { data: '2026-12-17', categoria: 'membresia', horario: '19:00' },
    { data: '2026-12-19', categoria: 'confraternizacao', horario: '08:00' },
  ],
};
