---
name: Gláucia Miranda Pires, Advocacia de Família
description: Site de uma advogada de família em Curitiba, para quem chega em crise e precisa saber qual é o próximo passo.
colors:
  plum: "#2b161b"
  plum-deep: "#1c0e12"
  canvas: "#f9f4f5"
  surface: "#ffffff"
  ink-strong: "#241416"
  ink: "#3d2c30"
  ink-muted: "#6a585c"
  on-plum: "#ede3e5"
  on-plum-muted: "#bfa9ae"
  rose: "#ff6a97"
  rose-ink: "#a81e52"
  zap: "#0a6b33"
  hairline: "#e7dbde"
  hairline-plum: "#4a3036"
typography:
  display:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(2.1rem, 5.4vw, 3.9rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "2px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "20px"
  md: "36px"
  lg: "56px"
  xl: "80px"
  secao: "128px"
components:
  button-zap:
    backgroundColor: "{colors.zap}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
  button-zap-hover:
    backgroundColor: "#08582a"
  button-rosa:
    backgroundColor: "{colors.rose-ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  button-rosa-hover:
    backgroundColor: "#8d1745"
  button-contorno-claro:
    backgroundColor: "#00000000"
    textColor: "{colors.on-plum}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
  button-header:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.plum-deep}"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  input-campo:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  linha-situacao:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    padding: "28px 0"
---

# Design System: Gláucia Miranda Pires

## 1. Overview

**Creative North Star: "O consultório, não o escritório"**

Este sistema foi desenhado a partir de uma cena concreta: **onze da noite, no celular, deitada na cama depois de uma briga, decidindo se procura uma advogada amanhã.** Quem chega aqui está em divórcio, disputa de guarda, situação de violência ou inventário. Não está comparando fornecedores: está com medo. Cada decisão visual responde a isso.

A referência não é como escritórios de advocacia se apresentam, e sim como uma boa terapeuta ou obstetra se apresenta. Calor sem infantilidade, autoridade sem intimidação. O corpo da página é claro e aberto porque texto denso sobre fundo escuro cansa quem já está exausto; as pontas são ameixa profundo porque abertura e fechamento precisam de gravidade.

O sistema **rejeita explicitamente**: azul-marinho com dourado (o reflexo automático da categoria); o creme/bege editorial com serifada display em itálico (o reflexo de segunda ordem, um tier mais fundo); grades de cartões idênticos com ícone, título e parágrafo; e numeração 01/02/03 como andaime de seção.

**Key Characteristics:**
- Ameixa profundo como cor comprometida, carregando seções inteiras, nunca só overlay
- Serifada humanista de leitura longa, não serifada de capa de revista
- Listas tipográficas com filete no lugar de cartões
- Contraste verificado por script antes de qualquer componente
- Movimento que nunca controla visibilidade

## 2. Colors

Uma paleta quente e dessaturada construída em volta de um ameixa que quase nenhum escritório de advocacia usa, com o rosa da marca preservado como acento.

