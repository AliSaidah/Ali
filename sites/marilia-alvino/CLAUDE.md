# Marília Alvino · Estética Regenerativa · memória do projeto

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz (regras gerais da 03 Agency).

## Cliente
- **Marília Alvino**, estética regenerativa em São José do Rio Preto (SP). Conselho e registro: **CONFIRMAR**.
- Instagram **@mari.alvino** (verificado, 1.897 seguidores, 147 posts em 07/12/2026). WhatsApp **(17) 99758-5065** (dos posts).
- Endereço: R. José Augusto Caobianco, 274 (cadastro no Places, 08/12; CONFIRMAR).
- Horário: seg a sex, 9h às 19h; sáb, 9h às 13h30; dom fechado (Places; CONFIRMAR).
- Bio: "Nova era da Estética Regenerativa & Rejuvenescimento". Link da bio = bio.site/mariliaalvino (só links): o pitch "não encontrei um site" vale.
- Serviços: Botox, Bioestimulador, Preenchimento HOF, **Cicatriz de acne (especialidade)**, Limpeza de pele, Microfocado (lifting sem agulha). Sem preços.
- Marca: preto + dourado + branco; logo "MARÍLIA" em serifa de caixa alta com assinatura dourada em script.
- Material de origem: PDF da 03 Agency (08/12/2026). Fotos: só o retrato do perfil (180 px, com o anel do Instagram) e a logo (~100 px). O resto do Instagram é antes/depois de pacientes: **não usar**.

## Etapas (regra: partes iguais; o usuário não precisa aprovar cada uma)
1. Direção: feita em 09/12.
2. Construção, 1ª metade (estrutura, topo, manifesto, serviços): feita em 09/12.
3. Construção, 2ª metade (especialidade, sobre, perguntas, contato, celular): feita em 09/12.
4. Conferência e entrega (build, screenshots, desempenho, vídeos, HTML): feita em 09/12.

## Situação (09/12/2026)
- Prévia pronta (modo prévia, sem indexação). **Não publicada e ainda não enviada à clínica.**
- Entregues ao usuário: prévia em HTML de arquivo único, vídeo desktop (58 s) e vídeo celular (48 s).
- 09/12: zip de publicação entregue (build de `dist`, modo prévia com noindex), para o usuário enviar no Cloudflare Pages.
- Desempenho: sem o canvas, 0 quadros lentos (desktop e iPhone com CPU 4x). O canvas WebGL pesa só no navegador de teste
  (sem GPU, renderização por software); por isso o shader foi simplificado e ganhou qualidade adaptativa
  (desenha com menos pixels se os quadros passarem de 24 ms). Conferir num iPhone real quando publicar.

## Decisões (direção de 09/12, construída assim)
- Tipo: landing page de uma página só (prévia).
- Conceito **"Regenerar"**: a pele vista como um tecido de células que se renova. Rede de células (Voronoi) em
  linhas douradas sobre preto, viva em WebGL: as células se dividem devagar e, onde o cursor/dedo passa, nascem
  células novas. Referência ao look dela na foto: camisa branca e gravata preta (editorial de moda, preto e branco).
- Paleta: branco-galeria frio (não creme), tinta preta, ouro velho só nos traços finos, cinza-pedra do anel da logo.
- Fontes: **Italiana** (display, caixa alta fina como a logo) + **Hanken Grotesk** (texto) + **Corinthia** só na
  assinatura "Alvino" em dourado (como o script da logo).
- Abertura: sem tela de carregamento; o topo dividido preto | branco (camisa e gravata) e o retrato surge célula por célula.
- Fotos: retrato recortado num formato de célula (polígono de 7 lados), em tamanho contido por causa da baixa resolução
  (ampliado de 158 px para 632 px a partir do print; pedir o original).
- Seções: topo preto | branco → manifesto (frase da bio, letras que surgem em ordem aleatória; "Disfarçar × Estimular")
  → cuidados como 6 lâminas de microscópio (etiqueta + lente com células que se desenham) → cicatriz de acne com
  mapa de relevo (curvas de nível que se desenham, pontos de leitura A1/B2/C3) e 3 passos → ficha da profissional
  → perguntas (lista + resposta grande ao lado) → contato escuro com células, aviso "aberto agora" no horário de
  Brasília, tabela de horário e mapa que só carrega no clique → rodapé.
- Sem preço, sem antes e depois, sem depoimento, sem promessa de resultado.

## Pendências (CONFIRMAR)
- Conselho e número do registro (biomédica? enfermeira? dentista?).
- Endereço e horário (vieram do Places).
- Logo original e fotos em alta resolução; fotos do espaço sem pessoas (destaque "Clínica").
- Descrição dos procedimentos e das perguntas: revisar com ela.

## Ao terminar uma conversa
Atualize "Etapas", "Situação" e as pendências aqui.
