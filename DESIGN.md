---
name: Dra. Marília Façanha
description: Sistema editorial terroso — cinema de scroll em terra, tipografia serifada colossal, coral como voz.
colors:
  cream: "oklch(0.962 0.008 78)"
  cream-2: "oklch(0.945 0.012 76)"
  cream-line: "oklch(0.872 0.018 72)"
  terracotta: "oklch(0.585 0.105 52)"
  terracotta-deep: "oklch(0.505 0.098 50)"
  olive: "oklch(0.455 0.052 122)"
  olive-deep: "oklch(0.382 0.046 124)"
  ink: "oklch(0.245 0.018 64)"
  ink-soft: "oklch(0.315 0.026 58)"
  muted: "oklch(0.470 0.030 60)"
  on-color: "oklch(0.962 0.010 78)"
  on-terracotta-muted: "oklch(0.845 0.022 74)"
  on-olive-muted: "oklch(0.815 0.026 96)"
  accent: "oklch(0.760 0.130 40)"
  accent-bright: "oklch(0.815 0.115 44)"
  accent-ink: "oklch(0.520 0.110 48)"
  accent-on-color: "oklch(0.815 0.120 46)"
typography:
  colossal:
    fontFamily: "Cormorant, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.2rem, 0.6rem + 12vw, 11.5rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.024em"
  display:
    fontFamily: "Cormorant, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3rem, 1.9rem + 4.6vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Cormorant, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.6rem, 1.7rem + 3.6vw, 5rem)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Cormorant, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.7rem, 1.35rem + 1.4vw, 2.6rem)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.016em"
  body:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(1.04rem, 1rem + 0.22vw, 1.18rem)"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "normal"
  label:
    fontFamily: "Overpass Variable, Overpass, system-ui, sans-serif"
    fontSize: "clamp(0.78rem, 0.755rem + 0.12vw, 0.86rem)"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.2em"
rounded:
  xs: "2px"
  sm: "4px"
  md: "10px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "0.75rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.25rem"
  xl: "3.5rem"
components:
  button-coral:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.5rem"
  button-coral-hover:
    backgroundColor: "{colors.accent-bright}"
  button-solid:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.on-color}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.5rem"
  button-solid-hover:
    backgroundColor: "{colors.terracotta-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.5rem"
  badge-circ:
    backgroundColor: "{colors.cream-2}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "1rem"
---

# Design System: Dra. Marília Façanha

## 1. Overview

**Creative North Star: "O Atelier de Longevidade"**

Não é um site de clínica; é o atelier de uma médica que pensa. A matéria-prima é terra
e luz: superfícies de creme, terracota e oliva pintadas de borda a borda, placas
fotográficas tratadas como impressões de arquivo (grão de filme, leve sépia, calço
quente), selos e setas circulares carimbados à mão, e uma assinatura desenhada a caneta.
Tudo respira tempo — o material parece curado, não gerado. A leitura é uma caminhada
pausada por um espaço bem composto, onde cada troca de cor marca um capítulo.

O movimento é o golpe central: ao rolar, as seções **trocam de cor** (creme → terracota →
creme → oliva → creme → terracota → oliva-profunda no rodapé), como um filme editorial. A
tipografia serifada **colossal** preenche a viewport, quebrada em "escada" assimétrica, com
reto e itálico convivendo na mesma frase e um "eco" translúcido que continua a ideia em cor
rebaixada. O coral é a única voz que se acende — raro, reservado a ação, foco e acento.

Este sistema rejeita, por princípio: o **"look de IA"** (gradientes decorativos,
glassmorphism, grades de cards idênticos, ícones de serviço genéricos); o **template de
clínica pronta** (médica de jaleco sorrindo + "agende sua consulta" piscando); a **estética
azul-e-branco** genérica; e o já-saturado look **"longevidade mint + grotesk gigante"**. Se
parecesse template, teria falhado.

