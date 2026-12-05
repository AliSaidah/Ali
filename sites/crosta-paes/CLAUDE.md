# Crosta Pães Artesanais · memória do projeto (TESTE)

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz.

## O que é
- **Padaria fictícia**, teste do usuário (competição de SEO com o primo). Cidade: São José do Rio Preto (SP).
- Endereço, horários e preços fictícios; WhatsApp = o da agência. Aviso de demonstração no rodapé.
- Fotos do Unsplash (licença livre). **Não criar Perfil da Empresa no Google** para um negócio que não existe (contra as regras do Google).

## Técnica
- Site de várias páginas pré-renderizado: `npm run build` faz `vite build`, `vite build --ssr` e `scripts/prerender.mjs` (gera HTML por página, `sitemap.xml` com imagens, `robots.txt`, 404 e relatório de SEO).
- SEO por página em `src/seo.ts` (título, descrição, canonical, OG, JSON-LD de Bakery, Menu, FAQ, BlogPosting, Breadcrumb). Conteúdo em `src/content.ts` (11 posts, 2 focados em Rio Preto).
- Lighthouse celular (28/11): SEO 100 em todas as páginas, acessibilidade 98–100, desempenho 93–99.

## Situação (28/11/2026)
- Publicado em https://crosta-paes.pages.dev (upload manual do zip). Observação (05/12): na conta Cloudflare, o projeto Pages listado se chama `crostapadaria` (`crostapadaria.pages.dev`); confirmar com o usuário qual link vale.
- **Verificado no Google Search Console** com o arquivo `public/google96e352261aba00c7.html` (propriedade "Prefixo do URL").
- Pendente: o usuário enviar o `sitemap.xml` e pedir indexação. Na última tentativa apareceu "URL not in property" (provavelmente estava com a propriedade errada selecionada); pedimos prints da lista de propriedades.
