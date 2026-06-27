---
target: a página inteira (index.astro)
total_score: 32
p0_count: 0
p1_count: 2
timestamp: 2026-06-27T17-31-22Z
slug: src-pages-index-astro
---
# Critique — Página inteira (Dra. Marília Façanha) · `src/pages/index.astro`

## Design Health Score

| # | Heurística (Nielsen) | Nota | Questão-chave |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Poucos estados assíncronos; nav-flip e cue de scroll ok |
| 2 | Match System / Real World | 4 | PT claro e quente, zero jargão |
| 3 | User Control and Freedom | 3 | Scroll suave (Lenis) pode soar "sequestrado"; âncoras + reduced-motion ok |
| 4 | Consistency and Standards | 4 | Sistema de tokens coeso e previsível |
| 5 | Error Prevention | 3 | Sem formulários (contato por link) — superfície baixa |
| 6 | Recognition Rather Than Recall | 3 | Nav e seções autoexplicativas |
| 7 | Flexibility and Efficiency | 3 | Caminho único (WhatsApp); âncoras |
| 8 | Aesthetic and Minimalist Design | 3 | Forte, mas eyebrow + números somam andaime |
| 9 | Error Recovery | 3 | Sem estados de erro (n/a numa landing) |
| 10 | Help and Documentation | 3 | Landing; disclaimer médico presente |
| **Total** | | **32/40** | **Good** |

## Anti-Patterns Verdict — "isso parece feito por IA?"

**Maioritariamente NÃO** — o cinema de scroll (superfícies full-bleed trocando de cor), os títulos colossais com eco e o "jogo de palavras" (escada + itálico solto), mais a assinatura desenhada, dão um POV real. Mas há **3 tells concretos** puxando pro template:

- **LLM:** eyebrow caixa-alta em quase toda seção; números 01–06 num território que é lista (não sequência); cadência de travessão. O conjunto vive na lane **editorial-serifada-terrosa** (Cormorant + itálico + creme/terra), hoje saturada — a distinção vem do color-cinema, não da paleta/tipo em si.
- **Detector determinístico:** `em-dash-overuse` (11 travessões no corpo) e `numbered-section-markers` (01–06). Zero P0 estruturais.
- **Overlay no browser:** não injetado (sem sessão de browser humana ao vivo); revisão feita por screenshots + amostragem de cor no DOM.

## Overall Impression

É um site com voz — o melhor dele (a troca de cor a cada seção, a tipografia colossal) é genuinamente diferente e difícil de confundir com "clínica template". Dois freios o impedem de ser excelente: (1) **andaime de IA repetido** (eyebrow + números) que contradiz o princípio #1 do próprio PRODUCT.md ("se parecer template, está errado"), e (2) uma **falha real de contraste** nos blocos de terracota. Os dois são corrigíveis sem tocar na identidade.

## What's Working

- **O color-cinema.** As superfícies full-bleed que avançam creme → terracota → oliva dão ritmo de "capítulos" e são a assinatura da página. Raro e bem executado.
- **Tipografia colossal com eco + escada.** Os títulos são o herói de cada seção; o itálico solto e o eco translúcido dão o ar "manuscrito" sem virar truque.
- **Voz da cópia.** Primeira pessoa, sóbria, sem marketing — exatamente o que o público (30–55, desconfiado de promessa) precisa para confiar.

## Priority Issues

- **[P1] Contraste reprova em WCAG AA nos blocos de terracota.** Texto do método **2.69:1** (precisa 4.5), eyebrow 2.32:1, subtítulo/cargo do Fechamento 2.69:1 (reprova até a régua de 3:1 de texto grande). Creme e oliva passam (5–6:1); só a terracota falha.
  - *Por que importa:* contradiz o piso WCAG AA prometido no PRODUCT.md/DESIGN.md; público lê majoritariamente no celular, muitas vezes em luz forte.
  - *Fix:* escurecer a superfície dos blocos com texto (usar `--terracotta-deep` como fundo, ou um tom ~10–15% mais escuro) até o creme bater ≥4.5; OU reduzir bastante o texto sobre terracota. O creme puro `--on-color` sozinho não resolve (fica ~4:1) — a superfície precisa descer.
  - *Suggested command:* `/impeccable colorize` ou `/impeccable harden`.

