---
name: META Modular
description: Engenharia modular de alto padrão apresentada em registro noturno, com ouro usinado como única voz de ação.
colors:
  gold-primary: "#c5a880"
  gold-light: "#dfc8a5"
  gold-dark: "#9d7d54"
  night-base: "#0a0d13"
  night-raised: "#0f141d"
  night-card: "#141b26"
  night-card-hover: "#1a2332"
  paper-base: "#faf8f5"
  paper-raised: "#f3efe9"
  paper-card: "#ffffff"
  paper-card-hover: "#fdfcfb"
  ink: "#121824"
  ink-muted: "#4b5563"
  ink-subtle: "#6b7280"
  on-night: "#ffffff"
  on-night-subtle: "#cbd5e1"
  on-night-muted: "#94a3b8"
  alert: "#b91c1c"
  whatsapp: "#25d366"
typography:
  display:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "clamp(2.6rem, 5.5vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.5px"
  headline:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "clamp(2rem, 3.8vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.5px"
  title:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "clamp(1.25rem, 2.3vw, 1.85rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.5px"
  card-title:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "normal"
  metric:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "2.2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "normal"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1rem, 1.3vw, 1.15rem)"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  body-small:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "2px"
  nav:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "2px"
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "18px"
  lg: "24px"
  xl: "40px"
  section-gutter: "24px"
  section-rhythm: "100px"
components:
  button-primary:
    backgroundColor: "{colors.gold-primary}"
    textColor: "#0b0f14"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.gold-light}"
    textColor: "#0b0f14"
    rounded: "{rounded.sm}"
    padding: "14px 28px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.gold-light}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "14px 28px"
  button-header-cta:
    backgroundColor: "transparent"
    textColor: "#f3ece0"
    typography: "{typography.nav}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  card-paper:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "26px 24px"
  card-night:
    backgroundColor: "{colors.night-card}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.md}"
    padding: "32px 26px"
  input-field:
    backgroundColor: "#fafaf8"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "13px 16px"
    width: "100%"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-night-muted}"
    typography: "{typography.nav}"
    padding: "8px 0"
---

# Design System: META Modular

## Overview

**Creative North Star: "Engenharia ao Anoitecer"**

A peça é fabricada com precisão de máquina e vista pela primeira vez na luz quente do fim da tarde no litoral catarinense. Essa é a tensão que organiza o sistema: rigor industrial nos detalhes, atmosfera contemplativa no conjunto. O escuro quase-preto (`night-base`, `#0a0d13`) é o ambiente padrão, e o ouro não é ornamento aplicado por cima — é metal usinado, com gradiente de três paradas que lê como superfície torneada em vez de tinta dourada.

O sistema trabalha em dois registros que se alternam deliberadamente. No **registro noturno** acontece a emoção e a prova: o hero, o processo, os depoimentos, o FAQ. No **registro papel** (`paper-base`, `#faf8f5` — branco quente, nunca branco puro de interface) acontece a informação que exige leitura sustentada: sobre, serviços, equipe, contato. A alternância não é variação de fundo, é mudança de modo de atenção, e é invariante.

A tipografia carrega o alto padrão sem declará-lo: Cinzel, uma romana capitular de inscrição, para tudo que é título ou número; Plus Jakarta Sans para tudo que é lido de verdade. A romana só funciona em pesos altos e trechos curtos — é por isso que ela nunca desce ao corpo de texto. O movimento é perceptível e generoso, nunca brusco: cards sobem, o ouro ganha brilho, nada pisca.

**Key Characteristics:**
- Registro noturno padrão (`#0a0d13`), com registro papel quente (`#faf8f5`) alternando por seção
- Ouro usinado em gradiente de três paradas (`#dfc8a5 → #c5a880 → #9d7d54`), reservado para ação e ênfase
- Pareamento romana capitular + sans geométrica: Cinzel para títulos e números, Plus Jakarta Sans para leitura
- Labels em caixa alta com `letter-spacing: 2px` como assinatura recorrente
- Profundidade conquistada por estado: plano em repouso, elevação tátil na intenção
- Fotografia arquitetônica em escala larga, escurecida (`brightness(0.62) contrast(1.1)`) para o texto sobreviver por cima
- Cantos suavemente curvos (8/14/20px), nunca quadrados, nunca pílula — exceto no CTA do header