**Key Characteristics:**
- Cinema de scroll: seções full-bleed que trocam de cor (creme / terracota / oliva).
- Tipografia serifada colossal com eco translúcido e jogo de palavras (escada + itálico solto).
- Coral como voz única do acento; terra e creme carregam a superfície.
- Materialidade de atelier: placas fotográficas de arquivo (a do hero, full-bleed, desfoca e esmaece ao rolar), grão de filme, selos e setas circulares, assinatura à caneta.
- Cor em OKLCH; duas famílias tipográficas, sem terceira.

## 2. Colors

Uma paleta terrosa **comprometida**: o creme é a base; terracota e oliva são blocos que
carregam seções inteiras; o coral é o único toque saturado, usado com parcimônia. Cor sempre
em OKLCH (os hex são aproximações de referência).

### Primary
- **Coral / Voz** (`oklch(0.760 0.130 40)` ≈ `#ff8562`): a voz da marca. CTAs primários, foco,
  hover, fios de acento, `::selection`. Acende-se raramente — é o ponto, não o preenchimento.
  Para **texto pequeno sobre creme** use o rust escuro `accent-ink` (`oklch(0.520 0.110 48)`,
  ≥4.5:1); o coral claro só em áreas grandes/decorativas.

### Secondary
- **Terracota** (`oklch(0.585 0.105 52)` ≈ `#b36a32`): bloco quente full-bleed (Método,
  Fechamento). Texto em creme (`on-color`); secundário em `on-terracotta-muted`
  (`oklch(0.845 0.022 74)`, ≥4.5:1). Hover/eco: `terracotta-deep` (`oklch(0.505 0.098 50)`).
- **Oliva** (`oklch(0.455 0.052 122)` ≈ `#56613c`): bloco calmo full-bleed (Sobre). Rodapé em
  `olive-deep` (`oklch(0.382 0.046 124)` ≈ `#4c5732`). Secundário em `on-olive-muted`
  (`oklch(0.815 0.026 96)`, ≥4.5:1).

### Neutral
- **Creme** (`oklch(0.962 0.008 78)` ≈ `#f5f2f0`): base de toda a página e cor do texto sobre
  blocos coloridos (`on-color`). `cream-2` dá ritmo entre blocos claros; `cream-line` faz
  fios/divisórias sobre creme.
- **Tinta** (`ink` `oklch(0.245 0.018 64)`, ~12:1): corpo sobre creme. `ink-soft`
  (`oklch(0.315 0.026 58)`) para títulos; `muted` (`oklch(0.470 0.030 60)`) para secundário
  (sempre ≥4.5:1 — nunca cinza-claro decorativo).

### Named Rules
**The Coral Voice Rule.** O coral é voz, não tinta. Aparece em ≤10% de qualquer tela e só em
ação/foco/acento. Áreas grandes pedem terra ou creme; texto pequeno sobre creme pede
`accent-ink`, nunca o coral claro.

**The Color Cinema Rule.** A cor avança ao rolar. Cada seção é uma superfície inteira; a
transição creme → terracota → oliva é o capítulo. Nunca quebrar uma seção em cartões de cores
concorrentes — uma superfície, uma cor.

## 3. Typography

**Display Font:** Cormorant (com fallback Cormorant Garamond, Georgia, serif)
**Body Font:** Overpass Variable (com fallback system-ui, sans-serif)

**Character:** O par é um contraste de eras: a serifada Cormorant traz lirismo editorial e
respiração (reto + itálico na mesma frase), enquanto a grotesca Overpass faz a "medida"
clínica — rótulos em caixa-alta trackada e corpo legível. Duas famílias, jamais uma terceira.

### Hierarchy
- **Colossal** (Cormorant 500, `clamp(3.2rem … 11.5rem)`, lh 0.9, ls −0.024em): o título que
  preenche a viewport. Cada linha é uma `.cl`; o jogo de palavras nasce dos deslocamentos
  (`.cl--in1`/`.cl--in2` recuam o início, `.cl--end` alinha à direita), do `<i>` para a **letra
  solta em itálico** dentro da palavra, do `.echo`/`.echo--i` para a continuação translúcida e,
  quando útil, de um rótulo minúsculo aninhado no vão (`.colossal__meta`). Os recuos encolhem no
  mobile (clamp com mínimo pequeno) para nunca estourar a largura. Um por seção, nunca dois.