- **[P1] Eyebrow caixa-alta em quase toda seção (andaime de IA).** "Território de cuidado", "Quem cuida de você", "O primeiro passo", "O melhor momento é agora", "Como eu conduzo o cuidado" — além do selo "MÉTODO". São dois sistemas de kicker convivendo (disco circular + linha caixa-alta).
  - *Por que importa:* é o tell #1 do brand.md e bate de frente com "autoral, não template" (o motivo de existir do site).
  - *Fix:* escolher UMA cadência. Manter o selo circular como sistema de marca em 1–2 momentos e **remover os eyebrows** das outras seções, deixando o título colossal carregar sozinho.
  - *Suggested command:* `/impeccable typeset` ou `/impeccable distill`.

- **[P2] Números 01–06 no Território.** O método 01–04 é uma sequência real (ordem informa) e se justifica; o território 01–06 é uma **lista** de frentes — a ordem não carrega informação, então o número vira eyebrow numerado.
  - *Fix:* tirar os números do Território (manter no Método). Marcar cada frente com o tick/ponto que já existe, ou nada.
  - *Suggested command:* `/impeccable typeset`.

- **[P2] Imagens placeholder numa landing image-led.** São retratos reais (não blocos de cor — bom), mas provisórios e poucos (3). O hero, acima da dobra, é a única imagem decisiva.
  - *Por que importa:* registro brand pede imagem real; foto provisória "genérica" arrisca ler como stock para o olho desconfiado.
  - *Fix:* trocar pelas fotos finais da Dra. assim que houver; priorizar UMA foto-herói decisiva.
  - *Suggested command:* (conteúdo — fora de comando)

- **[P2] Travessão em excesso (11).** "com o tempo — não contra ele", "viver mais por viver — é chegar", etc. Cadência repetida vira tell.
  - *Fix:* variar pontuação (vírgula, ponto, dois-pontos) em metade das ocorrências.
  - *Suggested command:* `/impeccable clarify`.

## Persona Red Flags

- **Casey (mobile, uma mão):** a única ação fixa é "Agendar" no topo da nav (fora da thumb-zone); o CTA flutuante de WhatsApp do hero está **escondido no mobile**; não há CTA fixo no rodapé da viewport. A conversão depende de rolar até Contato/Fechamento. → Falta um CTA na zona do polegar.
- **Sam (acessibilidade):** os blocos de terracota falham AA (acima); o resto bem — foco visível coral, reduced-motion respeitado, `<i>` solto não quebra leitor de tela, foto do hero com alt vazio (decorativa, correto). O Lenis (scroll suave) pode desorientar quem espera rolagem nativa.
- **Renata (persona do projeto — 42, criteriosa, mobile, alérgica a marketing):** a voz autoral e o tom sem-venda acertam o alvo. MAS os eyebrows repetidos + números 01–06 são exatamente as pistas "templated" que um olho criterioso pega — erosão sutil da promessa "feito só pra ela". Fotos provisórias reforçam o risco.

## Minor Observations

- Dois sistemas de kicker (selo circular vs linha caixa-alta) — unificar.
- Lenis: oferecer uma sensação mais perto do nativo, ou garantir que o "stop" não engasgue.
- Caminho de contato único (WhatsApp) até a seção Contato — coerente com "mescla, não funil", mas e-mail/Instagram só aparecem lá embaixo.

## Questions to Consider

- E se **uma só** seção carregasse kicker, e as outras deixassem o título colossal sozinho? A página ficaria mais confiante.
- O Território precisa mesmo de números — ou é uma lista fingindo ser sequência?
- E se a terracota descesse um tom? O texto ganha o AA **e** o cinema fica mais grave/dramático.
