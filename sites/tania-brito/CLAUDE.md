# Tânia Brito · memória do projeto

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz.

## Cliente
- **Tânia Brito, "Dra. da Beleza"**: estética facial e corporal em São José do Rio Preto (Alto Rio Preto).
  R. Floriano Peixoto, 3464. WhatsApp (17) 98119-9441. Instagram @taniabritodra (2.007 seguidores em 06/12/2026).
- Mais de 25 anos de experiência nacional e internacional em estética e cosmetologia, métodos próprios.
- Horário: terça a sexta 9h–20h, sábado 9h–16h (domingo e segunda fechado: confirmar).
- **Não tem site** (a bio do Instagram só tem o link do WhatsApp). O argumento "não encontrei um site seu" vale.
- Material: PDF da 03 Agency com textos e fotos do Instagram (06/12/2026).

## Situação (07/12/2026)
- Prévia pronta em modo prévia (noindex, selo "Quero este site"). **Zip entregue ao usuário em 07/12/2026** para subir na Cloudflare Pages
  (upload manual). Projeto na Cloudflare: **`tania-brito-previa`**, link **https://tania-brito-previa.pages.dev**
  (publicado pelo usuário em 07/12/2026, versão com o WhatsApp da 03 (17) 99788-0060). Confirmar se a Tânia respondeu.
- Prévia em HTML de arquivo único com o conteúdo real: `npm run build:html` gera `dist-html/index.html` (enviado ao usuário).
- Vídeos da rolagem (desktop e celular) enviados; o usuário usa no Instagram.
- A versão fictícia (demo como Artifact) foi descartada a pedido do usuário.

## Direção ("Espelho de porcelana e ouro")
- Base porcelana clara, ouro metálico da marca (dourado e creme são as cores dela), tabaco escuro no Day Spa e no rodapé.
- Gilda Display + Pinyon Script (a assinatura, como o "tb" da logo) + Jost.
- Momento uau: espelho oval com vapor de spa que o visitante desembaça com o cursor/dedo (canvas); limpa sozinho em zigue-zague ao entrar.
- Monograma "tb" vetorizado (`src/lib/mono-tb.ts`) se escreve em ouro na abertura. Títulos com palavra em escrita sobreposta.
- Seções: topo, quem atende, carta de cuidados (I–VIII), Pele de Porcelana (5 vagas de porcelana), Day Spa à luz de vela
  (brilho segue o cursor), Clube da Estética (12 meses se preenchendo), vale-presente ao vivo (cartão com folha de ouro,
  inclina com o mouse, monta a mensagem do WhatsApp), perguntas, contato com mapa.

## Correções de celular (07/12/2026)
- Texto que entrava linha por linha com máscara cortava letras e travava no iPhone: agora os parágrafos sobem inteiros.
  No toque, os títulos também só sobem (o efeito de tinta fica no computador); sem blend no vale-presente e sem vela piscando.

## Regras e cuidados deste cliente
- Sem preços (não achamos nenhum), sem antes e depois, sem depoimentos. O story repostado de cliente (PDF, foto 4) **não** foi usado.
- Fotos do Instagram dela (bandeja do Day Spa, sala, lábios) foram **tiradas** a pedido do usuário (ficaram feias). O espelho do topo e o
  Day Spa usam uma **ilustração de spa provisória** desenhada pela 03 (`src/fotos/spa-ilustracao.jpg`, `spa-velas.jpg`). A lista de cuidados
  não mostra mais foto no hover. Trocar pelas fotos originais da clínica quando chegarem.
- Para gerar foto com IA (Composio/Gemini), a carteira Composio está sem crédito (07/12/2026).
- Textos de serviços e perguntas foram escritos a partir das legendas, sem promessa de resultado: **a Tânia precisa revisar**.

## Pendências (pedir à Tânia se ela comprar)
- **Registro profissional e formação** (aparece "a incluir" no site). Confirmar **quem faz os injetáveis/preenchimento**
  e o conselho do responsável técnico (as regras de publicidade dependem disso). O título "Dra." é apelido da marca.
- Foto dela (retrato) para "Quem atende"; foto da fachada e da recepção; fotos originais em alta (as atuais são frames de reels).
- Detalhes do Clube da Estética e do vale-presente; CEP; domingo/segunda.
- Próximo passo de SEO: uma página por cuidado (drenagem, limpeza de pele, Day Spa, Pele de Porcelana, harmonização) no modelo `crosta-paes`.
