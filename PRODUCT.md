# Product

## Register

brand

## Users

Adultos de 30 a 55 anos com saúde ativa: pessoas que se importam com energia,
performance, composição corporal, sono, prevenção e longevidade. São
inteligentes, ocupadas e com algum poder aquisitivo; pesquisam antes de escolher
um médico e desconfiam de promessa fácil.

**Contexto de uso**: chegam por indicação ou busca, na maioria das vezes pelo
celular, avaliando em poucos segundos se a Dra. Marília transmite competência e
se "fala a língua deles". Não estão doentes em urgência — estão decidindo a quem
confiar o próprio acompanhamento.

**Job-to-be-done**: decidir, com confiança, dar o passo de marcar uma consulta /
avaliação com uma médica que leva saúde metabólica e longevidade a sério.

## Product Purpose

Landing page premium e autoral da **Dra. Marília Façanha — médica (CRM-CE
19.374, formada pela UFC)**. É o cartão de visita digital definitivo: estabelece
sua autoridade clínica e converte interesse em contato **sem parecer marketing**.

Apresenta quem ela é, como pensa e o território de cuidado que pratica — saúde
metabólica, alimentação, composição corporal, sono, exames, rotina e longevidade,
com acompanhamento individualizado — conduzindo o visitante certo a iniciar o
contato.

**Sucesso**: o visitante certo sente "é com ela que eu quero me consultar" e dá o
passo do contato — por interesse e confiança, não por gatilho de conversão.

## Brand Personality

**Voz**: a de uma médica que pensa. Precisa, sóbria, generosa e sem jargão vazio.
Fala como quem tem critério — explica o porquê, não vende o quê.

**Três palavras**: autoral · criteriosa · memorável.

**Emoções a evocar**: confiança, sofisticação e a sensação de "aqui há critério,
estou em boas mãos". Calor humano sem perder a estatura clínica.

## Anti-references

- **O "look de IA"**: gradientes decorativos, glassmorphism, grades de cards
  idênticos e ícones de serviço genéricos. (Rótulos em maiúsculas e numerais
  ornamentais são usados DE PROPÓSITO na direção visual terrosa — ver "Direção
  visual" abaixo; o que se evita é o enfeite mecânico e sem intenção.)
- **Template de clínica pronta**: hero com médica de jaleco sorrindo + ícones de
  serviços + "agende sua consulta" piscando.
- **A fórmula manjada**: hero bonito → cards de benefícios → sobre → FAQ. Se a
  estrutura for previsível, falhou.
- **Linguagem marqueteira**: gatilhos de urgência, "transforme sua vida",
  superlativos vazios, tom de venda agressiva.
- **Estética clínica genérica azul-e-branco** — e também o já-saturado look
  "longevidade mint + grotesk gigante"; não copiar nenhum de fábrica.
- **Qualquer rótulo de especialista não comprovado** (ver Design Principles).

## Direção visual (atualizada 2026-06-26)

A identidade é um sistema editorial **terroso**. Esta seção — junto de `src/styles/tokens.css` —
é a fonte de verdade visual. **Substitui qualquer descrição anterior de "Bordô & Ouro".**

- **Paleta:** creme (base) + **terracota** e **oliva** como blocos full-bleed + **coral** como
  acento/voz. Tinta quase-preta sobre creme; creme sobre os blocos coloridos. Cor em OKLCH.
- **Tipografia:** **Cormorant** (serifada — display/títulos) + **Overpass** (sans — corpo e
  rótulos). Sem terceira família.
- **Cinema de scroll:** seções full-bleed que TROCAM de cor ao rolar (creme → terracota →
  creme → oliva → creme → terracota → oliva-profunda no rodapé). É o golpe principal.
- **Tipografia colossal:** títulos que preenchem a viewport, quebrados de forma assimétrica,
  reto + itálico inline, com um "eco" translúcido (a continuação da frase em cor rebaixada).
- **Motivos:** selos e setas circulares; hero fotográfico full-bleed que desfoca no scroll;
  fotinhas emolduradas cruzando a troca de cor; assinatura desenhada à caneta (na seção Sobre).
- **Rótulos em maiúsculas (Overpass) e numerais grandes (Cormorant) são INTENCIONAIS** nesta
  linguagem — não os confunda com o "enfeite de IA" das anti-references.

Tudo o mais deste documento continua valendo (voz da marca, trava ética do título, mescla
não-funil, confiança que respira, acessibilidade WCAG AA).

## Design Principles

1. **Critério clínico, não vitrine.** A autoridade vem da substância — de como a
   médica pensa, do método e do cuidado — não de selos, banners ou linguagem de
   venda. Mostrar raciocínio, não promessa.

2. **Autoral e memorável.** Fugir de toda fórmula de clínica/IA. A identidade tem
   voz própria: a página precisa parecer feita para a Dra. Marília e para mais
   ninguém. Se parecer template, está errado.

3. **Área sim, título não (TRAVA ÉTICA).** A **área** "Nutrologia" pode ser
   citada (é o que a logo traz: "Nutrologia e Longevidade") e o território de
   cuidado é livre (saúde metabólica, composição corporal, sono, exames, rotina,
   longevidade). O que **NÃO** pode é o **título de especialista**: ela **não** é
   "nutróloga" / "médica nutróloga" / "especialista em Nutrologia" — isso depende
   de RQE e não pode ser afirmado. Ela é **médica**. Citar a área é permitido;
   rotulá-la com o título da especialidade, jamais.

4. **Mescla, não funil.** Equilíbrio entre apresentar e convidar. Nada mecânico
   ou marqueteiro: o contato existe e é fácil, mas a página conduz por interesse e
   confiança, não por engenharia de conversão.

5. **Confiança que respira.** Sofisticação pela contenção e pelo espaço, não pelo
   excesso. Densidade de informação a serviço da clareza — o público é inteligente
   e ocupado, e respeita quem não desperdiça seu tempo.

## Accessibility & Inclusion

- **WCAG 2.1 AA** como piso. Corpo de texto ≥ 4.5:1; texto grande ≥ 3:1;
  placeholders e textos "muted" também a 4.5:1 (sem cinza-claro decorativo).
- **Reduced motion não é opcional**: toda animação tem alternativa para
  `prefers-reduced-motion: reduce` (crossfade ou transição instantânea).
- **Legibilidade confortável** num público 30–55 que lê majoritariamente no
  celular: corpo nunca abaixo do confortável, medida de linha controlada
  (65–75ch), alvos de toque generosos.
- Foco visível e navegação por teclado em todos os elementos interativos.
