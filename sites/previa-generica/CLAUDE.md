# Prévia genérica (modelo para enviar a várias clínicas)

## Situação (10/12): só o print, não é site
- **Decisão do usuário:** isto NÃO vira site nem prévia completa. Serve só para gerar o **print genérico**
  que ele manda para muitas clínicas. Quem mostrar interesse ganha depois um **site personalizado** (processo normal).
- O código aqui (topo + tratamentos) existe só para tirar o print; não completar, não publicar.

- Nova estratégia do usuário: em vez de uma prévia personalizada por clínica (2 por dia), uma **prévia genérica**
  em que só o nome muda, para enviar a ~20 clínicas por dia.
- Feito até agora: **topo (hero) + seção de tratamentos** e os **prints** em `prints/`
  (`print-previa-generica.jpg` = composição 1080x1350 com navegador + celular; `print-desktop.jpg`; `print-celular.jpg`).
- Nome de exemplo: **Clínica Lume** (fictício). Domínio mostrado no print: clinicalume.com.br (fictício).

## Como trocar o nome
- Pelo endereço: `?nome=Clínica%20Bella&cidade=Mirassol&whats=5517999999999`
  (`src/content.ts`). Sem `whats`, os botões vão para o WhatsApp da 03 (5517997880060).
- "Clínica/Studio/Espaço/Instituto/Dra." vira prefixo pequeno em itálico; o resto fica gigante.
  O tamanho se ajusta para nomes longos (máx. 2 linhas).
- Selo "Prévia feita para <nome>" com "Quero este site" (WhatsApp da 03 com o nome na mensagem).

## Direção visual: "Luz natural"
- Parede marfim ao sol, sombra de folhas balançando (SVG desfocado, `folhas.svg`), feixes de luz (só desktop).
- Foto atrás de uma **janela com caixilho** (montante em 68%, travessa em 23%); as folhas da janela se abrem na entrada.
- Fontes: Newsreader (display, itálico) + Hanken Grotesk. Paleta: marfim #F1EBE1, sálvia #5E6B57,
  oliva #232A22 (texto e seção escura), argila #C99F86.
- Fotos: Unsplash (licença livre para uso comercial), sem paciente/antes e depois.

## Pendências
- Nenhuma. Print entregue (`prints/print-previa-generica.jpg`). Para refazer: `npm install`, `npx vite build`,
  `npx vite preview --port 4410` e tirar as telas com Playwright (desktop 1440x900, celular 390x844).