- **Display / Headline** (Cormorant 500, `clamp(2.6rem … 6rem)`, lh ~0.96, ls −0.02em): h1 do
  hero e h2 de seção quando o colossal não é usado. `text-wrap: balance`.
- **Title** (Cormorant 500, `clamp(1.7rem … 2.6rem)`, lh 1.06): h3 — títulos de passo do
  método e de tema do território.
- **Body** (Overpass 400, `clamp(1.04rem … 1.18rem)`, lh 1.62): corpo. Medida 60ch (`--measure`)
  / 46ch (`--measure-narrow`). `text-wrap: pretty`.
- **Label** (Overpass 600, `clamp(0.78rem … 0.86rem)`, ls 0.2em, CAIXA-ALTA): rótulos clínicos,
  micro-tags, créditos. Cor `accent-ink` sobre creme, `accent-on-color` sobre terra/oliva.

### Named Rules
**The Two Families Rule.** Cormorant para display/títulos, Overpass para corpo/rótulos. Nunca
introduzir uma terceira família (a assinatura desenhada é SVG, não uma fonte).

**The Colossal + Echo Rule.** O título grande é um jogo de palavras, não um banner: escada
assimétrica, reto + itálico inline, e o eco translúcido na mesma cor com opacidade rebaixada.
Um colossal por seção.

## 4. Elevation

Sistema majoritariamente **plano**, com profundidade vinda de duas fontes: a troca de cor
entre superfícies (uma seção sobre a outra) e sombras quentes, reservadas a poucos elementos
elevados — placas fotográficas, CTAs e o menu mobile. As sombras são tingidas no matiz da
terra (hue ~48–50 em OKLCH), nunca cinza neutro. O grão de filme global (`--noise`, ~4.5% em
`overlay`) e o calço quente das fotos somam textura, não relevo.

### Shadow Vocabulary
- **shadow-1** (`0 1px 2px oklch(0.30 0.06 48 / 0.14), 0 2px 8px oklch(0.30 0.06 48 / 0.12)`):
  elevação sutil — CTA terracota em repouso.
- **shadow-2** (`0 8px 24px oklch(0.28 0.06 48 / 0.20), 0 24px 60px oklch(0.24 0.05 48 / 0.26)`):
  elevação forte — placas fotográficas (`portrait-plate`, `edge-photo`), menu mobile.
- **Glow coral** (`0 8px 26px oklch(0.76 0.13 40 / 0.28)` → hover `0 14px 38px … / 0.4`):
  exclusivo do CTA coral; o brilho é a voz, não decoração.

### Named Rules
**The Warm-Shadow Rule.** Toda sombra é tingida na terra (hue ~48), nunca preta/cinza. Sombra
neutra denuncia o "app 2014"; aqui a profundidade é quente.

## 5. Components

### Buttons (`.cta`)
Pílula em caixa-alta trackada (Overpass 600, ls 0.12em), com seta circular (`.arrow-circ`) que
desliza no hover e um *sheen* de luz que varre os sólidos.
- **Shape:** pílula (`999px`), padding `0.85rem 1.5rem`.
- **Coral (primário / a voz):** fundo `accent`, texto creme, glow coral; hover → `accent-bright`.
- **Terracota sólido:** fundo `terracotta`, texto `on-color`, `shadow-1`; hover → `terracotta-deep` + `shadow-2`.
- **Ghosts:** `cta--ghost` (contorno em `currentColor`), `cta--accent-ghost` (contorno coral sobre creme), `cta--on-color` (creme contornado sobre blocos coloridos).
- **Hover / Focus:** `translateY(-2px)` no hover; `:active` afunda com `scale(0.97)`; foco visível global = contorno coral 2px, offset 3px.

