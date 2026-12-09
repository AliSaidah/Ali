# Padrão de criação de sites

Este repositório guarda os sites que vendemos para clientes. Cada site fica em
`sites/<nome-do-cliente>/`. Fale com o usuário em português.

## Uma conversa por projeto

O usuário abre **uma conversa separada para cada cliente**. A memória de cada projeto fica em
`sites/<cliente>/CLAUDE.md` (situação, decisões, preço, pendências). Ao começar, leia o arquivo
do cliente; ao terminar, atualize-o. Esta conversa principal cuida da 03 Agency e do dashboard.
Para um cliente novo, crie `sites/<cliente>/CLAUDE.md` no mesmo formato dos outros.

**Prévias arquivadas:** quando o cliente não tiver interesse, mova a pasta de `sites/<cliente>` para
`arquivados/<cliente>` (com `git mv`), anote o motivo em `arquivados/README.md` e no `CLAUDE.md` do cliente,
marque a linha do site como arquivada nas tabelas abaixo (sem apagar: o registro evita repetir ideias) e junte no `main`.

**Tudo no mesmo lugar (git):** cada conversa trabalha num ramo próprio, e um ramo não enxerga os outros.
Em 08/12, os ramos das prévias (Tânia, Bia, Nayara, Eliane) estavam soltos e as conversas não se viam.
Por isso, ao terminar o trabalho de um cliente, **junte o ramo da conversa no `main`** (com o OK do usuário),
para a próxima conversa já começar com todos os sites e com a memória principal atualizada. No `CLAUDE.md`
principal, só acrescente ou edite a linha do seu cliente nas tabelas; não apague linhas de outros sites.

## Nicho da agência: clínicas de estética

A 03 Agency foca em **clínicas de estética** (estética facial e corporal, harmonização, dermatologia
estética, clínicas integradas). Cuidados obrigatórios nesse nicho:

- **Publicidade da saúde:** sem fotos de antes e depois, sem promessa de resultado, sem preço
  como chamariz e sem depoimento de paciente. Os conselhos profissionais (CFM, CFO, CFBM, Coren
  e outros) restringem isso; confirme a regra do conselho do responsável técnico de cada clínica.
- Mostrar o **nome e o registro** do responsável técnico e dos profissionais.
- **Estrutura que vende e ranqueia:** uma página por procedimento ou área, equipe com registros,
  perguntas frequentes por procedimento, contato com WhatsApp de agendamento e mapa.
- **SEO local:** buscas do tipo "procedimento + cidade" (ex.: "harmonização facial Rio Preto"),
  dados estruturados de clínica (MedicalClinic / HealthAndBeautyBusiness), Perfil da Empresa no
  Google da clínica e o mesmo nome, endereço e telefone em todos os lugares.
- **GEO (aparecer nas respostas de IA):** textos claros que respondem dúvidas reais, perguntas
  frequentes, `llms.txt` e regras para robôs de IA no `robots.txt`.
- Conteúdo de saúde (blog, perguntas frequentes) é revisado pelos profissionais da clínica antes de publicar.
- **Skills de SEO e GEO** (em `.claude/skills/`, vindas de claude-seo e geo-seo-claude, licença MIT):
  `seo-local` e `seo-maps` (SEO local e Google), `seo-schema`, `seo-technical`, `seo-page`, `seo-audit`,
  `seo-content`, `seo-plan`, `seo-geo`; `geo-audit`, `geo-citability`, `geo-crawlers`, `geo-llmstxt`,
  `geo-schema`; e, para vender, `geo-prospect` (funil de clientes) e `geo-proposal` (proposta a partir
  de uma auditoria). Use antes de entregar um site e para prospectar clínicas. Os scripts rodam com
  `.claude/skills/seo/scripts/claude-seo run <script>` (na 1ª vez, `... claude-seo setup`).

## O padrão: sites premium

Os sites são produtos que vendemos. Precisam parecer feitos por uma agência de
alto padrão, algo que ninguém faz em 10 minutos.

Evite:
- visual de "apresentação de PowerPoint": blocos estáticos, centralizados, sem movimento;
- layouts genéricos de template;
- usar as cores do material do cliente (Canva, Instagram) só porque estão lá.

Exija:
- animações suaves e intencionais em toda a página;
- tipografia com personalidade, como de revista;
- uma ideia visual forte por site.