### Primary
- **Ameixa Profundo** (`plum` #2b161b): a cor comprometida do sistema. Carrega hero, seção de processo e fechamento de página inteiros. Herdada da identidade original, promovida de overlay a superfície.
- **Ameixa Noturno** (`plum-deep` #1c0e12): fecho da página e rodapé. Um degrau mais escuro que o ameixa, para que o fim da página assente em vez de se repetir.

### Secondary
- **Rosa Vivo** (`rose` #ff6a97): o rosa herdado da marca. **Só existe sobre ameixa** (6,29:1). Numerais do processo, ícones, links no rodapé, segunda linha do título do hero.
- **Rosa Tinta** (`rose-ink` #a81e52): a versão do rosa que sobrevive em fundo claro (6,49:1 sobre canvas). Links, ícones e botões primários no claro.
- **Verde Recado** (`zap` #0a6b33): verde de WhatsApp escurecido até passar contraste com branco (6,64:1). Sinaliza "isto abre uma conversa", nunca decora.

### Neutral
- **Canvas Rosado** (`canvas` #f9f4f5): fundo padrão. Off-white puxado para a matiz da própria marca, **não** para o bege genérico.
- **Papel** (`surface` #ffffff): superfícies elevadas e seções que precisam respirar mais que o canvas.
- **Tinta Forte** (`ink-strong` #241416): títulos sobre claro (16,25:1).
- **Tinta** (`ink` #3d2c30): corpo de texto sobre claro (12,04:1).
- **Tinta Fraca** (`ink-muted` #6a585c): rótulos e apoio (6,10:1). É o piso, não um cinza claro decorativo.
- **Luz sobre Ameixa** (`on-plum` #ede3e5) e **Luz Fraca** (`on-plum-muted` #bfa9ae): corpo e apoio sobre ameixa (13,56:1 e 7,70:1).
- **Filete** (`hairline` #e7dbde) e **Filete Ameixa** (`hairline-plum` #4a3036): as divisórias que substituem bordas de cartão.

### Named Rules

**A Regra dos Dois Rosas.** O rosa vivo e o rosa tinta não são intercambiáveis. Rosa vivo **sobre fundo claro é proibido**: dá 2,71:1 e reprova em qualquer tamanho de texto. Sobre claro, sempre rosa tinta. Sobre ameixa, sempre rosa vivo. Errar isso é o defeito mais provável deste sistema, porque os dois têm o mesmo nome na cabeça de quem edita.

**A Regra do Contraste Verificado.** Nenhuma combinação de cor entra no código sem passar por um verificador. O script vive em `scripts/` do histórico da sessão e a tabela de razões está neste arquivo. Corpo de texto exige 4,5:1; texto grande, 3:1. "Parece legível" não é aprovação.

**A Regra do Bege Proibido.** Nunca tingir um neutro claro em direção ao quente genérico (matiz 40 a 100, croma abaixo de 0,06). O canvas é rosado porque puxa para a matiz da marca. Tokens chamados `cream`, `sand`, `paper` ou `linen` são sintoma, não solução.

## 3. Typography

**Display Font:** Literata (com Georgia, serif)
**Body Font:** Work Sans (com system-ui, sans-serif)

**Character:** Literata foi desenhada para leitura longa em tela, com baixo contraste de traço e formas humanistas. Lê como um livro de capa dura na mesa de cabeceira, não como capa de revista. É o oposto de uma serifada de moda, e essa é a escolha: quem está lendo sobre a guarda dos próprios filhos não precisa de tipografia performática. Work Sans carrega interface e rótulos sem disputar atenção.

O par anterior era **DM Serif Display + Work Sans**. DM Serif Display saiu por ser escolha-reflexo de IA.

### Hierarchy
- **Display** (400, `clamp(2.1rem, 5.4vw, 3.9rem)`, 1.08, -0.02em): apenas o h1 do hero.
- **Headline** (400, `clamp(1.9rem, 4vw, 3rem)`, 1.12, -0.02em): títulos de seção.
- **Title** (400, 1.35rem a 1.6rem, 1.3): títulos de bloco, linhas de situação, passos do processo.
- **Body** (400, 1.05rem, 1.65): corpo de texto, limitado a **68ch** pela utilitária `.medida`.
- **Label** (500, 0.875rem, 1.4): rótulos de formulário, rubricas de credenciais, nomes de área.

### Named Rules

**A Regra da Medida.** Todo parágrafo de leitura corrida usa `.medida` (68ch). Texto que atravessa 1440px sem trava é ilegível, por mais bonito que seja o tipo.

**A Regra da Rubrica Única.** Rubricas em caixa-alta com entreletra larga acima de cada seção são andaime de IA. Existe **uma** no site inteiro (a navegação do header). Repetir o padrão como gramática de seção é proibido.

**A Regra do Travessão.** Travessões (—) e meias-riscas (–) estão **banidos** de toda a copy, inclusive de títulos de aba, endereços, horários, comentários de código e URLs codificadas. Se uma frase pede travessão, ela pede ponto final: quase sempre o resultado é uma frase mais curta e melhor.

## 4. Elevation

O sistema é **essencialmente plano e trabalha por camadas tonais**, não por sombra. Profundidade vem da alternância entre canvas, papel e ameixa, e da separação por filete de 1px. Cartões com sombra foram removidos em favor de listas com divisória, porque a sombra estava sinalizando hierarquia que não existia.

Sobram três sombras, todas funcionais:

### Shadow Vocabulary
- **Botão em repouso** (`box-shadow: 0 1px 2px rgba(0,0,0,0.05)`): dá um mínimo de matéria ao CTA sem descolá-lo.
- **Flutuante** (`box-shadow: 0 6px 24px -6px rgba(28,14,18,0.55)`): a única sombra pronunciada do sistema. Justifica-se porque o botão flutuante realmente paira sobre o conteúdo.
- **Foco** (`outline: 2px solid` rosa tinta, `outline-offset: 3px`): não é sombra, é anel de foco, e é obrigatório. Sobre ameixa vira rosa vivo através da classe `.sobre-ameixa`.

### Named Rules

**A Regra da Camada Tonal.** Para separar duas seções, mude a superfície (canvas → papel → ameixa) ou ponha um filete. Não empilhe sombra. Se você precisou de sombra para as seções não se misturarem, o ritmo de fundo está errado.

## 5. Components

### Buttons
- **Shape:** pílula completa (`9999px`). Sem exceção, em todas as variantes.
- **`zap` (primário):** verde recado com texto branco, 16px/32px. É o botão de conversão do site. Sempre acompanhado do ícone do WhatsApp.
- **`rosa`:** rosa tinta com branco, para CTA em fundo claro quando o verde seria demais.
- **`contornoClaro` / `contornoEscuro`:** contorno de 1px, secundários. Sobre ameixa e sobre claro respectivamente.
- **Header:** rosa vivo com **texto ameixa profundo** (6,92:1). Único lugar do sistema onde o rosa vivo é fundo.
- **Hover:** escurece o fundo e sobe 2px (`translateY(-0.5)`) em 200ms com `ease-out-quart`. Nunca escala, nunca pulsa.

### Cards / Containers
Praticamente ausentes por decisão. Onde havia grade de cartões, hoje há lista com filete. Os únicos contêineres com fundo próprio são os quatro passos do processo, e eles usam **gap de 1px sobre filete-ameixa** para virarem um bloco único dividido, em vez de quatro cartões soltos.
- **Corner Style:** 8px onde há contêiner; 12px em imagens grandes.
- **Border:** filete de 1px. **Faixa lateral colorida é proibida.**

### Inputs / Fields
- **Style:** fundo papel, filete de 1px, raio 8px, 12px/16px de respiro.
- **Focus:** borda vira rosa tinta e ganha anel de 1px da mesma cor. Sem glow, sem sombra.
- **Placeholder:** tinta fraca, que atinge os mesmos 4,5:1 do corpo. Placeholder cinza-claro é proibido.

### Navigation
Header transparente e **absoluto**, sobreposto ao hero, que rola junto e sai de cena. Links em caixa-alta 13px com entreletra de 0.15em, brancos, hover em rosa vivo. A navegação desktop só aparece a partir de **1024px**: entre 768px e 1023px ela transbordava a viewport, então tablet usa o menu hambúrguer.

### Linha de Situação (componente-assinatura)
A peça central do site e a substituta dos cartões de área. Cada linha é um link de largura total com título em Literata, uma frase de esclarecimento em tinta fraca, o nome da área jurídica à direita e uma seta solta em rosa tinta, sem moldura. No hover, a linha ganha fundo papel, **desliza 20px para a direita** e a seta avança 6px.

Cada linha abre o WhatsApp com o assunto **já preenchido**. Isso é o coração do sistema: o visitante não precisa saber o nome jurídico do próprio problema nem redigir a primeira mensagem.

### Botão Flutuante
Círculo de 56px, verde recado, canto inferior direito. Some quando o hero está visível e quando a seção de contato ou o rodapé estão visíveis, via `IntersectionObserver`. Quando oculto recebe `pointer-events: none`, `tabIndex -1` e `aria-hidden`, para não virar alvo invisível nem armadilha de teclado.

## 6. Do's and Don'ts

### Do:
- **Do** usar rosa tinta (#a81e52) para qualquer texto ou ícone rosa sobre fundo claro.
- **Do** rodar o verificador de contraste antes de introduzir qualquer par de cores novo.
- **Do** separar seções por camada tonal (canvas → papel → ameixa) e filete de 1px.
- **Do** limitar todo parágrafo corrido a `.medida` (68ch).
- **Do** dar `aria-hidden`, `tabIndex -1` e `pointer-events: none` a qualquer elemento que esteja visualmente oculto mas presente no DOM.
- **Do** manter os depoimentos **literalmente como o cliente escreveu**. São palavras de pessoas reais e não se editam, nem para corrigir pontuação.
- **Do** marcar conteúdo pendente com `[PREENCHER]` e a classe `.preencher`, que o destaca em rosa na tela. Credencial de advogada nunca é inventada.

### Don't:
- **Don't** usar rosa vivo (#ff6a97) como texto sobre fundo claro. São 2,71:1 e reprova.
- **Don't** animar `opacity` ou `visibility` em revelação por rolagem. Com `animation-timeline: view()`, tudo que ainda não entrou no range fica na fase "before": se o keyframe zerar a opacidade, a seção **sai em branco** em screenshot, impressão, leitor headless e aba em segundo plano. Anime apenas deslocamento.
- **Don't** voltar com grades de cartões idênticos (ícone, título, parágrafo) para representar áreas de atuação. A lista tipográfica é a resposta deste sistema.
- **Don't** numerar seções com 01/02/03 como andaime. A numeração só existe em "Como funciona", onde a ordem carrega informação real.
- **Don't** usar travessão (—) ou meia-risca (–) em lugar nenhum, inclusive comentários e URLs.
- **Don't** usar faixa lateral colorida (`border-left` maior que 1px) como acento.
- **Don't** pôr formulário que não envia. O formulário de contato **compõe uma mensagem de WhatsApp**; se algum dia virar envio por e-mail, troca-se o submit, nunca a promessa.
- **Don't** repetir endereço, telefone e horário a menos de uma tela de distância. O rodapé não repete o que a seção de contato acabou de dizer.
- **Don't** escrever número de telefone solto no código. Tudo vem de `lib/site.ts`.