**Anti-referências** (derivadas dos princípios de produto, não confirmadas diretamente): imobiliária de luxo genérica — serifa dourada sobre mármore, ornamento sem substância técnica; e estética de pré-moldado barato — container marítimo, catálogo de habitação popular. O sistema precisa ler como engenharia de precisão que por acaso é bonita, não como luxo decorado.

## Colors

Uma paleta de voz única: um só acento — ouro metálico — sobre dois neutros profundos (noite e papel quente). Não há cor secundária nem terciária, e inventar uma quebraria o sistema.

### Primary

- **Ouro Usinado** (`gold-primary`): o acento único do sistema. Marca ação e ênfase — fundo de CTA, accent do h1, ícones de estado ativo, borda de card em foco. É também a origem de todas as bordas do sistema, aplicadas em alpha baixo.
- **Ouro Polido** (`gold-light`): o lado iluminado do gradiente. Texto de ênfase sobre fundo noturno (o subtítulo do hero), rótulo de botão fantasma, e o topo de qualquer superfície metálica.
- **Ouro Oxidado** (`gold-dark`): o lado sombreado do gradiente. Único ouro legível como texto sobre o registro papel — links no card de contato, borda de campo em foco. Sobre papel, os dois ouros mais claros falham em contraste.

O gradiente metálico (`135deg`, `gold-light → gold-primary → gold-dark`) é a forma canônica do acento em superfícies de ação. Ouro chapado é a exceção, não o padrão.

### Neutral

- **Noite** (`night-base`): o ambiente padrão. Fundo do hero, do processo, dos depoimentos, do FAQ e do rodapé.
- **Noite Elevada** (`night-raised`): segunda camada do registro noturno, para blocos aninhados dentro de seções escuras.
- **Carta Noturna** (`night-card`) e seu estado de hover (`night-card-hover`): superfícies de card sobre fundo noturno. A diferença entre os dois é o que torna o hover perceptível no escuro, onde sombra preta não aparece.
- **Papel Quente** (`paper-base`): o registro de leitura. Branco creme, deliberadamente fora do branco de interface.
- **Papel Dobrado** (`paper-raised`): separador tonal dentro do registro claro.
- **Carta Branca** (`paper-card`) e `paper-card-hover`: cards sobre papel. Aqui o branco puro é correto — é o que destaca o card do fundo creme.
- **Tinta** (`ink`), **Tinta Média** (`ink-muted`), **Tinta Clara** (`ink-subtle`): hierarquia de texto no registro papel — título, corpo, metadado.
- **Branco**, **Névoa** (`on-night-subtle`), **Névoa Fria** (`on-night-muted`): a mesma hierarquia no registro noturno. A névoa fria puxa para azul-cinza, o que mantém o texto secundário distante do ouro e evita competição.
- **Alerta** (`alert`): único vermelho do sistema. Marca indisponibilidade (sábado fechado) e erro de formulário. Nada mais.

### Named Rules

**A Regra da Voz Única.** O ouro aparece em no máximo 10% de qualquer tela e sempre como ação ou ênfase: CTA, accent do h1, estado ativo, um destaque por bloco. Bordas, divisores e ícones estruturais usam neutros ou ouro em alpha ≤ 0.2 — nunca ouro cheio. A raridade é o que dá valor ao metal; quando ele está em toda borda, ícone e label ao mesmo tempo, deixa de significar ação e passa a ser textura.

**A Regra do Ouro Legível.** Sobre o registro papel, ouro como texto só em `gold-dark`. `gold-primary` e `gold-light` existem para fundos, gradientes e bordas — como texto sobre papel eles reprovam em contraste.

**A Regra da Borda Fantasma.** Toda borda do sistema é ouro em alpha baixo, não cinza: `rgba(197, 168, 128, 0.2)` sobre noite, `rgba(197, 168, 128, 0.3)` sobre papel. É isso que mantém a unidade entre os dois registros sem gastar a voz do acento.

## Typography

**Display Font:** Cinzel (fallback Georgia, serif)
**Body Font:** Plus Jakarta Sans (fallback system-ui, -apple-system, sans-serif)

**Character:** Cinzel é uma romana capitular derivada de inscrição em pedra — só existe em caixa alta e só convence em pesos 500–800 e em trechos curtos. Plus Jakarta Sans é uma geométrica contemporânea de contraforma aberta, que aguenta parágrafo longo e caixa alta espaçada com igual competência. O par cria a tensão central do sistema: permanência monumental nos títulos, clareza de engenharia no texto.