## Processo para cada cliente

O usuário manda informações sobre o negócio: link, Canva, Instagram, fotos, texto.
Antes de escrever código:

1. **Entenda o negócio:** o que vende, para quem, faixa de preço e o tom da marca.
   **Antes de tudo, confira se a clínica já tem site próprio** (busca no Google pelo nome + cidade, link da bio).
   Se tiver, avise o usuário antes de começar: as prévias da Eliane Borges e da Laser Dream Catanduva foram
   arquivadas porque a clínica já tinha site.
2. **Escolha o tipo de site** que combina com esse negócio. Por exemplo:
   - página única cinematográfica para um profissional;
   - catálogo para uma loja;
   - página de conversão para um serviço.
3. **Defina a direção visual** pensando no cliente, não no material recebido:
   - paleta de cores;
   - par de fontes (display + texto);
   - o "momento uau" do site.
   Use a skill `ui-ux-pro-max` como apoio, mas a decisão final é de design. Explique
   a escolha em poucas linhas.
4. **Use o conteúdo real do cliente:**
   - textos das legendas e do material dele;
   - todos os serviços;
   - links reais (WhatsApp com mensagem pronta, Maps, redes sociais).
   Nunca invente depoimentos, números ou prêmios.
5. Construa, confira e entregue (veja abaixo).

**Sempre em etapas do mesmo tamanho** (pedido do usuário, 09/12): divida o trabalho em partes
iguais, para ganhar eficácia (uma parte por vez, com commit ao fim de cada uma). **Não precisa parar
para pedir OK entre as etapas**: siga até o fim e entregue. Padrão para um site:
1. direção (negócio, tipo de site, paleta, fontes, momento uau, seções);
2. construção da primeira metade (estrutura, topo e primeiras seções);
3. construção da segunda metade (seções restantes, contato, celular);
4. conferência e entrega (tsc/build, screenshots, desempenho, vídeos e prévia em HTML).
Anote no `CLAUDE.md` do cliente em que etapa o trabalho parou.

## Stack padrão

- React + Vite + TypeScript (site estático, hospeda em qualquer lugar).
- GSAP (ScrollTrigger, SplitText) para animações. Lenis para rolagem suave.
- WebGL próprio para fundos vivos quando fizer sentido (ex.: `SilkCanvas.tsx`).
- Fontes via `@fontsource` (auto-hospedadas), nunca de CDN em tempo de execução.
- Todo o conteúdo do cliente em `src/content.ts`; cores em tokens no topo de `src/styles.css`.
- De um site anterior, reaproveite **só a infraestrutura**: `package.json`, `vite.config.ts`,
  `tsconfig.json`, `src/lib/motion.ts` (GSAP + Lenis), o padrão de `content.ts`, o selo de
  prévia e a lógica de carregamento de fontes. Seções, layout, CSS, fontes, paleta, abertura
  e movimento são escritos do zero para cada cliente.

## Vídeos (Remotion)

- Projeto de vídeos em `videos/` (Remotion 4, React): cada vídeo é uma composição em `videos/src/`.
  Rodar: `cd videos && npx remotion compositions` e `npx remotion render <id> out/<nome>.mp4`
  (`out/` não vai para o git; envie o MP4 ao usuário com `SendUserFile`).
- Skills do Remotion em `.claude/skills/remotion-*` (vindas de github.com/remotion-dev/skills):
  comece por `remotion-best-practices`; `remotion-create`, `remotion-markup`, `remotion-render`, `remotion-captions` etc.
- O navegador de renderização é baixado de `remotion.media` (liberado no ambiente). O Node só passa pelo proxy
  com `NODE_USE_ENV_PROXY=1` (ex.: `NODE_USE_ENV_PROXY=1 npx remotion browser ensure` depois de um `npm install` novo).
- Licença: gratuita para equipes de até 3 pessoas (`--license-key=free-license` se pedir); acima disso, licença paga.
- Ideias para vender: Reels/anúncio da 03, vídeo da prévia com o nome da clínica, site da clínica rolando no celular.
  Vídeo de clínica segue as mesmas regras da saúde: sem paciente, sem antes e depois, sem promessa de resultado.

## Cada site é único

