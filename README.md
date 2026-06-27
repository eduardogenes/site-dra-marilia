# Dra. Marília Façanha — Landing page

Site institucional autoral da **Dra. Marília Façanha**, médica (CRM-CE 19.374).
Direção visual **terrosa**: superfícies de creme, terracota e oliva pintadas de
borda a borda que **trocam de cor ao rolar**, tipografia serifada colossal com
jogo de palavras (escada + itálico solto) e coral como voz do acento — uma
composição que foge da fórmula de clínica. Estratégia, princípios e a trava ética
em [`PRODUCT.md`](./PRODUCT.md); o sistema de design (paleta, tipografia, componentes)
em [`DESIGN.md`](./DESIGN.md).

## Stack
- [Astro](https://astro.build) (saída estática, JS mínimo)
- Tipos: **Cormorant** (serifa, display/títulos) + **Overpass** (grotesca, corpo/rótulos), self-host via `@fontsource`
- Cor em **OKLCH** — tokens em [`src/styles/tokens.css`](./src/styles/tokens.css)

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção → dist/
npm run preview  # serve o build
```

## ⚠️ Antes de publicar — preencher dados reais
Os campos abaixo estão como **placeholder** em [`src/data/site.ts`](./src/data/site.ts):

| Campo | Valor atual (placeholder) |
|---|---|
| `whatsappNumero` | `5585999999999` |
| `email` | `contato@dramariliafacanha.com.br` |
| `instagram` | `https://instagram.com/` |
| `cidade` | `Fortaleza · Ceará` (confirmar) |

Confirmar também o `site` em [`astro.config.mjs`](./astro.config.mjs) (domínio) e
gerar uma imagem **og:image** para compartilhamento.

## Estrutura
- `src/layouts/Base.astro` — shell, fontes, SEO, motion (reveal acessível)
- `src/components/` — `Nav`, `Abertura`, `Abordagem`, `Territorio`, `Sobre`, `Contato`, `Fechamento`, `Footer`
- `src/assets/` — logo (original + versão transparente) e retratos
- `scripts/` — utilitários de dev (preparo da logo, screenshots, checagem). Não afetam o build.

## Ética da comunicação
A área **Nutrologia** pode ser citada; o **título** "nutróloga / especialista em
Nutrologia" **não** pode ser afirmado (depende de RQE). Ela é **médica**. Ver
`PRODUCT.md → Design Principles → Área sim, título não`.
