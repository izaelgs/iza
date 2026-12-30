# iza.dev.br — Portfólio

Site estático em [Astro 5](https://astro.build) com Tailwind CSS v4. Produção: **https://iza.dev.br**.

## Legado

Os arquivos do site anterior (HTML + Tailwind 3) estão em [`legacy/`](legacy/). O branch `main` histórico continua versionando o legado até o merge do refactor.

## Requisitos

- Node.js 20+ (recomendado 22+)
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra http://localhost:4321

## Build

```bash
npm run build
```

Saída em `dist/`.

## Preview do build

```bash
npm run preview
```

## Deploy

### Netlify (recomendado)

O repositório inclui [`netlify.toml`](netlify.toml): build `npm run build`, publish `dist`, Node 20. Após push em `main`, o deploy contínuo deve rodar sozinho.

No painel Netlify (**Site configuration → Build & deploy**), confira:

- **Base directory:** vazio (raiz do repo)
- **Build command:** `npm run build` (ou “Use `netlify.toml`”)
- **Publish directory:** `dist`
- **Branch to deploy:** `main`

Domínio customizado `iza.dev.br` em **Domain management**; previews usam `*.netlify.app` com a mesma `dist/`.

### Outros hosts

Publique o conteúdo de `dist/` (CapRover, Coolify, nginx, etc.). Configure o domínio `iza.dev.br` e certifique-se de que `public/og/default.png` seja substituído por uma imagem 1200×630 quando disponível.

## Branch de refactor

Trabalho Astro: `refactor/astro`

## Fase 2 (planejado)

- Seções **Sobre** e **Experiência** a partir de [`src/data/experience.stub.yaml`](src/data/experience.stub.yaml)
- Animações e identidade visual alinhadas à paleta em `legacy/index cores.txt`
- ~~i18n (PT primário, EN opcional)~~ — entregue: `/` (pt-BR) e `/en/` com detecção na Netlify Edge