# Eliane Borges · Clínica de Estética e Beleza · memória do projeto

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz.

## Cliente
- **Eliane Borges · Clínica de Estética e Beleza**, Rua Joaquim Manoel Pires, 661A, Jardim Pinheiros, São José do Rio Preto (SP).
  Prédio rosa, dividido com Evandro Lima Coiffeur e Dra. Patrícia Bueno.
- WhatsApp (17) 99633-0262 · Instagram @elianeborgesclinica (cerca de 3,8 mil seguidores, só Linktree, sem site no ar).
- Horário: terça a sábado, 8h às 18h. Slogan: "Sinta sua autoestima lá em cima."
- Serviços: limpeza de pele, microagulhamento, toxina botulínica, preenchimento (lábios, olheiras, bigode chinês),
  bioestimulador, enzimas, drenagem, massagem relaxante, depilação, manicure e nail design (Flávia Antunes), cabeleireiro.
- Equipe conhecida: Eliane (fundadora) e Flávia Antunes (nail designer). O "Beauty Day" de 30/11 foi "com a Dra. Aline Caserin" (injetáveis?).

## Situação (06/12/2026)
- **ARQUIVADO:** o usuário descobriu que a Eliane já tem site. A prévia não foi enviada nem publicada. Não retomar sem o usuário pedir.
- 09/12: pasta movida de `sites/eliane-borges` para `arquivados/eliane-borges`. Para reativar: mover de volta para `sites/` e rodar `npm install`.
- **Primeira prévia pronta** (modo prévia, `noindex`, selo da 03 Agency). **Não publicada.** Projeto Cloudflare previsto: `eliane-borges`.
- Arquivo de prévia: `npm run build:file` gera `dist-file/index.html` (HTML único, 1,4 MB), enviado ao usuário como `eliane-borges-previa.html`.
- Material de origem: PDF "Fotos para a prévia" (fotos do Instagram/Facebook). Fotos em `src/assets/` (importadas no código).
- Annia Studio (17/11/2026): o usuário viu o post; era só uma página **de referência/portfólio** ("só peguei vocês como referência"),
  não parece ter sido vendida. Ela segue sem site no ar, então o argumento "não encontrei um site" vale.
  Ela pode já ter visto uma proposta parecida: a força da nossa é ser feita com o material real dela (logo, fotos, slogan, endereço).

## Direção
- Conceito **"O espelho"** (autoestima = como você se vê). Espelho oval com moldura rose gold no topo, entre as palavras "auto" e "estima".
  Ao abrir, o espelho está embaçado: um dedo escreve o "eb" do logo no vapor e uma mão limpa, revelando a Eliane. No computador, o mouse limpa a névoa.
  "lá em cima." sobe letra por letra e continua subindo na rolagem.
- Instrument Serif (com itálico) + Jost. Pó de arroz, nude, rose gold, ameixa escura (texto e rodapé).
- Monograma "eb" vetorizado de uma arte do Instagram (`src/lib/logo.ts`); trocar pelo vetor original quando vier.
- Seções: topo do espelho → a clínica → cuidados (palavra grande que troca, com reflexo, fixa ao lado da lista) → quem cuida → endereço (fachada + mapa) → dúvidas → fechamento ameixa.

## Decisões de conformidade
- **Não usamos as fotos de antes e depois** do material (proibidas na publicidade da saúde) nem os preços do pôster (preço como chamariz).
- Não chamamos a Eliane de "Dra." no site até confirmar a formação e o registro profissional.
- Injetáveis: texto "realizados por profissional habilitada, com avaliação". Confirmar quem faz e o registro.
- JSON-LD `HealthAndBeautyBusiness` + `FAQPage` no `index.html`. `robots.txt` e `llms.txt` ficam para a versão final (a prévia é `noindex`).

## Pendências (CONFIRMAR com a clínica)
- Formação e registro da Eliane; quem faz os injetáveis (nome e registro).
- Se o cabeleireiro é da clínica ou do salão vizinho (Evandro Lima).
- CEP, logo em vetor, fotos originais em alta e autorização de uso; fotos do espaço por dentro.
- Revisar as descrições dos cuidados e as perguntas frequentes com a profissional responsável.
- Publicar só com autorização do usuário (`npm run deploy`).
