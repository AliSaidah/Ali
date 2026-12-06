# 03 Agency · memória do projeto (site da própria agência)

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz.

## Situação
- Site pronto, no estilo do logo (preto, Oxanium + Geist, ponto roxo #7C5CFF). Logo vetorizado em `src/lib/logo.ts`.
- Projeto na Cloudflare Pages: **`03agency`** (criado pelo usuário; `03agency.pages.dev`). Sem modo prévia (é o site da agência). O script `npm run deploy` já usa esse nome, mas o upload pelo wrangler não funciona neste ambiente: o usuário sobe o zip.
- **Domínio na Cloudflare (05/12):** zona `03agency.com.br` criada (servidores DNS `dana.ns.cloudflare.com` e `eugene.ns.cloudflare.com`), CNAME `@` e `www` → `03agency.pages.dev` (com proxy) e os dois domínios adicionados ao projeto. **Ativo desde 05/12 (~23h40 UTC):** zona e os dois domínios do Pages com status "active".
- O simulador é uma **demonstração do conceito**, não um construtor de sites: manter o selo "Demonstração" e o texto explicando que o site real é feito pela 03.
- **Página refeita para vender (05/12)**, porque o usuário achou que a versão anterior "não vendia": topo com o resultado ("O site que a sua clínica merece.") e promessas logo abaixo do botão; seção da dor ("Sua clínica ainda depende só do Instagram?"); **antes e depois da presença online** (controle deslizante: link da bio genérico × site da 03, nunca de paciente); simulador; o que vem; **garantia** em faixa roxa ("Prévia grátis no mesmo dia. Você só paga se aprovar."); perguntas; fechamento. A seção "Processo" saiu (o simulador já mostra os 3 passos).
- Decisões do usuário: **sem preço** ("peça seu orçamento" pelo WhatsApp), **sem portfólio real até vender** (TRIA e Carolina só depois de autorização), **prévia no mesmo dia** e "só paga se aprovar".
- **Ordem de venda definida pelo usuário (05/12):** 1 topo (promessa + CTA) → 2 problema/dor → 3 antes e depois (solução visual) → 4 exemplo real (prova, agora com contexto) → 5 como funciona a prévia (tira o medo) → 6 o que vem (valor) → 7 prévia grátis no mesmo dia (risco zero + CTA) → 8 perguntas (objeções) → 9 CTA final.
- **Cores (05/12):** **Um fundo só** em todas as seções (grafite com leve tom roxo `#0D0B13` e brilhos roxos suaves no `main`); o usuário não quer faixas alternando preto/branco/roxo, nem tudo branco (padrão demais) nem preto chapado. Roxo só como detalhe; a garantia é um cartão com borda roxa.
- **Foco: clínicas de estética** (nicho da agência). Textos, estilos do simulador (Noir, Linho, Rosé), aviso "São só exemplos, o tema a gente define com você" embaixo da telinha, "O que vem" e perguntas falam com clínicas.
- **Seção "Exemplo de um site nosso"** (depois do simulador): o site da TRIA de verdade, como "Clínica Aurora" (nome, logo em texto e fotos de banco trocados; cidade Campinas), em prints de página inteira rolando sozinhos dentro de uma janela de navegador e de um celular (`src/assets/exemplo-site-*.webp`, gerados da cópia em scratchpad `tria-ex`). Para atualizar: refazer a cópia a partir de `sites/tria-clinica`, trocar nome/logo/fotos e tirar os prints de novo.
- Processo em 03 passos: Você vê a prévia → Aprova e ajusta → No ar. No simulador, o "Como funciona" aparece na telinha: prévia pronta com o nome da clínica → anotações de ajuste → site no ar (cadeado, domínio, resultado do Google).
- **SEO/GEO:** a página é pré-renderizada no build (`scripts/prerender.mjs`, `src/entry-server.tsx`): HTML pronto para Google e robôs de IA, JSON-LD (ProfessionalService, WebSite, HowTo, FAQPage), `sitemap.xml`, `robots.txt` liberando GPTBot/ClaudeBot/PerplexityBot etc., `llms.txt`, imagem de compartilhamento `og-03.jpg`. Lighthouse celular (05/12): SEO 100, acessibilidade 100, boas práticas 100, desempenho 93.
- **Domínio: `03agency.com.br`** (comprado pelo usuário em 05/12/2026, no registro.br). Já configurado em `src/content.ts` → `agency.siteUrl = 'https://03agency.com.br'` (canonical, sitemap, robots, llms.txt e OG apontam para ele). `agency.googleVerification` fica vazio enquanto a verificação for por registro TXT no DNS.
- **Versão aprovada pelo usuário em 05/12** (prévia v7) e zip gerado em `entregas/03-agency-cloudflare.zip`.
- WhatsApp da agência: 5511932114092. Portfólio: só estilos conceito até os clientes autorizarem mostrar os sites reais.

## Pendências
- (Feito 05/12: zip aprovado no ar em `03agency.pages.dev`.) (Feito 05/12, ~21h UTC: o usuário trocou os servidores DNS no registro.br; pedida a verificação de ativação na Cloudflare; zona ainda "pending" aguardando propagação.)
- (Feito 06/12: Search Console verificado, propriedade Domínio; sitemap enviado com o endereço completo `https://03agency.com.br/sitemap.xml`, porque em propriedade Domínio o campo não completa o início.) Sitemap com status "Sucesso" no Search Console em 06/12. Próximo: Bing Webmaster (importar do Search Console), Perfil da Empresa no Google e site com várias páginas (proposta de 8 páginas enviada em 06/12, aguardando o OK).
- Lighthouse celular em 06/12: SEO 100, boas práticas 100, acessibilidade 96 (contraste do avatar "CA" no antes e depois), desempenho 64–70 neste ambiente (TBT ~1,5 s). Oferecido corrigir contraste e deixar mais leve; aguardando o usuário.
- Publicar quando o usuário autorizar.
- Decidir se mantém as frases "antes de qualquer pagamento" e "sem compromisso" e o selo "Aceitando novos projetos".
