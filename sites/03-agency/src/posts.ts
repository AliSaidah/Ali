// Blog da 03 Agency: artigos para donos de clínicas de estética.
// Regras: nada de números inventados, nada de promessa de resultado, nada de regra de conselho
// citada com número de resolução sem conferir. Na dúvida, mandar confirmar com o conselho.
import type { Block, QA } from './content';

export type Post = {
  slug: string;
  title: string;
  seoTitle?: string;     // <title> quando o título passa de ~60 caracteres
  description: string;   // meta description (até ~155)
  date: string;          // AAAA-MM-DD
  tag: string;
  summary: string;       // resumo no topo (bom para o Google e para as IAs)
  body: Block[];
  faq: QA[];
};

export const posts: Post[] = [
  {
    slug: 'o-que-clinica-de-estetica-pode-colocar-no-site',
    title: 'O que a clínica de estética pode (e não pode) colocar no site',
    seoTitle: 'O que a Clínica de Estética Pode Colocar no Site',
    description: 'Antes e depois, preço, depoimentos e registro dos profissionais: o que entra e o que fica fora do site de uma clínica de estética, pelas regras da saúde.',
    date: '2026-12-06',
    tag: 'Regras da saúde',
    summary: 'O site de uma clínica de estética é publicidade em saúde. Por isso, o caminho seguro é: mostrar quem atende (nome e registro), explicar os procedimentos sem prometer resultado e deixar de fora antes e depois, preço como chamariz e depoimentos de pacientes. Cada conselho tem a sua regra; confirme a do responsável técnico.',
    body: [
      { h2: 'Por que o site de clínica tem regras' },
      { p: 'Quem faz procedimentos estéticos é profissional de saúde: médico, dentista, biomédico, enfermeiro, fisioterapeuta, farmacêutico. Cada um responde a um conselho (CFM, CFO, CFBM, Cofen, Coffito, CFF), e todos eles têm normas sobre publicidade. O site entra nessas normas do mesmo jeito que o Instagram.' },
      { p: 'As regras não são iguais entre os conselhos e mudam com o tempo. Por isso, a recomendação é sempre a mesma: confirme a norma do conselho do responsável técnico da clínica antes de publicar.' },
      { h2: 'O que pode (e deve) estar no site' },
      { list: [
        'Nome e número de registro do responsável técnico e de cada profissional.',
        'Explicação de cada procedimento: o que é, para quem é indicado, como é feito e os cuidados.',
        'Fotos do espaço da clínica e da equipe.',
        'Endereço, horários, mapa e WhatsApp para agendar.',
        'Perguntas frequentes respondidas com clareza.',
        'Conteúdo educativo, revisado pelos profissionais da clínica.',
      ] },
      { h2: 'O que fica de fora' },
      { list: [
        'Fotos de antes e depois de pacientes: restritas pelos conselhos e, em vários casos, proibidas.',
        'Promessa de resultado ("rejuvenesça 10 anos", "resultado garantido").',
        'Preço, desconto ou promoção como chamariz.',
        'Depoimentos de pacientes usados como propaganda.',
        'Termos como "o melhor", "o único" ou "o mais procurado".',
      ] },
      { tip: 'Dúvida comum: avaliações no Perfil da Empresa no Google são feitas pelas próprias pacientes, na plataforma do Google. Isso é diferente de pegar um depoimento e usar como propaganda no site.' },
      { h2: 'Como fazer um site bonito dentro das regras' },
      { p: 'Sem antes e depois, o que vende é o padrão da clínica: um site com design à altura do atendimento, fotos boas do espaço, profissionais apresentados com nome e registro e explicações que tiram as dúvidas da paciente antes da avaliação. É isso que passa confiança.' },
      { p: 'Na 03, todo site sai assim: sem antes e depois, sem promessa e sem preço como chamariz, com a equipe e os registros à vista, e com os textos de saúde revisados pela clínica antes de ir ao ar.' },
    ],
    faq: [
      { q: 'Posso colocar o valor da consulta no site?', a: 'Depende do conselho. Muitos vetam o preço como forma de atrair pacientes. O caminho mais seguro é deixar o orçamento para a conversa no WhatsApp.' },
      { q: 'Preciso mostrar o registro de todos os profissionais?', a: 'É o recomendado: o responsável técnico em destaque e cada profissional com o próprio registro, junto dos procedimentos que faz.' },
    ],
  },
  {
    slug: 'site-ou-instagram-clinica-de-estetica',
    title: 'Site ou só Instagram: do que a clínica de estética precisa?',
    description: 'Instagram mostra o dia a dia; o site é o que a paciente encontra no Google e no ChatGPT. Entenda o papel de cada um na clínica de estética.',
    date: '2026-12-06',
    tag: 'Presença online',
    summary: 'O Instagram é ótimo para quem já segue a clínica. O site é o que aparece para quem ainda não conhece: quem pesquisa no Google, no Maps ou pergunta para uma IA. Os dois se completam, e o link da bio deve levar para o site.',
    body: [
      { h2: 'O que o Instagram faz bem' },
      { p: 'O Instagram mostra o dia a dia da clínica, aproxima a equipe das pacientes e mantém a marca lembrada. Para quem já segue, é o canal mais natural.' },
      { h2: 'O que o Instagram não faz' },
      { list: [
        'Não aparece bem quando alguém pesquisa "harmonização facial + cidade" no Google.',
        'Não organiza os procedimentos: a informação se perde no feed.',
        'Não é lido pelo ChatGPT e outras IAs do mesmo jeito que um site.',
        'Não é seu: o alcance depende das regras da plataforma.',
      ] },
      { h2: 'O que o site faz' },
      { p: 'O site é a casa da clínica na internet. Ele responde à pergunta que a paciente faz antes de agendar: quem atende, o que faz, onde fica e como marcar. Com uma página por procedimento, cada busca no Google tem uma página certa para aparecer.' },
      { p: 'E é o site, com textos claros e perguntas respondidas, que o Google e as IAs usam como fonte quando alguém pergunta onde fazer um procedimento.' },
      { h2: 'O link da bio' },
      { p: 'A lista de botões do link da bio funciona, mas é igual à de todo mundo e não mostra o padrão do atendimento. Troque por um link para o site: a paciente vê a clínica, o procedimento e agenda pelo WhatsApp sem sair do celular.' },
      { tip: 'Resumo prático: mantenha o Instagram para o relacionamento e use o site para ser encontrada e para converter quem chega.' },
    ],
    faq: [
      { q: 'Clínica pequena precisa de site?', a: 'Precisa até mais: é o site que faz uma clínica nova aparecer no Google para quem ainda não conhece o perfil dela.' },
      { q: 'O site substitui o Instagram?', a: 'Não. Os dois se completam: o Instagram aproxima, o site é encontrado e converte.' },
    ],
  },
  {
    slug: 'como-aparecer-no-google-maps-clinica',
    title: 'Como fazer a clínica de estética aparecer no Google Maps',
    seoTitle: 'Como a Clínica de Estética Aparece no Google Maps',
    description: 'Passo a passo do Perfil da Empresa no Google para clínicas de estética: categoria, endereço, fotos, avaliações e a ligação com o site da clínica.',
    date: '2026-12-06',
    tag: 'Google',
    summary: 'Quem aparece no Google Maps é quem tem o Perfil da Empresa no Google completo e verificado, com a categoria certa, fotos, horários e avaliações, e o mesmo nome, endereço e telefone do site.',
    body: [
      { h2: '1. Crie e verifique o Perfil da Empresa' },
      { p: 'Entre em business.google.com com a conta da clínica (não a pessoal) e cadastre o nome exatamente como aparece na fachada e no site. O Google pede uma verificação, que pode ser por vídeo, telefone ou código, conforme o caso.' },
      { h2: '2. Escolha a categoria certa' },
      { p: 'A categoria principal é a que mais pesa. Escolha a que descreve a clínica (por exemplo, clínica de estética ou dermatologista) e use as categorias secundárias para as outras frentes.' },
      { h2: '3. Nome, endereço e telefone iguais em todo lugar' },
      { p: 'O Google cruza as informações do perfil, do site e das redes. Se o telefone ou o endereço estiverem diferentes em algum lugar, ele confia menos. Use exatamente os mesmos dados no site, no perfil e no Instagram.' },
      { h2: '4. Complete tudo' },
      { list: [
        'Horários de funcionamento (e os especiais em feriados).',
        'Fotos da fachada, da recepção, das salas e da equipe.',
        'Lista de serviços com uma descrição curta de cada procedimento.',
        'Link para o site e para o WhatsApp.',
      ] },
      { h2: '5. Avaliações' },
      { p: 'Peça para as pacientes avaliarem no Google depois do atendimento e responda todas, inclusive as negativas, com educação. As avaliações ficam na plataforma do Google e ajudam no Maps.' },
      { h2: '6. Ligue o perfil ao site' },
      { p: 'O perfil leva para o site, e o site confirma os dados do perfil, com o mapa incorporado e os dados da clínica organizados para o Google (dados estruturados). Um reforça o outro.' },
      { tip: 'Nos sites da 03, a gente já deixa os dados da clínica organizados para o Google e ajuda a configurar o Perfil da Empresa.' },
    ],
    faq: [
      { q: 'Clínica que atende só com hora marcada pode ter perfil?', a: 'Pode. O perfil mostra o endereço e os horários, e a paciente agenda pelo WhatsApp ou pelo site.' },
      { q: 'Quanto tempo leva para aparecer no Maps?', a: 'Depois da verificação, o perfil costuma aparecer em poucos dias. A posição nas buscas depende da distância, da relevância e das avaliações.' },
    ],
  },
  {
    slug: 'o-que-um-site-de-clinica-de-estetica-precisa-ter',
    title: 'O que um site de clínica de estética precisa ter',
    description: 'Lista do que não pode faltar no site de uma clínica de estética: página por procedimento, equipe com registro, WhatsApp, mapa, perguntas e SEO local.',
    date: '2026-12-06',
    tag: 'Site',
    summary: 'Um bom site de clínica de estética tem: página inicial clara, uma página por procedimento, equipe com registro, perguntas frequentes, WhatsApp com mensagem pronta, mapa, versão de celular rápida e os dados organizados para o Google.',
    body: [
      { h2: '1. Uma página inicial que explica em segundos' },
      { p: 'Quem é a clínica, o que faz e onde fica. A paciente decide em poucos segundos se continua, e quase sempre está no celular.' },
      { h2: '2. Uma página por procedimento' },
      { p: 'É o item que mais faz diferença no Google. Cada procedimento com a sua página: o que é, indicação, como é feito, cuidados, perguntas frequentes e o botão para agendar.' },
      { h2: '3. Equipe com nome e registro' },
      { p: 'Foto, formação e número do conselho de cada profissional, com o responsável técnico em destaque. Passa confiança e segue as regras da saúde.' },
      { h2: '4. Perguntas frequentes' },
      { p: 'As dúvidas que chegam no direct, respondidas no site. Além de poupar tempo da recepção, é o tipo de texto que o Google e as IAs mais citam.' },
      { h2: '5. WhatsApp com mensagem pronta' },
      { p: 'O botão de agendar abre o WhatsApp já com o procedimento escrito. A paciente só aperta enviar.' },
      { h2: '6. Endereço, mapa e horários' },
      { p: 'Com o mapa incorporado e os mesmos dados do Perfil da Empresa no Google.' },
      { h2: '7. Rápido no celular' },
      { p: 'Site lento perde a paciente antes de carregar. Imagens leves, cadeado de segurança (HTTPS) e botões fáceis de tocar.' },
      { h2: '8. Dados organizados para o Google' },
      { p: 'Título e descrição em cada página, dados estruturados de clínica, mapa do site (sitemap) e liberação para os robôs de busca e de IA.' },
      { h2: '9. Dentro das regras da saúde' },
      { p: 'Sem antes e depois, sem promessa de resultado e sem preço como chamariz.' },
      { tip: 'Todos os sites da 03 saem com esses nove itens.' },
    ],
    faq: [
      { q: 'Preciso de blog no site da clínica?', a: 'Não é obrigatório, mas ajuda a aparecer em mais buscas. Se tiver, os artigos de saúde devem ser revisados pelos profissionais da clínica.' },
      { q: 'Posso ter agendamento online em vez do WhatsApp?', a: 'Pode. O site pode levar para o sistema de agenda da clínica. Para a maioria das clínicas, o WhatsApp converte melhor.' },
    ],
  },
  {
    slug: 'clinica-de-estetica-no-chatgpt',
    title: 'Como a clínica de estética pode aparecer nas respostas do ChatGPT',
    seoTitle: 'Como a Clínica de Estética Aparece no ChatGPT e nas IAs',
    description: 'Cada vez mais pacientes perguntam ao ChatGPT onde fazer um procedimento. Veja o que faz uma clínica de estética ser citada pelas IAs.',
    date: '2026-12-06',
    tag: 'IA',
    summary: 'As IAs citam sites que elas conseguem ler e que respondem perguntas com clareza. Para a clínica aparecer: site liberado para os robôs de IA, textos que respondem dúvidas reais, dados da clínica organizados e presença consistente no Google e nas redes.',
    body: [
      { h2: 'Como as IAs escolhem o que citar' },
      { p: 'Quando alguém pergunta "onde fazer harmonização facial em Rio Preto?", ferramentas como ChatGPT, Gemini, Perplexity e Copilot buscam na internet e montam uma resposta com as fontes que encontram. Elas preferem páginas claras, que respondem exatamente à pergunta, de empresas que aparecem com os mesmos dados em vários lugares.' },
      { h2: '1. Deixe as IAs lerem o site' },
      { p: 'O arquivo robots.txt do site diz quais robôs podem entrar. Muitos sites bloqueiam os robôs de IA sem saber. Libere os principais (como GPTBot, ClaudeBot e PerplexityBot) e o do Bing, que alimenta várias dessas ferramentas.' },
      { h2: '2. Responda perguntas de verdade' },
      { p: 'Páginas de procedimento com perguntas frequentes, escritas em frases diretas, são o formato que as IAs mais aproveitam. Exemplo: "A toxina botulínica é aplicada em minutos, e a clínica orienta os cuidados depois." Clareza vale mais do que texto bonito e vago.' },
      { h2: '3. Organize os dados da clínica' },
      { p: 'Dados estruturados (o código que diz ao Google que a página é de uma clínica, com endereço, horários e profissionais) e um arquivo llms.txt, um resumo do site em texto simples para as IAs.' },
      { h2: '4. Esteja em mais lugares' },
      { list: [
        'Perfil da Empresa no Google completo e com avaliações.',
        'Cadastro no Bing Webmaster Tools.',
        'O mesmo nome, endereço e telefone no site, no Google e no Instagram.',
        'Menções em sites da sua cidade e da sua área.',
      ] },
      { tip: 'Os sites da 03 já saem com robôs de IA liberados, llms.txt, dados estruturados e perguntas frequentes por procedimento.' },
    ],
    faq: [
      { q: 'Dá para pagar para aparecer no ChatGPT?', a: 'Não existe um anúncio que garanta isso. O que funciona é ter um site que as IAs leiam e uma presença consistente na internet.' },
      { q: 'O que é llms.txt?', a: 'Um arquivo de texto na raiz do site que resume quem é a empresa e quais são as páginas principais, num formato fácil para as IAs lerem.' },
    ],
  },
  {
    slug: 'quanto-custa-site-para-clinica-de-estetica',
    title: 'Quanto custa um site para clínica de estética? O que define o valor',
    seoTitle: 'Quanto Custa um Site para Clínica de Estética?',
    description: 'O que define o valor de um site para clínica de estética: páginas, procedimentos, textos, blog, domínio, hospedagem e manutenção. Saiba o que perguntar.',
    date: '2026-12-06',
    tag: 'Investimento',
    summary: 'O valor de um site de clínica depende principalmente do número de páginas e procedimentos, de quem escreve os textos, se tem blog e se inclui manutenção. Também conta o que vem junto: domínio, hospedagem, SEO e o cuidado com as regras da saúde.',
    body: [
      { h2: 'O que mais pesa no valor' },
      { list: [
        'Número de páginas: uma página por procedimento é o que traz pacientes pelo Google, e cada uma dá trabalho.',
        'Textos: se a clínica manda tudo pronto ou se a agência escreve.',
        'Design: modelo pronto ou criado do zero para a identidade da clínica.',
        'Blog: se o site terá artigos e quantos.',
        'Manutenção: ajustes avulsos ou um plano mensal.',
      ] },
      { h2: 'Custos que vêm junto' },
      { p: 'O domínio (o endereço .com.br) é registrado no registro.br e tem uma anuidade. A hospedagem pode ter custo mensal ou não, dependendo de como o site é feito. Pergunte sempre o que está incluído e em nome de quem o domínio fica: o certo é ficar no nome da clínica.' },
      { h2: 'O que perguntar antes de fechar' },
      { list: [
        'O domínio fica no nome da clínica?',
        'O site é feito do zero ou é um modelo?',
        'Tem uma página por procedimento?',
        'Os textos respeitam as regras do conselho?',
        'O site sai pronto para o Google (títulos, dados estruturados, sitemap)?',
        'Quem faz os ajustes depois, e quanto custa?',
      ] },
      { h2: 'Ver antes de pagar' },
      { p: 'Na 03, você recebe a prévia do site da sua clínica no mesmo dia, sem pagar nada. Gostou, a gente manda o orçamento sob medida. Não gostou, não paga.' },
    ],
    faq: [
      { q: 'Por que vocês não mostram o preço no site?', a: 'Porque cada clínica tem um número diferente de procedimentos e páginas. Mande o Instagram da clínica pelo WhatsApp que a gente responde com uma proposta sob medida.' },
      { q: 'Site barato de modelo pronto não serve?', a: 'Pode servir para começar, mas costuma ficar igual ao de outras clínicas e sem uma página por procedimento, que é o que traz paciente pelo Google.' },
    ],
  },
];

export const readMinutes = (p: Post) => {
  const words = p.body.map((b) => ('p' in b ? b.p : 'h2' in b ? b.h2 : 'tip' in b ? b.tip : b.list.join(' '))).join(' ').split(/\s+/).length + p.summary.split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};
