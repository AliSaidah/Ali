# Estética Med · Dra. Andreina (Cascavel/PR e Ciudad del Este/PY)

## Situação (17/12)
- Interessada (respondeu "Sin" em 16/12). Pedido: **só o print** (não é prévia nem site), usando **só as
  informações e o logo do PDF** recebido. Entregue em `prints/` (`print-andreina-estetica.jpg` = composição
  1080x1350; `print-desktop.jpg`; `print-celular.jpg`).
- **Não usar as fotos da pessoa**: não está confirmado que a mulher das fotos é a dona. Também não usar a foto
  do produto (marca visível) nem a do interior (tem grade de screenshot).
- Dados do PDF: Instagram @dra.andreina.estetica; WhatsApp +55 45 98840-8688; atende em Cascavel/PR e
  Ciudad del Este (Paraguai); sem site e sem link na bio.
- Logo: EM dourado com borboleta e "DRA ANDREINA" (o usuário mandou uma versão maior depois do PDF).
  Vetorizado em `print/assets/logo-em.svg` (potrace). Pedir o arquivo original.

## O modelo (diferente do da Michele)
- Claro, cor de osso do logo, café escuro no texto e dourado em gradiente do logo; Playfair Display (itálico)
  + DM Sans. Foto à direita sangrando até a borda: **letreiro iluminado com o logo** (letras caixa douradas com luz por trás,
  gerado em `print/placa-src.html` + `node placa.js`, salvo em `prints/letreiro-iluminado.jpg`; o frasco do Unsplash foi trocado a pedido),
  logo só no menu (a placa com o logo no meio foi rejeitada pelo usuário), seletor **PT · ES** no menu (ela atende no Paraguai) e linha em espanhol.
- Composição do print em fundo café escuro, título em cima: "Dra. Andreina, o seu site em português y español."
- Domínio no print (draandreina.com) é ilustrativo. Sem procedimentos e sem promessa de resultado.
- Refazer: `cd print && npm install && node shot.js && node mock.js`. Na composição, computador e celular lado a lado
  (sem o celular tampar o letreiro). No celular, a foto tem a mesma margem dos dois lados e fica abaixo do nome, sem encostar (pedido em 17/12).

## Pendências
- Se ela seguir: confirmar quem é a dona, pegar fotos, procedimentos e registro profissional; montar a prévia.
