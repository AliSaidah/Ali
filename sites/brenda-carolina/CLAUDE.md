# Brenda Carolina Clinic (Salvador/BA, Parque Bela Vista)

## Situação (17/12)
- Lead quente (lote 7). Pedido: **só o print** (não é prévia nem site). Entregue em `prints/`
  (`print-brenda-carolina.jpg` = composição 1080x1350; `print-desktop.jpg`; `print-celular.jpg`).
- **Ela já tem landing page** (bcclinic.framer.website, link da bio). A conversa é de **site novo/completo**,
  nunca "você não tem site". O print diz "Brenda, um novo site à altura da sua clínica."
- Dados do PDF: fisioterapia estética; WhatsApp +55 71 98809-6445; Instagram @bcclinicoficial (o painel tinha
  @brendacarolinaclinic_: confirmar); horários da ficha (seg 10–20h, ter–sex 10–19h, sáb 9–15h: confirmar, não usados).
- Fotos (da landing dela, sem paciente): retrato profissional da Brenda (usado no topo), recepção com o logo e sala
  com vista (usadas em miniatura). Logo BC dourado em alta (`print/assets/logo-bc.png`, fundo removido). Pedir originais.

## O modelo (diferente da Michele, Andreina e Valéria)
- **Escuro**, verde-petróleo do logo com dourado em gradiente; Bellefair + Josefin Sans (caixa alta espaçada, como o logo).
- Ideia: o **anel do logo vira a moldura do retrato**: arco dourado à esquerda e "BRENDA CAROLINA · CLINIC" correndo
  pelo lado direito, com ela recortada na frente (`python3 recorte.py` tira o fundo liso e some com o notebook).
- Título "Fisioterapia estética com olhar clínico." Sem procedimentos, preço ou promessa de resultado.
- Composição clara (areia), navegador grande em cima, celular sobreposto no canto, título embaixo.
  Domínio (brendacarolinaclinic.com.br) ilustrativo.
- Refazer: `cd print && npm install && node shot.js && node mock.js`.

## Pendências
- Se ela seguir: registro profissional, sala/complemento, horários, lista de procedimentos, se e-book e blend
  clareador entram no site, logo/foto originais e foto da fachada.