### Hierarchy

- **Display** (800, `clamp(2.6rem, 5.5vw, 4.4rem)`, lh 1.1): exclusivo do h1 do hero, um por página. Leva `text-shadow: 0 4px 20px rgba(0, 0, 0, 0.6)` porque assenta sobre fotografia. Abaixo de 600px trava em `2.2rem`.
- **Headline** (700, `clamp(2rem, 3.8vw, 3rem)`, lh 1.2): título de seção. Sempre precedido por um label em caixa alta.
- **Title** (500, `clamp(1.25rem, 2.3vw, 1.85rem)`, lh 1.3): subtítulo do hero, em `gold-light`. Único lugar onde Cinzel aparece em peso médio.
- **Card Title** (700, `1.15rem`, lh 1.25): nome em card de equipe, serviço ou projeto.
- **Metric** (800, `2.2rem`, lh 1): números de estatística e numeração de etapa do processo. Cinzel em número é a assinatura mais forte do sistema.
- **Body** (400, `clamp(1rem, 1.3vw, 1.15rem)`, lh 1.7): corpo de texto, limitado a 640–680px de medida. A altura de linha generosa é o que torna o registro papel confortável.
- **Body Small** (400, `0.85rem`, lh 1.45): metadado, legenda, item de horário.
- **Label** (700, `0.82rem`, `letter-spacing: 2px`, caixa alta): o "eyebrow" acima de cada título de seção. Elemento de ritmo mais repetido do sistema.
- **Nav** (600, `0.78rem`, `letter-spacing: 2px`, caixa alta): link de navegação e rótulo de botão.

### Named Rules

**A Regra da Romana Curta.** Cinzel nunca desce ao corpo de texto nem passa de duas linhas. Ela é para título, número e rótulo monumental; em parágrafo, a caixa alta de inscrição destrói a legibilidade que o registro papel existe para oferecer.

**A Regra do Label Precursor.** Todo título de seção é antecedido por um label em caixa alta com `letter-spacing: 2px`. O par label + headline é a unidade de abertura de seção, nunca um headline sozinho.

**A Regra da Medida.** Texto corrido não passa de 680px de largura, independentemente do container. Em `1240px` de container, isso significa que o texto ocupa pouco mais da metade — e esse ar é intencional.

## Layout

Container único de `1240px` com `24px` de respiro lateral, centralizado. O hero abre para `1440px` porque a fotografia precisa da escala; nenhum outro bloco rompe o container.

O ritmo vertical é de `100px` acima e abaixo em toda seção (`110px` numa, e `80px 0 30px` no rodapé). É um ritmo deliberadamente uniforme: a variação de atenção vem da alternância de registro, não da variação de espaçamento.

As grades são declaradas em frações explícitas, não em auto-fit, e cada uma carrega sua própria intenção de leitura: diferenciais em `repeat(6, 1fr)` com gap de `22px`; serviços e equipe em `repeat(4, 1fr)` com `24px`; processo em `repeat(5, 1fr)` com `20px`; depoimentos em `repeat(3, 1fr)` com `28px`; sobre em `1fr 1fr` com `60px`; contato em `1fr 1.2fr` com `50px`; destaque em `1fr 1.6fr` com `24px`; rodapé em `1.5fr 1fr 1fr 1.3fr` com `40px`. Gaps ficam entre `18px` e `28px` em grade de cards e abrem para `40–60px` quando a grade separa blocos de conteúdo distintos.

**Responsivo em três degraus**, todos por `max-width`:

- **1100px** — as grades largas colapsam para 3 colunas (diferenciais, processo), 2 colunas (equipe, rodapé) ou 1 (destaque). Primeiro degrau, puramente de densidade.
- **1024px** — o degrau estrutural: a navegação central desaparece e o hamburguer assume a gaveta lateral; o indicador de scroll sai; a barra de estatísticas vira 2 colunas; sobre, contato e depoimentos viram coluna única; serviços vira 2 colunas.
- **600px** — tudo vira coluna única. O display trava em `2.2rem`, o subtítulo em `1.15rem`, a altura do header cai para `76px`, o logo para `42px`, e os divisores verticais da barra de estatísticas viram divisores horizontais. O tooltip do WhatsApp é removido em vez de adaptado.

