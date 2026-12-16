/* =============================================================================
 *  ROTEIRO DAS SÉRIES — o que cada domingo quer dizer
 *  -----------------------------------------------------------------------
 *  Proposição, ênfase e aplicação de cada texto, para quem vai pregar
 *  estudar já sabendo o lugar do seu domingo na série. Tudo aqui é
 *  sugestão para lapidar no estudo do texto — como o título.
 *
 *  Fonte: documento "Série expositiva em Daniel — 2027".
 *
 *  `series` usa o mesmo id de data/pregacoes.js. `semanas` usa a data do
 *  domingo. Todos os campos são opcionais:
 *    ocasiao      data especial ("Páscoa")
 *    proposicao   a ideia central do sermão, numa frase
 *    enfase       ênfase do texto e o caminho até Cristo
 *    cosmovisao   o fio de aplicação da série
 *    esfera       onde aplicar no fim do sermão
 *    nota         cuidado pastoral para esse domingo
 *
 *  Antes de commitar, rode: node scripts/validar-pregacoes.js
 * ========================================================================== */

window.ROTEIRO = {
  series: {
    daniel: {
      titulo: 'Um Reino de Outra Natureza: Cosmovisão, Cultura e Esperança',
      grandeIdeia:
        'O Deus Altíssimo governa os reinos dos homens e dará o reino eterno ao Filho do Homem e aos seus santos; por isso o seu povo pode viver fiel, sábio e esperançoso no exílio.',
      pergunta:
        'Como viver fiel a Deus num mundo que o rejeita, quando o reino parece tão distante? A resposta de Daniel: o Altíssimo governa os reinos dos homens (4.17, 25, 32), e o reino final pertence ao Filho do Homem e aos seus santos (7.13-14, 27).',
      cristo:
        'Evite o moralismo “ouse ser como Daniel”. Daniel é modelo, mas poucos alcançam o seu padrão; precisamos daquele que é maior que Daniel e viveu perfeitamente a vida no exílio por nós. Os caminhos mais firmes no texto: cumprimento profético (2.44-45; 7.13-14; 9.24-26), tipologia de livramento da morte (3 e 6), o tema do Reino e o “já e ainda não”.',
      postura: [
        'Pré-milenismo histórico e pós-tribulacionismo, na linha de Ladd.',
        'Os quatro reinos são Babilônia, Medo-Pérsia, Grécia e Roma. A pedra é o Reino de Cristo, inaugurado na primeira vinda e consumado na segunda.',
        'O “chifre pequeno” do cap. 8 é Antíoco IV Epifânio, histórico. O do cap. 7 e o rei de 11.36-45 apontam para o anticristo final (2Ts 2.3-4; 1Jo 2.18), de quem Antíoco é um “ensaio”.',
        'A igreja passa pela grande tribulação (7.21-22; 12.1; Mt 24.21, 29-31), sustentada pela promessa da ressurreição.',
        'Sem datas, mapas de jornal ou sensacionalismo. Daniel foi dado para gerar fidelidade, não curiosidade (12.8-9, 13).',
      ],
      avisos: [
        'A esfera indicada em cada domingo é um caminho de aplicação no fim do sermão, não o tema do sermão: o ponto principal continua sendo o do texto.',
        'As frases bíblicas entre aspas são aproximadas. Confira a redação exata na NAA antes de usar em títulos, slides e artes.',
      ],
    },
  },

  semanas: {
    '2027-01-10': {
      proposicao: 'Mesmo na derrota, Deus está no controle, cumprindo a sua palavra e plantando o seu povo na Babilônia.',
      enfase: 'Sermão panorâmico. Lv 26, 2Rs 20.17-18 e Jr 29.4-7: o exílio é disciplina e missão. Apresente a estrutura, a grande ideia e o título da série.',
      cosmovisao: '“Não do mundo, mas no mundo”. O exílio é disciplina de Deus (“o Senhor entregou”) e também o lugar do testemunho (Jo 17.15). Apresente os dois polos: o gueto pietista e a fé horizontal.',
      esfera: 'Visão geral: fé de segunda a sábado',
    },
    '2027-01-17': {
      proposicao: 'Deus sustenta e dá sabedoria aos que decidem ser fiéis numa cultura que quer redefini-los.',
      enfase: 'Os nomes trocados e a mesa do rei. O verbo-chave é “Deus deu” (v. 9, 17). Fiéis sem fugir da cidade. Jesus, o exilado fiel que não se contaminou.',
      cosmovisao: 'Imersos na cultura, sem ser moldados por ela. Não existe educação neutra, e a Babilônia queria apagar a identidade dos jovens. Amar a Deus “de todo o teu entendimento” (Mc 12.30). Daniel pediu com respeito (v. 8) e Deus deu graça (v. 9).',
      esfera: 'Escola, faculdade e ciência',
    },
    '2027-01-24': {
      proposicao: 'Quando a sabedoria humana chega ao limite, o Deus do céu revela os mistérios a quem o busca.',
      enfase: 'A crise na corte, a oração em comunidade (v. 17-18), o louvor (v. 20-23) e a humildade de Daniel (v. 27-30). Billy Humphrey: autoridade espiritual não nasce de autopromoção.',
      cosmovisao: 'Caráter na crise: ousadia temerosa (v. 14-16), intercessão mútua (v. 17-18) e gratidão (v. 19-23).',
      esfera: 'Vida pública e trabalho sob pressão',
    },
    '2027-01-31': {
      proposicao: 'Todos os reinos humanos passam; o reino que Deus levanta em Cristo esmaga os reinos e permanece para sempre.',
      enfase: 'A estátua de quatro metais e a pedra “não cortada por mãos” (v. 34, 44-45). Lc 20.17-18. Reino já inaugurado, ainda não consumado.',
      cosmovisao: '“Um reino de outra natureza”. O herói é o Rei de Daniel, não Daniel. A apologética é ofensiva: a Bíblia expõe a falência das outras cosmovisões (2Co 10.4-5). Daniel serve bem em governos diferentes.',
      esfera: 'Política e ordem criacional',
    },
    '2027-02-14': {
      proposicao: 'Deus é digno de adoração exclusiva, mesmo quando não nos livra.',
      enfase: 'A imagem de ouro e a pressão da multidão. “Se não” (v. 18) é fé que não negocia com resultados. A idolatria brasileira de hoje: sucesso, aprovação, segurança.',
      cosmovisao: 'Mundanismo é o panteão do coração: Deus mais os meus sonhos. O custo da integridade.',
      esfera: 'Idolatrias brasileiras: sucesso, segurança, aprovação',
    },
    '2027-02-21': {
      proposicao: 'Deus não nos poupa de toda fornalha, mas entra nela conosco e nos tira de lá.',
      enfase: 'O “quarto homem” (v. 25) e Is 43.2. Só as cordas queimaram. Cristo, Emanuel, que passou pelo fogo do juízo por nós.',
      cosmovisao: 'O foco está no Deus em quem eles creem, e não no quanto eles creem (fé objetiva). Presença restauradora. A graça comum faz até ímpios honrarem o povo íntegro (v. 28-30).',
      esfera: 'Arte e cultura, a partir da Queda',
    },
    '2027-02-28': {
      proposicao: 'Deus confronta o orgulho para que reconheçamos que o Altíssimo governa e nos arrependamos.',
      enfase: 'A árvore cortada, o aviso de Daniel com compaixão (v. 19, 27). O testemunho do próprio rei aos povos (v. 1-3): a linha melódica de Helm.',
      cosmovisao: 'O confronto de dois reis. A soberba precede a ruína. A soberba disfarçada no culto à autoestima.',
      esfera: 'Educação dos filhos e cultura da autoestima',
    },
    '2027-03-07': {
      proposicao: 'Deus humilha o soberbo e restaura quem levanta os olhos ao céu.',
      enfase: '“Não é esta a grande Babilônia que eu edifiquei?” (v. 30) e a virada “levantei os olhos ao céu” (v. 34). A graça alcança o inimigo do povo de Deus. Fp 2.5-11: o Rei que se humilhou.',
      cosmovisao: 'Há esperança para o quebrantado: o toco e as raízes ficam (v. 15, 26). Foram quase 40 anos de testemunho de Daniel até o rei se converter. Só Deus converte.',
      esfera: 'Evangelismo paciente e redenção',
    },
    '2027-03-14': {
      proposicao: 'Deus julga quem trata o sagrado com desprezo e se recusa a aprender com a história.',
      enfase: 'Os utensílios do templo na festa (v. 2-4). “Tu sabias tudo isso” (v. 22). Contraste com o cap. 4. Quem nos livra de ser achados em falta? A justiça de Cristo imputada.',
      cosmovisao: '“Olhos no eterno” (título alternativo para o domingo). Três contrastes: prazeres contra desprendimento (v. 1-2, 17), ignorar a história contra aprender com ela (v. 18-22), irreverência contra temor (v. 23-28).',
      esfera: 'Ética, dinheiro e prazer',
    },
    '2027-03-21': {
      ocasiao: 'Domingo de Ramos',
      proposicao: 'Deus honra o servo íntegro que ora em secreto, mesmo quando isso o leva à cova.',
      enfase: 'Inimigos sem acusação, exceto a lei do seu Deus (v. 5). Janelas abertas para Jerusalém (v. 10). Pedra e selo (v. 17) apontam para a semana da cruz.',
      cosmovisao: 'Engajamento cultural (v. 1-9) e desafio ao testemunho (v. 10-18). A oração de Daniel não mudou com o decreto.',
      esfera: 'Trabalho e integridade profissional',
      nota: 'Daniel 6 na Semana Santa: mantenha a tipologia sob controle. Daniel não morre, então o paralelo é de livramento, e a ressurreição de Jesus é o cumprimento maior, não uma alegoria do texto.',
    },
    '2027-03-28': {
      ocasiao: 'Páscoa',
      proposicao: 'Deus livra da morte o seu servo, e nisso anuncia o seu reino a todas as nações.',
      enfase: 'O rei corre ao túmulo de madrugada (v. 19). Daniel sai “sem nenhum dano” (v. 23). O decreto de Dario (v. 26-27). Jesus, entregue e ressuscitado. Sermão evangelístico.',
      cosmovisao: '“Desceu à cova e subiu”. Dario confia na máquina administrativa para não sofrer dano (v. 2); em Daniel “nenhum dano” se achou, porque crera (v. 23).',
      esfera: 'Evangelho na Páscoa: o Deus que livra da morte',
      nota: 'Daniel 6 na Páscoa: Daniel não morre, então o paralelo é de livramento, e a ressurreição de Jesus é o cumprimento maior, não uma alegoria do texto.',
    },
    '2027-04-04': {
      proposicao: 'Por trás das feras da história está o trono do Ancião de Dias, que dá todo domínio ao Filho do Homem.',
      enfase: 'Mudança de gênero: explique o apocalíptico. As quatro feras = os metais do cap. 2. Mt 26.64; Mt 28.18; Ap 1.13-18. Jesus usou este título mais que qualquer outro.',
      cosmovisao: 'O apocalíptico é como uma pintura impressionista: deve ser visto de longe, pelo todo, e não pelos detalhes.',
      esfera: 'Como ler as notícias sem medo',
      nota: 'Transição para o apocalíptico: reserve 5 a 7 minutos do sermão para ensinar como ler visões — símbolos interpretados pelo próprio texto, paralelismo progressivo e o objetivo pastoral (fidelidade, não curiosidade).',
    },
    '2027-04-11': {
      proposicao: 'O Altíssimo permite que o seu povo seja provado pelo poder do mal, mas garante que o reino será dos santos.',
      enfase: 'O chifre pequeno faz guerra aos santos (v. 21, 25) até o juízo (v. 22, 26). Tempo, tempos e metade. 2Ts 2. Pós-tribulacionismo pastoral: perseverança.',
      cosmovisao: 'Aflito, mas esperançoso. Confiança em meio à neblina.',
      esfera: 'Instabilidade do país e da vida',
    },
    '2027-04-18': {
      proposicao: 'Deus estabelece os limites do mal e sustenta o seu povo enquanto espera a purificação prometida.',
      enfase: 'Carneiro (Medo-Pérsia) e bode (Grécia), v. 20-21. Antíoco IV Epifânio como ensaio do anticristo. “Até quando?” (v. 13). Daniel adoece e volta ao trabalho do rei (v. 27): esperar sem parar de servir (Duguid).',
      cosmovisao: 'Serviço enquanto espera: Daniel adoece e volta ao trabalho do rei (8.27).',
      esfera: 'Trabalho como vocação',
    },
    '2027-04-25': {
      proposicao: 'As promessas de Deus não nos tornam passivos; elas nos levam à confissão e à oração apoiadas só na sua misericórdia.',
      enfase: 'Daniel lê Jeremias (Jr 25.11; 29.10) e ora. “Não por nossas justiças, mas por tuas misericórdias” (v. 18). Modelo de oração para a igreja.',
      cosmovisao: 'Daniel aprende com a história do seu povo; Belsazar não aprendeu (5.22).',
      esfera: 'Oração pela cidade e pela nação',
    },
    '2027-05-02': {
      proposicao: 'Deus responde à oração com um plano maior que o retorno do exílio: o Ungido que faz expiação e traz justiça eterna.',
      enfase: 'Foque no v. 24 (seis propósitos) e no Ungido “morto” (v. 26). Mostre as leituras com honestidade, sem gráficos de datas. Mt 24.15 aponta para o “ainda não”.',
      cosmovisao: 'Os setenta “setes” levam Daniel a olhar além do retorno de Ciro, para a libertação do pecado pelo Messias.',
      esfera: 'Esperança além da política',
    },
    '2027-05-09': {
      ocasiao: 'Dia das Mães',
      proposicao: 'Deus ouve desde o primeiro dia e fortalece os seus amados para enfrentar uma batalha que é espiritual.',
      enfase: 'O homem vestido de linho (v. 5-6; cf. Ap 1.13-16). Príncipes da Pérsia e da Grécia (v. 13, 20). “Muito amado” (v. 11, 19). Ef 6.10-18. Fale de oração e jejum com ordem bíblica.',
      cosmovisao: 'Frágeis guerreiros em oração, que assistem à vitória de Cristo. Nossa única arma de ataque é a Palavra.',
      esfera: 'Guerra espiritual com ordem bíblica',
      nota: 'Dn 10 não fala de mães. Faça a homenagem fora do sermão, ou use a oração perseverante (10.12) como ponte breve, sem forçar o texto.',
    },
    '2027-05-16': {
      ocasiao: 'Pentecostes',
      proposicao: 'Deus governa até os detalhes da história, e o povo que conhece o seu Deus se esforça e age.',
      enfase: 'Não explique cada rei; mostre o mapa geral (Pérsia, Alexandre, Ptolomeus e Selêucidas, Antíoco). O centro é v. 32-35: “o povo que conhece o seu Deus” e os sábios que ensinam e caem para serem purificados. Ligue ao Espírito que capacita o testemunho.',
      cosmovisao: 'Perseverança e purificação: os sábios caem para serem refinados (11.35).',
      esfera: 'Igreja perseguida e missão',
      nota: 'Pentecostes: Dn 11.32-35 permite falar do Espírito que sustenta o testemunho do povo que “conhece o seu Deus”.',
    },
    '2027-05-23': {
      proposicao: 'O último tirano se exalta, mas Deus protege os inscritos no livro e os levantará para a vida eterna.',
      enfase: 'De Antíoco ao anticristo final (2Ts 2.4). Miguel e o tempo de angústia (12.1; Mt 24.21). A ressurreição mais explícita do AT (12.2). “Os sábios resplandecerão” (12.3): missão.',
      cosmovisao: 'Antíoco como tipo do anticristo final; a tribulação de 12.1 é a de Mt 24.21. A apostasia é prevista (2Ts 2.3).',
      esfera: 'Discernimento contra o sensacionalismo',
    },
    '2027-05-30': {
      proposicao: 'Deus não nos dá todas as respostas sobre o fim, mas nos dá uma herança certa e uma tarefa até lá.',
      enfase: '“Até quando?” (v. 6) e “Vai, Daniel” (v. 9, 13). 1.290 e 1.335 dias sem especulação. Termine como o livro termina: fidelidade até o fim, descanso e ressurreição (Jo 11.25). Encerramento da série com Ceia.',
      cosmovisao: '“Enfim, chegamos”: descanso e herança. A Consumação como pilar da cosmovisão.',
      esfera: 'Missão até o fim e esperança da nova criação',
    },
  },
};
