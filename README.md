# Agenda · Comunidade Manifesto

Site da agenda de eventos da igreja — `agenda.comunidademanifesto.com`.

Ceia do Senhor, reuniões, seminários, conferências: o próximo evento fica sempre em
destaque no topo, com contagem regressiva. Abaixo, os eventos podem ser vistos como
**agenda** (lista cronológica, a visão que abre por padrão) ou como **calendário** —
a grade do mês inteiro, com navegação entre meses. Clicar em qualquer dia com evento
abre o detalhe: categoria, horário, local, descrição e o botão para adicionar à
agenda pessoal.

Site irmão do [calendário do estudo](https://estudo.comunidademanifesto.com), com o
mesmo sistema visual e a mesma filosofia — mas em domínio e repositório próprios,
porque a agenda é para todos os membros e tem outro ritmo (eventos espalhados, às
vezes de mais de um dia), enquanto o estudo é semanal e aberto a quem quiser assistir.

---

## Como atualizar o site

**Só existe um arquivo para editar: [`data/agenda.js`](data/agenda.js).** Não é
preciso mexer em HTML, CSS ou JavaScript.

**Antes de commitar, sempre rode:**

```bash
node scripts/validar-agenda.js
```

### Como adicionar um evento

Acrescente um item em `eventos`, na ordem que preferir — o site ordena por data
sozinho. Só `data` e `categoria` são obrigatórios:

```js
{ data: '2026-12-06', categoria: 'ceia' }
```

Sem `titulo`, o site usa o nome da categoria (ex.: "Ceia do Senhor"). Um evento de
mais de um dia usa `fim`:

```js
{ data: '2026-09-25', fim: '2026-09-26', categoria: 'conferencia',
  titulo: 'Conferência Manifesto 2026' }
```

Um mesmo dia pode ter mais de um evento — basta repetir a data em dois itens.

| Campo | Obrigatório | Descrição |
|---|---|---|
| `data` | sim | `"AAAA-MM-DD"`, primeiro dia do evento |
| `categoria` | sim | id de uma categoria da lista `categorias` |
| `fim` | — | `"AAAA-MM-DD"` — último dia, só em eventos de mais de um dia |
| `titulo` | — | nome próprio, se diferente do nome da categoria |
| `horario` | — | hora de início, `"HH:MM"` — sem isso o evento entra como **dia inteiro** |
| `horarioFim` | — | hora de término, `"HH:MM"` (só faz sentido com `horario`) |
| `local` | — | onde acontece — sem isso usa `config.localPadrao` |
| `descricao` | — | parágrafo curto sobre o evento |
| `link` | — | inscrição, formulário ou página com mais detalhes |

### Categorias e cores

As doze categorias de `categorias` — e as cores de cada uma — vieram do calendário
impresso 2026 da igreja, para manter a mesma associação visual que os membros já
conhecem. A cor é sempre decorativa: o nome da categoria aparece por escrito ao lado
dela, então a cor nunca é a única forma de saber do que se trata. Para trocar a cor
de uma categoria ou criar uma nova, edite ou acrescente um item ali — `cor` é o fundo
e `texto` é a cor da letra sobre esse fundo (preto `#111111` ou branco `#ffffff`, o
que melhor contrasta).

### Começar um ano novo

Não é preciso "virar o ano" em lugar nenhum: basta continuar acrescentando eventos em
`eventos` com a data certa. A navegação por mês do calendário e a agenda em lista
funcionam para qualquer ano, passado ou futuro.

---

## O que o site faz

- **Próximo evento em destaque**, com contagem regressiva e botão para adicionar à agenda
- **Agenda** em lista cronológica (visão padrão), agrupada por mês, com os eventos
  anteriores recolhidos a um clique
- **Calendário do mês inteiro** — não só os dias de evento — com navegação entre
  meses; clicar em qualquer dia com evento abre o detalhe
- **Filtro por categoria** e busca por evento, categoria, data ou local
- **"Adicionar à agenda"** — baixa um `.ics`; eventos sem `horario` entram como
  evento de dia inteiro, do jeito que o Google Agenda, Apple e Outlook esperam
- **Link direto para uma data**: `agenda.comunidademanifesto.com/#2026-09-06`
- Tema claro e escuro, com a preferência do sistema respeitada e memorizada
- Navegação por teclado e `prefers-reduced-motion` respeitado

---

## Escala de pregações (página interna)

`agenda.comunidademanifesto.com/pregacoes/` — para quem prega. Não aparece no menu
do site nem nos buscadores (`noindex`), mas **não tem senha**: quem tiver o link
abre. Compartilhe só com os pregadores.

O que a página resolve: cada pregador vê **o texto** do domingo (fixo), **o título
sugerido** (livre para mudar) e **o prazo** para comunicar o título final ao time de
mídia — a segunda-feira antes da pregação.

- **Quem é você?** — cada pregador escolhe o próprio nome uma vez (fica salvo no
  celular). Também dá para mandar o link pessoal: `…/pregacoes/#thiago`
- **Destaque** — a próxima pregação (a sua, se escolheu seu nome): texto, título
  sugerido, série e posição ("3 de 20") e contagem regressiva do prazo
- **Enviar título no grupo** — copia a mensagem pronta (data, texto e o título
  sugerido, para ajustar se mudou) e abre o grupo **Departamento de Ensino** no
  WhatsApp: o pregador só cola e envia. Link de grupo não aceita texto pronto, por
  isso a mensagem vai pela área de transferência. O convite do grupo fica em
  `config.whatsappGrupo` — quem tiver o link da página consegue vê-lo
- **Roteiro da série** — em cada domingo que tiver roteiro: proposição, ênfase e
  Cristo, cosmovisão, esfera para aplicar e cuidados pastorais das datas especiais
  (Ramos, Páscoa, Dia das Mães, Pentecostes). No topo da série, **Sobre a série**:
  grande ideia, a pergunta do livro, como pregar Cristo e a postura escatológica.
  Tudo como sugestão para lapidar no estudo, igual ao título
- **Minhas pregações no calendário** — assinatura `.ics` por pregador: cada pregação
  entra no domingo e o prazo do título entra na segunda, com lembrete às 9h. Muda a
  escala, muda o calendário, sem baixar nada de novo
- **Escala** completa agrupada por série, filtro "Só as minhas", pregações anteriores
  recolhidas, domingos sem culto e **domingos sem nada agendado** à mostra (para buraco
  na escala não passar despercebido). Link direto para uma semana: `…/pregacoes/#2027-01-24`

### De onde vêm os dados

O **Notion continua sendo o lugar de editar** a escala (base "Agenda"). O script
[`scripts/sincronizar-notion.js`](scripts/sincronizar-notion.js) copia de lá para
[`data/escala.js`](data/escala.js) só o que importa aos pregadores:

- entram as linhas com `Tipo` = Pregação; reuniões e estudos ficam de fora
- `Responsável` = Evento (ou vazio) vira aviso de domingo sem pregação ("Sem culto — Carnaval")
- `Rm 8.18-25` vira `Romanos 8.18-25`; `Lucas 3:1-18` vira `Lucas 3.1-18`
- `ADVENTO MSG 1 | ESPERANÇA: LUZ…` vira `Esperança: luz…` — o nome da série já aparece no site
- entram os últimos 120 dias e tudo que vem pela frente

Duas colunas da base "Agenda" existem só por causa do site (não renomeie — o script procura por estes nomes):

| Coluna | Tipo | O que muda no site |
|---|---|---|
| `Título confirmado` | Caixa de seleção | marcada: a semana mostra "Confirmado" e sai o botão de enviar; desmarcada depois do prazo: "Título pendente" |
| `Observação` | Texto | nota curta na semana — "Ceia do Senhor", "culto de batismo" |

O roteiro fica em [`data/roteiro.js`](data/roteiro.js), por data, e muda uma vez por
série: o de Daniel veio do documento "Série expositiva em Daniel — 2027". A bibliografia
e a escolha dos comentários ficaram de fora de propósito.

Pregadores, séries e prazo ficam em [`data/pregacoes.js`](data/pregacoes.js) (muda pouco):
nova série = um item em `series`; novo pregador = um item em `pregadores` (o `nome`
igual ao do `Responsável` no Notion). Ali também fica o número de WhatsApp de destino
(`whatsapp`) — vazio, o WhatsApp abre e o pregador escolhe o contato ou o grupo.

### Ligar a sincronização automática (uma vez só)

1. Em [notion.so/profile/integrations](https://www.notion.so/profile/integrations),
   criar uma integração **interna** (só leitura basta) e copiar o token.
2. No Notion, abrir a base **Agenda** → `•••` → *Conexões* → adicionar a integração.
3. No GitHub: *Settings → Secrets and variables → Actions → New repository secret*,
   nome `NOTION_TOKEN`, valor = o token.

Pronto: o workflow [`sincronizar-pregacoes.yml`](.github/workflows/sincronizar-pregacoes.yml)
roda de hora em hora; se algo mudou no Notion, salva `data/escala.js` e publica de novo.
Para sincronizar na hora: aba *Actions* → *Sincronizar pregações do Notion* → *Run workflow*.
Sem o segredo, o workflow roda e não faz nada — a escala fica como está no repositório.

Para rodar localmente: `NOTION_TOKEN=… node scripts/sincronizar-notion.js`, depois
`node scripts/validar-pregacoes.js`.

---

## Estrutura

```
index.html               página única
data/agenda.js           ← o conteúdo (o único arquivo a editar)
assets/css/app.css       sistema visual (mesmos tokens do site do estudo)
assets/css/agenda.css    componentes próprios da agenda: grade do mês, etiquetas de categoria
assets/css/fonts.css     @font-face das fontes locais
assets/fonts/            Inter e Newsreader (OFL 1.1)
assets/img/              logotipos em SVG (marca e selo da igreja) e os cartões sociais (og.jpg da agenda, og-pregacoes.jpg da escala)
assets/js/agenda.js      interface
scripts/validar-agenda.js  validação que roda antes de cada publicação

pregacoes/index.html     escala de pregações (interna)
data/pregacoes.js        pregadores, séries e prazo
data/escala.js           as semanas — gerado do Notion
data/roteiro.js          proposição e ênfase de cada domingo, por série
assets/css/pregacoes.css · assets/js/pregacoes.js
scripts/sincronizar-notion.js  Notion → data/escala.js
scripts/validar-pregacoes.js   validação antes de publicar
scripts/gerar-calendarios.js   .ics por pregador (gerado na publicação)
CNAME                    domínio para o GitHub Pages
```

Sem build, sem dependências, sem CDN externo — fontes são servidas pelo próprio
site, então nada quebra se um serviço de terceiros sair do ar. Este repositório é
autocontido: não depende do repositório do estudo em tempo de execução (os arquivos
de design foram copiados, não referenciados), então os dois sites podem evoluir e
ser publicados de forma independente.

---

## Publicar e a rede de segurança

O site é publicado pelo workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml),
a cada push na `main`. Nessa ordem:

1. Roda `node scripts/validar-agenda.js` e `node scripts/validar-pregacoes.js`
2. Gera os calendários `.ics` dos pregadores
3. Só se tudo passar, publica no GitHub Pages

**Se a validação falhar, a publicação não acontece — o site continua no ar na
última versão que passou.**

**Configuração (uma vez só):**

1. Em *Settings → Pages → Build and deployment → Source*, selecionar
   **"GitHub Actions"** — não "Deploy from a branch".
2. No provedor de DNS do domínio `comunidademanifesto.com`, criar um registro
   **CNAME** de `agenda` para `leo-rj-br.github.io` (mesmo padrão já usado para o
   `estudo`).
3. Em *Settings → Pages → Custom domain*, informar `agenda.comunidademanifesto.com`
   e aguardar a verificação do DNS (o arquivo `CNAME` na raiz do repositório já
   está com esse valor).

### Rodar localmente

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```
