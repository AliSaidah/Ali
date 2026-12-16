# Studio Michele Grochocki (Curitiba)

## Situação (16/12)
- **Primeira clínica interessada** depois do print genérico. Pedido do usuário: só um **modelo de print**
  personalizado (não é prévia nem site). Entregue em `prints/` (`print-michele-grochocki.jpg` = composição
  1080x1350 com navegador + celular; `print-desktop.jpg`; `print-celular.jpg`).
- Dados: WhatsApp +55 41 99194-6224 (conferido na bio, ficha do local e CNPJ); R. México, 20, Sala 31,
  Bacacheri, Curitiba/PR, 82510-060. Instagram: pedir ao usuário.
- Logo: o arquivo recebido vem cortado na direita ("GROCHOCKI" e "AVANÇADA" saem da imagem). O monograma MG + flor
  foi recortado com fundo transparente (`print/assets/mg-creme.png`, `mg-ouro.png`, `flor-ouro.png`) e o nome remontado
  em Cinzel (parecida com a do logo). Pedir o logo original em alta.
- Marca: logo MG com flor de quatro pétalas, verde sálvia (#6A735A), creme e detalhe dourado; "Studio Michele
  Grochocki · Estética avançada". Foto dela em preto e branco (veio de print, baixa resolução: pedir original).

## Como o print foi feito
- `print/site.html` (HTML estático, fontes Italiana + Outfit) → `node print/shot.js` (Playwright: desktop
  1440x900 @2, celular 390x844 @3) → `print/mock.html` + `node print/mock.js` (composição).
  Para rodar: `cd print && npm install`. O domínio no print (michelegrochocki.com.br) é ilustrativo.
- Sem lista de procedimentos (não sabemos quais ela faz) e sem promessa de resultado.

## Pendências
- Se ela quiser seguir: montar a prévia personalizada de verdade (pedir Instagram, procedimentos,
  registro profissional, fotos originais), seguindo o processo do `CLAUDE.md` principal.