### Named Rules

**A Regra do Ritmo Alternado.** Seções alternam registro noturno e papel na ordem implementada: hero (noite) → sobre (papel) → serviços (papel) → processo (noite) → equipe (papel) → depoimentos (noite) → contato (papel) → FAQ (noite) → rodapé (noite). A alternância cria respiro e separa registros de atenção — emoção e prova no escuro, informação e trabalho no claro. Uma seção nova herda o registro do seu modo de leitura, não da sua posição.

**A Regra do Divisor Que Vira.** Divisor vertical entre itens de uma linha vira divisor horizontal quando a linha vira coluna. Nunca desaparece sem substituto.

## Elevation & Depth

Superfícies são **planas em repouso e elevam-se na intenção**. A profundidade neste sistema é resposta a estado, não decoração: nada paira sem motivo, e todo card em repouso assenta no fundo com apenas a sombra ambiente mínima (`shadow-sm`). O que acontece no hover é generoso e perceptível — o card sobe `6` a `8px`, a sombra aprofunda para `shadow-lg`, e a borda fantasma acende para ouro cheio. Essa é a parte tátil do sistema: o componente responde com confiança, não com um piscar.

A distinção decisiva é **por registro**, e é onde a implementação atual tem um defeito real. No registro papel, sombra preta funciona — é o que separa a carta branca do papel creme. No registro noturno, sombra preta sobre `#0a0d13` é invisível: o card de depoimento declara `0 10px 25px rgba(0,0,0,0.3)` e o olho não percebe nada. No escuro, a profundidade precisa vir de **camada tonal** (`night-card` sobre `night-base`, subindo para `night-card-hover`) e de **brilho dourado** (`0 15px 35px rgba(197, 168, 128, 0.15)`), que é exatamente o que o hover desse mesmo card já faz corretamente. O estado de repouso é que ficou devendo.

### Shadow Vocabulary

- **Ambiente** (`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06)`): repouso de card no registro papel. Quase imperceptível por intenção.
- **Flutuante** (`box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1)`): bloco que se apresenta como peça distinta em repouso — o wrapper do formulário de contato.
- **Elevado** (`box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18)`): hover de card no registro papel. O par com `translateY(-8px)`.
- **Brilho Dourado** (`box-shadow: 0 10px 30px rgba(197, 168, 128, 0.25)`): repouso do CTA primário. A única sombra colorida de repouso, e o que faz o botão ler como metal aquecido.
- **Brilho Intenso** (`box-shadow: 0 14px 35px rgba(197, 168, 128, 0.4)`): hover do CTA primário, acompanhado de `filter: brightness(1.06)`.
- **Dossel do Header** (`box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5)`): aparece só quando o header entra em estado `scrolled`.

### Named Rules

**A Regra da Profundidade Ganha.** Nenhuma superfície tem elevação em repouso além da ambiente. Sombra forte é resposta a hover, foco ou estado fixo — nunca estado inicial. A exceção é o CTA primário, cujo brilho dourado de repouso é parte da sua identidade como metal.

**A Regra da Sombra Sem Efeito.** No registro noturno, profundidade vem de camada tonal e de brilho dourado, nunca de sombra preta. Sombra preta sobre `#0a0d13` é custo de renderização sem retorno visual.

## Shapes

O vocabulário de forma é de **curvatura suave e consistente**, sem nenhum canto reto e sem nenhuma pílula em superfície de conteúdo. Três degraus em uso: `8px` para elementos de controle e cards densos (botão, campo, card de diferencial, tooltip), `14px` para a carta padrão (serviço, equipe, depoimento, item de FAQ, formulário), `20px` para blocos de maior área. `9999px` é exceção reservada: o CTA do header e o botão flutuante do WhatsApp (círculo perfeito de `60px`), ambos elementos de navegação persistente que precisam se distinguir do conteúdo.

A borda de 1px é estrutural, não decorativa: define todo card, todo campo e todo bloco, sempre em ouro de alpha baixo. Cards de imagem usam `overflow: hidden` para que a foto respeite o raio e para permitir o zoom interno no hover (`scale(1.05–1.08)`) sem romper a moldura.

### Named Rules

