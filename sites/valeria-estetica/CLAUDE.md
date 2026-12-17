# Clínica de Estética Valéria (Atlanta Shopping)

## Situação (17/12)
- Respondeu a mensagem (quem respondeu foi a IA da Meta dela; a dona vê o print depois). Pedido: **só o print**
  (não é prévia nem site). Entregue em `prints/` (`print-valeria-estetica.jpg` = composição 1080x1350;
  `print-desktop.jpg`; `print-celular.jpg`).
- Dados do PDF: Instagram @clinicadeesteticavaleria; dona Valéria Silva, biomédica (post da página);
  fica no Atlanta Shopping (cidade não informada). Sem WhatsApp no material.
- **Não usar a foto da dona** até ela confirmar que é ela (a legenda do post não nomeia). Foto dos frascos
  tem marca visível: não usar.
- **Aviso:** há registro antigo de um site "Ana e Valéria" no mesmo endereço (domínio morto). Não dizer que
  ela nunca teve site; o print diz "este pode ser o site da sua clínica".
- Logo: borboleta (asa rosa, asa verde, contorno dourado) + "CLÍNICA DE ESTÉTICA / Valéria". Veio pequeno no PDF;
  vetorizado (potrace) em `print/assets/logo-paths.json` (asas e nome). Pedir o arquivo original.

## O modelo (diferente da Michele e da Andreina)
- Claro, creme com brilhos rosa e sálvia; Ibarra Real Nova (itálico) + Figtree; dourado em gradiente só no destaque.
- Ideia: a **borboleta do logo grande, com a asa rosa feita de flores (peônias) e a asa verde de folhas**
  (fotos Unsplash, sem gente), contorno dourado, e um rastro de voo pontilhado até o texto.
- Título "Cuidar de você com leveza e técnica." Sem procedimentos e sem promessa de resultado.
- Composição: fundo rosado claro, aparelhos em cima, título embaixo "Valéria, este pode ser o site da sua clínica.",
  borboleta em traço no canto. Domínio (clinicavaleria.com.br) ilustrativo.
- Refazer: `cd print && npm install && python3 build.py && node shot.js && node mock.js`
  (edite `site.src.html` e `mock.src.html`; o `build.py` coloca a borboleta vetorizada).

## Pendências
- Se ela seguir: confirmar a foto, pegar WhatsApp, cidade, fotos da fachada/interior, procedimentos e registro.