O usuário não quer sites parecidos entre si. Antes de desenhar um site novo, leia o
**Registro de sites** abaixo e garanta que o novo seja diferente de todos os anteriores em:

- **estrutura:** ordem e tipo das seções, grid, como o hero é montado;
- **tipografia:** outro par de fontes (não repita família de display);
- **paleta:** outra base (clara/escura) e outros acentos;

Diferente não quer dizer ignorar a marca: fontes e cores precisam conversar com a
identidade do cliente (logo, materiais, espaço físico) e com o padrão premium. Na TRIA,
uma versão minimalista e "futurista" (grotesca + mono, cores frias) foi rejeitada por não
combinar com a marca.
- **abertura:** outro jeito de entrar (ou nenhuma abertura);
- **"momento uau":** outra ideia, nascida do conceito do cliente;
- **componentes-assinatura:** não repita os listados no registro (ex.: orbe com texto
  girando, marquee, foto em arco, logo gigante no rodapé, cursor personalizado).

Ao terminar, acrescente uma linha ao registro.

### Registro de sites

| Site | Direção | Fontes | Paleta | Abertura | Momento uau e assinaturas |
|---|---|---|---|---|---|
| `carolina-baron` | "Noir & champagne", cinematográfico escuro | Bodoni Moda + Manrope | noir, champagne, nude; pausas marfim | nome letra a letra + contador 000–100, sai como cortina | seda líquida em WebGL; seção do método travada com rolagem horizontal; marquee reativo; lista com card seguindo o cursor; foto em arco; orbe magnético com texto girando; logo gigante no rodapé; cursor personalizado; grão |
| `tria-clinica` | "Mente · Face · Corpo", três círculos que viram um; claro e premium, seguindo a identidade da clínica | Marcellus + Montserrat (caixa alta espaçada) | linho, cimento queimado (mente), conhaque (face), carvalho (corpo), cobre metálico, café no rodapé | três círculos se encontram e se fundem, logo surge no centro, sai por círculo que se fecha | diagrama de três círculos que se fundem (animação automática ao entrar na tela; a versão travada no scroll ficou lenta e foi rejeitada); texto que "ganha foco" (blur); marca-texto na rolagem; quatro cartões empilhados (sticky); galeria em que cada foto nasce de um círculo; foto do hero em círculo com anel de cobre; serviços em três colunas com bolinhas nas cores das frentes; linhas de contato que se preenchem |
| `03-agency` | site da própria agência: "Você vê o seu site pronto. Depois decide."; página de conversão, seguindo o logo (preto, traço geométrico arredondado, ponto roxo). Base escura como a Carolina, mas sem nada de serifa ou champagne | Oxanium (mesmas formas do logo) + Geist; Fraunces só nos mini-sites conceito | fundo único grafite arroxeado (#0D0B13) com brilhos roxos suaves, sem faixas alternando; roxo do ponto do logo (#7C5CFF) só nos detalhes | sem tela de abertura: o título do topo se monta (blocos de rascunho viram texto) e a marca 03 do logo, vetorizada, se monta ao fundo, tom sobre tom | várias páginas desde 06/12 (serviço, 4 tipos de clínica, como funciona, exemplo, perguntas, blog com 6 artigos, contato), com topo interno no mesmo gesto de rascunho, linhas-link que se enchem de roxo e abas com o endereço de cada página; home = página de venda: topo com resultado + promessas, seção da dor, **antes e depois da presença online** (controle deslizante link da bio × site), garantia em faixa roxa; ponto roxo do logo como ponto final dos títulos (aparece por último); simulador apresentado como **demonstração do conceito** (selo "Demonstração", texto deixando claro que o site real é feito pela 03; o usuário não quer que pareça um construtor de sites): o visitante digita o nome da clínica e vê um mini-site em 03 estilos de clínica (Noir, Linho, Rosé), com o **"Como funciona" em 3 passos na própria telinha** (prévia pronta com o nome → anotações de ajuste → site no ar com cadeado, domínio e resultado do Google; avançam sozinhos) e o WhatsApp leva o nome; página pré-renderizada com JSON-LD (ProfessionalService, HowTo, FAQ), llms.txt e robots.txt liberando robôs de IA; botões em vidro líquido claro (pílula, reflexo, brilho seguindo o mouse; sem desfoque nos fixos); passos com dígitos rolando (dígito em roxo); grade de cuidados que se enche de roxo no hover; perguntas em acordeão |
| `crosta-paes` | teste fictício: padaria artesanal em São José do Rio Preto, "Pão que leva tempo."; site de várias páginas (início, cardápio, assinaturas e encomendas, blog com 11 posts, sobre, contato) pré-renderizado para SEO | Young Serif + Instrument Sans | terracota da casca, creme de farinha, verde de alecrim, carvão no rodapé | sem tela de abertura; cortina de farinha entre páginas | foto do topo se abre como o corte na casca do pão; aviso ao vivo da "próxima fornada" (fuso de Brasília); cardápio com abas fixas, foto fixa ao lado e preços com pontilhado; formulário de encomenda que monta a mensagem do WhatsApp; barra de leitura nos posts |
| `santo-santo-santo` | revamp/vitrine da loja de presentes religiosos (loja real na Nuvemshop; os botões levam aos produtos e categorias de lá). "Santo, Santo, Santo." e o lacre do logo | Cormorant (com itálico) + Albert Sans | vinho profundo, dourado do lacre (#F6A830), vinho da rosácea (#9B3134), pergaminho, blush nas coleções | sem tela de abertura: o lacre do logo (vetorizado) carimba a foto do topo, com onda dourada, e a rosácea gira devagar | fotos recortadas no formato do lacre (topo e coleções, levemente inclinadas); prateleira de mais vendidos com rolagem lateral e setas; Natal com luzinhas piscando; missão em texto que acende com a rolagem; parcelas na mesma regra da loja |
| `eliane-borges` (**arquivado** 06/12, em `arquivados/`) | "O espelho": clínica de estética em Rio Preto, slogan "Sinta sua autoestima lá em cima."; página única clara, rosada e editorial | Instrument Serif (com itálico) + Jost | pó de arroz, nude, rose gold em gradiente, ameixa escura no texto e no fechamento | sem tela de abertura: o espelho oval do topo começa embaçado, o "eb" do logo é escrito no vapor e uma mão limpa, revelando a Eliane | espelho oval com névoa em canvas que o mouse limpa, entre "auto" e "estima"; "lá em cima." sobe letra por letra e segue subindo na rolagem; palavra grande dos cuidados que troca com reflexo de vidro, fixa ao lado da lista; fotos que entram de um oval para o retângulo; moldura fina deslocada nas fotos da equipe |
| `tania-brito` | "Espelho de porcelana e ouro": estética facial e corporal + spa da "Dra. da Beleza"; claro, seguindo o dourado e creme da marca | Gilda Display + Pinyon Script (assinatura) + Jost | porcelana, ouro metálico, creme; tabaco escuro no Day Spa e no rodapé; brilho âmbar de vela | sem tela de abertura: o monograma "tb" da logo, vetorizado, se escreve em ouro e o título sobe pela máscara | espelho oval com vapor de spa que o visitante desembaça com o cursor/dedo (canvas; limpa sozinho em zigue-zague); fotos em espelhos ovais de moldura dourada; títulos com palavra em escrita sobreposta e revelados como tinta; carta de cuidados em algarismos romanos; cinco "vagas" de porcelana; seção escura com luz de vela seguindo o cursor; ano de 12 meses se preenchendo (clube); vale-presente ao vivo com folha de ouro que inclina com o mouse e monta a mensagem do WhatsApp |
| `bia-rodrigues` | "Contorno sob medida": clínica de contorno corporal da esteticista Beatriz Rodrigues; claro, rosé, seguindo a marca (dourado/preto/rosa) | Instrument Serif (com itálico) + Jost | rosé claro, preto café, dourado metálico; seção rosa (Projeto Verão) e contato em "parede dourada" | o monograma B do logo se escreve em dourado (máscara no traço) e voa até o menu | linha dourada desenha o contorno (ombro, cintura, quadril) ao lado do retrato, com marcações e linha tracejada de molde, e depois a cintura se define; etapas do protocolo sobre uma onda dourada que se desenha; tratamentos com linha tracejada que se estende; fotos que sobem como tecido; legendas do Projeto Verão que "deslizam" com barra de tempo; brilho que passa uma vez na parede dourada; perguntas todas abertas em duas colunas |
| `nayara-camargo` | "O fio dourado": o monograma NC bordado no jaleco da Dra. Nayara (biomédica esteta, Rio Preto) vira linha de pontos; claro, feminino, editorial | Instrument Serif (com itálico) + Jost | pérola, rosa claro do jaleco, dourado (#A67C45), cacau rosado no texto; método em cacau escuro | sem tela de abertura: os quatro lados da moldura bordada se costuram em volta do retrato e a pergunta dela ("quando foi a última vez que você se escolheu?") sobe palavra por palavra, com costura dourada sob "escolheu" | moldura de pontos que se costura; agulha que atravessa a linha do método e acende as 3 etapas; nome "Nayara" bordado em pontos (revelado da esquerda para a direita); lista de cuidados com divisórias de pontos e WhatsApp com o nome do procedimento; página de revista com a pergunta sobre a foto; perguntas em formato de entrevista (abertas, sem acordeão); cartão de endereço desenhado com o monograma como alfinete |
| `marilia-alvino` (**arquivado** 09/12, em `arquivados/`) | "Regenerar": estética regenerativa em Rio Preto, especialista em cicatriz de acne; a pele como tecido de células que se renova; preto e branco como a camisa branca e a gravata preta do retrato dela | Italiana (caixa alta fina, como a logo) + Hanken Grotesk; Corinthia só na assinatura "Alvino" | branco-galeria frio, tinta preta, ouro velho só nos traços, cinza-pedra do anel da logo | sem tela de abertura: a rede de células nasce de um ponto, o retrato surge célula por célula (véu de Voronoi que se desfaz) e as letras do título se regeneram em ordem aleatória | topo dividido preto/branco com o título atravessando a divisa (tinta de um lado, papel do outro); rede de células (Voronoi) em WebGL que se divide onde o cursor/dedo passa; retrato recortado em formato de célula; cuidados como lâminas de microscópio com lente de células que se desenham; mapa de relevo com curvas de nível e pontos de leitura (cicatriz de acne); ficha da profissional; perguntas em lista + resposta grande ao lado; contato com aviso "aberto agora" (fuso de Brasília) |
| `laser-dream-catanduva` (**arquivado** 09/12, em `arquivados/`) | "O feixe": unidade franqueada da Laser Dream (depilação a laser) em Catanduva; página de conversão clara, nas cores da franquia | Bricolage Grotesque (eixo óptico; pesos 280 e 740 misturados, como o "laser" fino do logo) + Figtree | papel branco, tinta preta, ouro do logo (#D69E00), bloco inteiro amarelo-ouro (#F2B705); nude no Natal; áreas e contato em preto | sem tela de abertura: um feixe de laser dourado desce pelo topo, revela o título e a chama do logo desenhada em linhas de varredura e pousa como linha do horizonte | feixe de luz como fio condutor; seletor de áreas (o feixe atravessa o nome da área; tocar monta o pedido de avaliação no WhatsApp com as áreas escolhidas); "como funciona" com feixe que dispara em cada etapa; arte de Natal revelada por varredura; números da rede em bloco amarelo subindo por máscara; perguntas em cartões que abrem com varredura e ficam pretos; mapa desenhado como mira de laser (cruz de luz no endereço), Google só no clique; logo vetorizada com "laser" na cor do texto |

## Repertório de movimento

São exemplos, não uma lista para seguir. Escolha poucos, combine com o conceito do cliente,
invente novos e evite o que já está no registro acima:

- **Entrada:** tela de carregamento curta, com nome e contador, saindo como cortina.
- **Títulos:**
  - revelados palavra por palavra ou letra por letra, com máscara;
  - texto longo que "acende" conforme a rolagem.
- **Imagens:** fotos com revelação por clip-path e parallax.
- **Seções:**
  - seção travada com rolagem horizontal (desktop);
  - faixa marquee que reage à velocidade da rolagem.
- **Interação:**
  - cursor personalizado e botões magnéticos (só com mouse);
  - listas com card de prévia seguindo o cursor.
- **Acabamento:** grão sutil e barra de progresso de leitura.

**Desempenho (sem travadinhas na rolagem):**
- animações de desfoque (`filter: blur`) e de `clip-path` precisam limpar o estilo ao terminar
  (`clearProps`), senão cada letra ou foto fica com filtro ativo durante a rolagem;
- nada de `backdrop-filter` em elementos fixos (menu, selos, botões flutuantes);
- não anime variáveis CSS nem `box-shadow` na rolagem; anime só `transform` e `opacity`;
- prefira animações que tocam sozinhas ao entrar na tela; seção travada com scrub só quando
  for leve, e teste no celular;
- meça os quadros lentos com Playwright (rolagem + `requestAnimationFrame`) antes de entregar.
- **iPhone:** não use texto revelado linha por linha com máscara (`SplitText` com `mask: 'lines'`) em parágrafos:
  no iPhone corta acentos, descendentes e capitulares e trava a rolagem (problema na Tânia Brito). No toque
  (`pointer: coarse`), troque revelações por `clip-path` por subida + opacidade; tire `mix-blend-mode` e
  animações infinitas grandes. Teste no celular com a CPU 4x mais lenta (`Emulation.setCPUThrottlingRate`).

Sempre respeite `prefers-reduced-motion`, funcione bem no celular (sem rolagem
lateral e com botão flutuante de contato) e mantenha os alvos de toque com 44px ou mais.

## Conferência e entrega

- **Prévia primeiro, zip só depois de aprovado:** mostre cada versão ao usuário como prévia
  (build de arquivo único aberto no painel com `SendUserFile` e `display: render`). Só gere o zip
  de publicação depois que o usuário aprovar ("aprovado", "pode gerar o zip").

- Rode `npx tsc -b` e `npx vite build`. Tire screenshots no desktop (1440px) e no
  celular (iPhone 13) e corrija o que estiver quebrado.
- O usuário não consegue abrir o localhost da nuvem. Para ele ver o site:
  1. **Vídeo (sempre):** grave a rolagem com Playwright (`recordVideo`), converta para MP4 e
     envie, no desktop e no celular. Mostra as animações, e o usuário **posta esses vídeos
     no Instagram**: continue fazendo em todo site, com rolagem calma e as interações principais.
  2. **Prévia em HTML (sempre, com o conteúdo real):** em toda entrega e a cada alteração, gere um
     HTML de arquivo único (`vite-plugin-singlefile`; o script varia por site: `npm run build:html`,
     `build:file`...) com fotos e fontes embutidas, confira abrindo via `file://` no Playwright e
     **envie ao usuário** (`SendUserFile`). É só para ele ver: use o nome, as fotos e os contatos reais.
     **Não** faça versão com nome ou fotos fictícios e **não** publique como Artifact (o usuário pediu:
     gasta token e não precisa). Importe as imagens no código (`import foto from './foto.jpg'`),
     porque caminhos de `public/` não são embutidos.
  3. A versão real fica em `sites/<cliente>/`. Para rodar localmente:
     `npm install` e depois `npm run dev`, abrindo http://localhost:5173.
## Fluxo de venda (prévia de proposta)

O usuário vende assim: cria o site, manda o link para o dono do negócio e pergunta se ele quer comprar.

- **A prévia é sempre uma landing page (uma página só)**, rápida de fazer, para mostrar ao dono do
  negócio. Não monte várias páginas, blog ou SEO completo na prévia.
- **Depois da conversa com o cliente**, se ele comprar, o usuário define o formato:
  - **só a landing page** (a prévia vira o site final); ou
  - **site com várias páginas e SEO/GEO** (página por procedimento, blog, perguntas, pré-renderização;
    modelo `crosta-paes` e `03-agency`).
  O **preço** é definido pelo usuário depois; não proponha valores por conta própria.

- Todo site novo começa em **modo prévia**:
  - `preview.enabled = true` em `src/content.ts`, com o nome e o WhatsApp da agência
    (agência: **03 Agency**, WhatsApp `5517997880060`);
  - meta `robots` `noindex, nofollow` no `index.html`.
  O selo "Prévia feita para você" traz o botão "Quero este site", que abre o WhatsApp da agência.
- **Publicação (Cloudflare Pages, conta do usuário):**
  - Claude só publica **depois de o usuário autorizar aquela publicação** na conversa
    ("pode subir a TRIA"). Autorização vale só para o que foi pedido, uma vez; alteração
    nova precisa de nova autorização. Sem autorização, só prepare e mostre.
  - Cada site tem o script `npm run deploy` (build + `wrangler pages deploy dist
    --project-name=<pasta> --branch=main`). O nome do projeto é sempre o nome da pasta
    em `sites/`, e o link fica `https://<pasta>.pages.dev` (se o nome já existir na Cloudflare,
    ela acrescenta um sufixo; anote o link real na tabela).
  - Credencial: token de API da Cloudflare salvo no ambiente (host `api.cloudflare.com`), válido desde 05/12; o ambiente também libera `03agency.com.br`, `www.03agency.com.br` e `03agency.pages.dev` para conferir o site no ar, e `remotion.media` para o Remotion
    (Pages, DNS e Zone com Edit; Account Settings com Read). Chamadas da API funcionam direto com `curl`
    (o proxy injeta o token): criar zona, registros DNS, domínios personalizados do Pages, listar projetos.
  - **Limitação:** `wrangler pages deploy` falha no envio dos arquivos (erro 8000013), porque o proxy troca
    o token temporário de upload pelo token da conta. Por isso, **o upload do site é feito pelo usuário**
    (zip no painel do Pages); a configuração de domínio e DNS fica com o Claude, pela API.
  - Depois de publicar, abra o link, confira no celular (iPhone 13) e atualize a tabela
    **Publicações** abaixo.

### Publicações

| Site | Projeto Cloudflare | Link | Situação | Última publicação |
|---|---|---|---|---|
| `carolina-baron` | `carolina-baron` | (definido na 1ª publicação) | prévia, não publicada | — |
| `tria-clinica` | `tria-clinica` (Pages, upload manual do zip) | https://tria-clinica.pages.dev | prévia publicada, link pronto para enviar à clínica | 2026-11-23 |
| `03-agency` | `03agency` (Pages; criado pelo usuário) | https://03agency.com.br (também www e https://03agency.pages.dev) | v10 no ar (várias páginas + botões de vidro; upload manual do zip), conferida em 06/12: 17 páginas 200, 404 certo, sitemap com 17 endereços, cache dos assets; domínio ativo desde 05/12; Search Console (TXT) e Bing na conta pessoal | 2026-12-06 |
| `crosta-paes` | `crosta-paes` (Pages, upload manual do zip) | https://crosta-paes.pages.dev | teste com dados fictícios (aviso no rodapé), publicado e verificado no Google Search Console (arquivo HTML) | 2026-11-28 |
| `santo-santo-santo` | `santo-santo-santo` | (definido na 1ª publicação) | prévia, não publicada | — |
| `eliane-borges` | — | — | **arquivado** (06/12): a clínica já tem site; prévia não enviada nem publicada. Código em `arquivados/eliane-borges` | — |
| `tania-brito` | `tania-brito-previa` (Pages, upload manual do zip) | https://tania-brito-previa.pages.dev | prévia publicada pelo usuário; selo com o WhatsApp da 03 (17) 99788-0060 | 2026-12-07 |
| `bia-rodrigues` | `bia-rodrigues` (Pages, criado pela API; upload manual do zip) | https://bia-rodrigues.pages.dev | projeto criado; zip entregue ao usuário para upload (o envio pelo wrangler falha no proxy) | — |
| `nayara-camargo` | `nayara-camargo` | (definido na 1ª publicação) | prévia, não publicada | — |
| `marilia-alvino` | — | — | **arquivado** (09/12): a profissional não teve interesse; o usuário tirou a prévia do ar. Código em `arquivados/marilia-alvino` | — |
| `laser-dream-catanduva` | — | — | **arquivado** (09/12): a unidade já tem site; prévia não enviada nem publicada. Código em `arquivados/laser-dream-catanduva` | — |

- Quando o cliente comprar: `preview.enabled = false`, remova a meta `robots`, peça as fotos
  originais e a autorização de uso, e coloque no domínio do cliente.

- **Sites com várias páginas e SEO** (só quando o cliente fechar esse formato; modelo: `crosta-paes`): cada página é pré-renderizada em HTML próprio
  (`vite build --ssr` + `scripts/prerender.mjs`), com título, descrição, canonical, Open Graph e JSON-LD por página
  (`src/seo.ts`), `sitemap.xml` com imagens, `robots.txt`, `404.html`, `_headers` e um relatório de SEO no build.
  Confira com Lighthouse (celular) antes de entregar.

- Fotos de cliente vão em `public/`. Se vierem de print de tela, recorte bem e avise
  que os originais em alta resolução ficam melhores.