### Badge circular (`.badge-circ`)
O **selo** que substitui o eyebrow tradicional: disco de ~6.5–9.5rem, fundo creme-terra
suave, rótulo em caixa-alta centralizado (ex.: "Método"). Marca a seção sem virar grade.

### Seta circular (`.arrow-circ`)
Disco coral com "→", embutido em CTAs e links "saiba mais". Desliza `translateX(4px)` e
clareia no hover do pai. Em CTAs coral, inverte (disco creme, seta coral).

### Placa fotográfica (`.portrait-plate`) — componente-assinatura
Foto tratada como impressão de arquivo: `object-fit: cover`, leve dessaturação + contraste +
sépia e um calço quente (`multiply`) que unifica os retratos à paleta. Hover (apenas
`hover: hover`) revela cor e aproxima a escala. Variante `edge-photo`: placa estreita 3:4 que
**cruza a troca de cor** entre seções.

### Navigation (`.nav`)
Barra fixa, transparente sobre o hero (com scrim de legibilidade), que **vira sólida** ao
passar da abertura: creme translúcido, texto rust (`accent-ink`), fio inferior `cream-line`.
Marca = nome em Cormorant + papel em rótulo caixa-alta. Links desktop com sublinhado que cresce
da esquerda; no mobile, menu em folha translúcida com links grandes em Cormorant. CTA "Agendar"
compacto no desktop, "Conversar no WhatsApp" no menu.

### Headline colossal (`.colossal`) — componente-assinatura
Ver Tipografia. É tanto tipo quanto componente: o arranjo em escada + eco é o motivo visual
recorrente de cada seção.

> Observação: o site **não tem formulários** — o contato é por link (WhatsApp, e-mail,
> Instagram). Não há, portanto, componentes de input/campo a documentar.

## 6. Do's and Don'ts

### Do:
- **Do** usar OKLCH para toda cor; estender `src/styles/tokens.css` antes de introduzir qualquer valor novo.
- **Do** deixar uma seção = uma superfície de cor; conduzir a leitura pela troca creme → terracota → oliva.
- **Do** reservar o coral para ação/foco/acento (≤10% da tela); texto pequeno sobre creme usa `accent-ink`.
- **Do** parear só Cormorant (display) + Overpass (corpo/rótulos); um colossal por seção, com eco e jogo de palavras.
- **Do** tingir sombras na terra (hue ~48); elevar apenas placas, CTAs e o menu.
- **Do** manter os fluxos numerados (método 01–04, índice do território) como sequências ordenadas reais.
- **Do** garantir WCAG AA: corpo ≥4.5:1, texto grande ≥3:1, foco visível, e alternativa `prefers-reduced-motion` para toda animação.

### Don't:
- **Don't** cair no "look de IA": gradientes decorativos, glassmorphism, grades de cards idênticos, ícones de serviço genéricos.
- **Don't** reproduzir o template de clínica: médica de jaleco sorrindo + "agende sua consulta" piscando, nem a fórmula manjada (hero → cards → sobre → FAQ).
- **Don't** usar linguagem/visual marqueteiro: urgência, superlativos, "transforme sua vida".
- **Don't** recorrer à estética azul-e-branco clínica nem ao look saturado "longevidade mint + grotesk gigante".
- **Don't** rotular a Dra. como "nutróloga" / "especialista em Nutrologia" (TRAVA ÉTICA): a **área** "Nutrologia e Longevidade" pode ser citada; o **título** de especialista, jamais. Ela é **médica**.
- **Don't** usar gradient text (`background-clip: text`) nem faixas laterais coloridas (`border-left/right` > 1px) como acento.
- **Don't** introduzir cinza-claro decorativo para corpo/secundário; bumpar para `ink`/`muted`/`*-muted` que batem 4.5:1.
- **Don't** usar glassmorphism como default decorativo; o vidro translúcido da nav/menu é uso pontual e proposital, não um padrão de cards.