**A Regra dos Três Raios.** `8px` controla, `14px` carrega, `20px` abriga. Um quarto valor no meio da escala dilui a distinção; se um elemento novo não cabe em nenhum dos três, o problema é a classificação dele, não a escala.

**A Regra da Pílula Reservada.** `rounded.full` só em elemento de navegação persistente. Card, campo ou botão dentro do conteúdo nunca é pílula.

## Components

### Buttons

- **Shape:** curvatura de controle (`8px`), exceto o CTA do header, que é pílula (`9999px`).
- **Primary (`btn-gold`):** gradiente metálico de fundo, texto em quase-preto (`#0b0f14`) — nunca branco sobre ouro —, `14px 28px`, caixa alta, `letter-spacing: 1px`, peso 600, com brilho dourado em repouso.
- **Hover:** `translateY(-2px)` + brilho intenso + `brightness(1.06)`. O botão aquece, não muda de cor.
- **Outline (`btn-outline-gold`):** fundo transparente, borda de 1px em ouro cheio, rótulo em `gold-light`. No hover, preenche com `rgba(197, 168, 128, 0.12)` e sobe `2px`. É o par secundário do hero.
- **Dark (`btn-dark`):** fundo noturno com borda fantasma, para ação sobre registro papel. A borda vira ouro cheio no hover.
- **Header CTA:** pílula de contorno fantasma (`rgba(197, 168, 128, 0.45)`) em repouso que **se preenche com o gradiente metálico** no hover, invertendo o texto para `#080b10`. É o gesto mais caro do sistema e está no lugar certo: o único CTA sempre visível.
- **Submit de formulário:** o primário em largura total, `16px` de padding e `0.95rem`.

### Cards / Containers

- **Corner Style:** `14px` na carta padrão, `8px` na densa.
- **Background:** `paper-card` no registro papel; `night-card` ou `rgba(18, 25, 36, 0.75–0.85)` no noturno.
- **Border:** 1px de borda fantasma sempre — `rgba(197, 168, 128, 0.25)` no papel, `rgba(197, 168, 128, 0.2)` na noite.
- **Shadow Strategy:** ver Elevation & Depth. Ambiente em repouso, elevado no hover, nunca sombra preta no registro noturno.
- **Internal Padding:** `26–32px` na horizontal, `28–38px` na vertical. Card de imagem tem padding zero no topo — a foto encosta na borda.
- **Hover:** sobe `6–8px`, borda acende para ouro cheio, e a imagem interna faz zoom `1.05–1.08` dentro da moldura. Transição de `0.35s cubic-bezier(0.2, 0.8, 0.2, 1)`.

### Inputs / Fields

- **Style:** fundo `#fafaf8` ligeiramente recuado do branco da carta, borda `1px solid #dcd7ce` — o único cinza verdadeiro do sistema, e a única exceção à Regra da Borda Fantasma —, raio `8px`, padding `13px 16px`, largura total.
- **Focus:** fundo abre para branco puro, borda vira `gold-dark`, e um anel de `0 0 0 3px rgba(197, 168, 128, 0.2)` aparece. É um foco visível e com cor de marca, não o anel padrão do navegador.
- **Label:** `0.84rem`, peso 600, em `ink`, com `6px` de respiro abaixo. Rótulo sempre acima do campo, nunca placeholder como rótulo.
- **Textarea:** `min-height: 110px`, redimensionável só na vertical.
- **Grupo:** `18px` entre campos.

### Navigation

- **Style:** barra fixa com fundo noturno translúcido (`rgba(10, 13, 19, 0.65)`) e `backdrop-filter: blur(16px)`. No estado `scrolled`, fecha para `rgba(8, 11, 16, 0.96)`, ganha o dossel e troca a borda inferior branca pela borda fantasma dourada. A barra endurece conforme a página avança.
- **Link:** `0.78rem`, peso 600, caixa alta, `letter-spacing: 2px`, em névoa fria. No hover vira branco.
- **Sublinhado animado:** pseudo-elemento de `2px` em ouro que cresce do centro (`left: 50%` + `translateX(-50%)`, `width: 0 → 100%`) ao longo da transição normal. Aplicado só a links **não ativos** — o estado ativo tem tratamento próprio.
- **Mobile (≤1024px):** a navegação central é substituída por hamburguer de três traços que anima para X e abre gaveta lateral. A gaveta repete os links em empilhamento, acrescenta o FAQ e termina com o CTA primário em largura total. Fecha ao clicar num link ou fora dela.

