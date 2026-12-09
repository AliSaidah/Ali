# Laser Dream Catanduva · memória do projeto

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz (regras gerais da 03 Agency).

## Cliente
- **Laser Dream Catanduva**: unidade franqueada da rede **Laser Dream** (depilação a laser e estética, desde 2008,
  70+ unidades, 5 milhões+ de atendimentos). Carro-chefe: **depilação a laser**, pacotes por área.
- R. Manaus, 865, Centro, Catanduva (SP), CEP 15801-230. WhatsApp **(17) 98105-5257** (confirmado pelo Ali em 09/12).
  Seg a sex 8h às 20h; sáb 8h às 14h. Instagram **@laserdream.catanduva** (13,5 mil seguidores). Google: 4,8 (28 avaliações).
- Lema da rede: "Depilação a laser de alta tecnologia com o MELHOR PREÇO do Brasil!"
- **Franquia:** a rede já tem site (laserdream.com.br). O pitch é o site próprio da unidade, com agendamento direto.
  Um site próprio pode precisar seguir o manual da marca e ter o aval da franqueadora.
- Material de origem: PDF da 03 Agency (09/12/2026) com logo oficial e 2 artes do painel de Natal (02/12/2026).

## Situação (09/12/2026)
- **Prévia pronta** (4 etapas concluídas), em modo prévia e sem indexação. **Não publicada e ainda não enviada à unidade.**
- Entregues ao usuário: vídeo desktop, vídeo celular e prévia em HTML de arquivo único (cópias em `entregas/laser-dream-catanduva/`, fora do git).
- Conferência: tsc e build ok; desktop 1440 e iPhone 13 sem rolagem lateral; rolagem sem quadros lentos (celular com CPU 4x mais lenta);
  seletor de áreas gera "…avaliação para depilação a laser em: axilas e virilha."; alvos de toque com 44px.
- Próximo passo: o usuário mostra à unidade. Se aprovar, gerar o zip de publicação (projeto Cloudflare `laser-dream-catanduva`).

## Decisões
- Conceito **"O feixe"**: uma linha de luz dourada (o laser) que varre a página. Ela revela o título do topo de cima
  para baixo, desenha a chama do logo em linhas de varredura e vira o seletor de áreas.
- Tipo de site: página de conversão (landing de uma página) para um serviço, com o **seletor de áreas** que monta
  a mensagem do WhatsApp ("avaliação para axilas e virilha").
- Paleta da marca (franquia: usar as cores dela): branco, tinta preta, ouro do logo (#D69E00) e um bloco inteiro em
  amarelo-ouro vivo; nude das artes de Natal no bloco sazonal.
- Fontes: Bricolage Grotesque (display, com eixo óptico; pesos leves e pesados misturados, como "laser" fino do logo)
  + Figtree (texto).
- Logo: vetorizada da imagem oficial (`src/lib/logo-paths.ts`); o "laser" usa a cor do texto, a chama e o "dream" em ouro.
- Fotos: só a logo e a arte "Natal laserdream" (sem rosto). A peça com modelo foi excluída (regra do Ali, 07/12);
  fotos de consulta e de equipe não entram.
- Sem preço (Black Friday venceu em 30/11), sem antes e depois, sem promessa de resultado, sem depoimento.
- Áreas listadas: só as que aparecem nos pacotes da unidade (axilas, virilha, joelhos, meia perna) + "outra área? pergunte".
  Os tratamentos de estética da rede não entram até a unidade confirmar.

## Pendências (marcadas CONFIRMAR em `src/content.ts`)
- Lista completa de áreas que a unidade atende; se faz estética (bioestimulador etc.).
- Nome e registro do responsável técnico.
- Nota do Google atualizada antes de publicar.
- Aval da franqueadora / manual da marca.
- Arte "NOVO ENDEREÇO" (post de 21/02/2026), se quiserem usar.
- Revisar com a equipe as respostas das perguntas frequentes e o texto do "como funciona".
- Bloco de Natal: desligar (`natal.enabled = false`) depois do Natal.

## Ao terminar uma conversa
Atualize "Situação" e as pendências aqui.
