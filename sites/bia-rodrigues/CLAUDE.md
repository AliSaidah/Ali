# Clínica Estética BR (Bia Rodrigues) · memória do projeto

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz (regras gerais da 03 Agency).

## Cliente
- **Clínica Estética BR**, da esteticista **Beatriz Rodrigues** (Bia), São José do Rio Preto (SP).
- Instagram: @esteticistabiarodrigues (pessoal, verificada) e @clinicaesteticabr (clínica). WhatsApp (17) 99137-2218.
- Endereço: R. Gilberto Lopes da Silva, 2045. Horário: seg–sex 8h–18h; sáb 8h–12h (**confirmar**: outro cadastro diz sábado até 18h).
- Foco: contorno corporal e protocolos próprios (Projeto BR 2.1, Contorno Corporal BR). Também criolipólise (máquina nova, out/2026), Crio Dinâmica/Polarys, peeling enzimático, protocolos para celulite/flacidez/gordura localizada/retenção, Projeto Verão/Summer BR, pós-operatório e tapping.
- **Não tem site** (link da bio é agregador entr.ai): o pitch "não encontrei um site" vale. Ela também é mentora; o site foca nos serviços para clientes, não na mentoria.
- Preços: não encontrados. **Não colocar preço** sem confirmar.

## Situação (07/12/2026)
- Prévia pronta (modo prévia, `noindex`). Usuário autorizou subir (07/12). Projeto `bia-rodrigues` criado na Cloudflare Pages pela API (link https://bia-rodrigues.pages.dev), mas o `wrangler pages deploy` falha no proxy (erro 8000013 no envio dos arquivos): o zip do `dist` foi entregue ao usuário para upload manual. Conferir o link no celular depois do upload. Ainda não enviada à cliente.
- Vídeos da rolagem (desktop e celular) e prévia em HTML único com o conteúdo real enviados ao usuário
  (`npm run build:html` gera `dist-html/index.html`).
- Selo da prévia com o WhatsApp da 03 **(17) 99788-0060** (`5517997880060`).
- A versão demo com dados fictícios foi removida do código (regra nova no `CLAUDE.md` da raiz) e o Artifact
  dessa demo foi apagado.

## Decisões
- Conceito **"Contorno sob medida"**: uma linha dourada desenha o contorno (ombro, cintura, quadril) ao lado do retrato, com três marcações (avaliação personalizada, protocolo sob medida, Contorno Corporal BR) e uma linha tracejada de "molde" de costura; depois a cintura da linha se define. Nasce da frase dela ("Cada corpo tem sua história...") e da legenda "até no caimento da roupa".
- Paleta da marca (dourado, preto, rosa): base rosé claro, preto café, dourado metálico; contato numa "parede dourada" como a da recepção.
- Fontes: Instrument Serif (com itálico) + Jost.
- Abertura: o monograma "B" do logo se escreve em dourado e voa para o menu.
- Logo: "B" vetorizado a partir da capa do Projeto Verão (`src/lib/logo.ts`); trocar pelo original quando ela mandar.
- Fotos: só retrato da Bia e fotos dela das capas do Projeto Verão (recortadas sem o texto). **Nada de foto de paciente nem antes/depois.** São prints em baixa resolução: pedir os originais e fotos da clínica (recepção com a parede dourada).
- Sem promessa de resultado: o texto diz "para quem busca" e "a indicação é feita na avaliação"; rodapé com "os resultados variam".
- Esteticista não tem conselho como CFM/CFO; `site.registry` fica vazio até ela informar algum registro.

## Pendências para a versão final
- Confirmar horário de sábado, registro profissional (se houver), descrição de cada tratamento e as perguntas frequentes (revisão da Bia).
- Fotos originais + fotos da clínica sem pessoas; logo em vetor.
- Domínio e Perfil da Empresa no Google com o mesmo nome, endereço e telefone.

## Ao terminar uma conversa
Atualize "Situação" e as pendências aqui.