### Hero Stats Bar

Faixa de métricas ancorada na base do hero, sobre a fotografia: ícone de traço (`stroke-width: 1.8`) em ouro, número em Cinzel 800 de `2.2rem`, rótulo em caixa alta pequena. Itens separados por divisor vertical de ouro em alpha baixo. Colapsa para 2 colunas em 1024px e para coluna única em 600px, momento em que os divisores verticais viram horizontais. É o componente que mais condensa a identidade do sistema: romana em número, ouro em traço fino, divisor fantasma.

### Botão Flutuante do WhatsApp

Círculo de `60px` em verde WhatsApp (`#25d366`) — a única cor fora da paleta no sistema, justificada por ser cor de plataforma, não escolha estética. Pulso infinito de `2s` por trás (`scale(1) opacity 0.7 → scale(1.6) opacity 0`), `scale(1.08)` no hover, e tooltip em `#0d121a` com borda fantasma que é **removido** abaixo de 600px. É o canal primário de conversão e por isso o único elemento com animação perpétua.

### Signature: Fotografia em Registro Noturno

Toda fotografia sobre fundo escuro passa por `filter: brightness(0.62) contrast(1.1)` e recebe por cima um gradiente de sobreposição de `180deg` partindo de `rgba(10, 13, 19, 0.75)`. O hero adiciona `heroZoom`, uma deriva de `scale(1.0 → 1.08)` em `18s` alternando infinitamente. A imagem é ambiente, nunca conteúdo autônomo: ela existe para que o texto branco e o ouro tenham onde assentar com contraste garantido.

## Do's and Don'ts

### Do:

- **Do** abrir cada seção com o par label em caixa alta (`0.82rem`, `letter-spacing: 2px`) + headline em Cinzel. É a unidade de abertura do sistema.
- **Do** usar `gold-dark` quando o ouro precisa ser texto sobre o registro papel; `gold-primary` e `gold-light` ficam para fundo, gradiente e borda.
- **Do** desenhar bordas em ouro de alpha baixo (`0.2` na noite, `0.25–0.3` no papel), nunca em cinza — a única exceção é a borda de campo de formulário (`#dcd7ce`).
- **Do** manter texto corrido dentro de 680px de medida, mesmo quando o container oferece 1240px.
- **Do** escurecer toda fotografia que receba texto por cima (`brightness(0.62) contrast(1.1)`) e somar o gradiente de sobreposição.
- **Do** herdar o registro (noturno ou papel) do modo de atenção da seção nova — emoção e prova no escuro, informação e leitura no claro.
- **Do** construir profundidade no registro noturno com camada tonal e brilho dourado.
- **Do** responder ao hover com movimento perceptível: `translateY(-2px)` em botão, `-6` a `-8px` em card, borda acendendo para ouro cheio, em `0.35s cubic-bezier(0.2, 0.8, 0.2, 1)`.

### Don't:

- **Don't** espalhar ouro cheio por bordas, ícones e labels ao mesmo tempo. Acima de ~10% da tela ele deixa de significar ação e passa a ser textura — é a Regra da Voz Única, e é a correção mais importante a fazer sobre o estado atual.
- **Don't** compor texto corrido em Cinzel, nem deixá-la passar de duas linhas. Romana capitular é para título, número e rótulo.
- **Don't** aplicar sombra preta sobre o registro noturno. É invisível sobre `#0a0d13` e paga custo de renderização por nada.
- **Don't** usar branco puro (`#ffffff`) como fundo de página. O registro papel é `#faf8f5`; o branco puro é só superfície de card.
- **Don't** introduzir uma cor de acento secundária. O sistema tem uma voz; `alert` é para indisponibilidade e erro, e o verde WhatsApp é cor de plataforma.
- **Don't** usar pílula (`9999px`) em card, campo ou botão de conteúdo — só em navegação persistente.
- **Don't** usar texto branco sobre o ouro. O rótulo sobre superfície dourada é quase-preto (`#0b0f14`).
- **Don't** remover um divisor ao colapsar a grade. Divisor vertical vira horizontal.
- **Don't** introduzir um quarto raio no meio da escala (`8/14/20px`).
- **Don't** criar um segundo h1. O display é exclusivo do hero, um por página.
