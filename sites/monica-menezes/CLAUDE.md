# Mônica Menezes Beauty Clinic · memória do projeto

Fale com o usuário em português. Leia também o `CLAUDE.md` da raiz (regras gerais da 03 Agency).

## Cliente
- **Mônica Menezes Beauty Clinic**, São José do Rio Preto (SP). Micropigmentação e estética facial, "especialista no olhar".
- Rua Francisco Ignácio de Carvalho, 191, CEP 15014-090. WhatsApp (17) 99160-2001. Instagram @monicamenezesbeauty.
- Seg a sex 8h–19h; sáb 8h–17h. +10 anos, +2.000 clientes (dados do perfil dela). Também dá cursos de micropigmentação.
- **Não tem site** (o link da bio é só WhatsApp): o pitch "não encontrei um site" vale.
- Material de origem: PDF "Fotos para a prévia" (03 Agency, 07/12/2026).

## Situação (09/12/2026)
- **Prévia publicada** em https://monica-menezes.pages.dev (modo prévia, `noindex`), autorizada pelo usuário em 09/12.
  Deploy concluído na API da Cloudflare (envio direto, sem wrangler); a nuvem não abre pages.dev, então o usuário
  confere o link. Se abrir em branco: upload manual do zip do `dist` no painel. Ainda não enviada à cliente.
- Enviados ao usuário: vídeos (desktop e celular) e prévia em HTML de arquivo único.

## Decisões
- Ideia: **o olhar**. No topo, a foto dela se abre como um olho (recorte amendoado), o delineado é traçado e a sobrancelha
  nasce fio a fio (gerador em `src/lib/brow.ts`). Seção escura "O desenho" com o mapeamento da sobrancelha (início, arco, cauda).
- Cores da clínica: porcelana, nude, ouro antigo, kohl. Instrument Serif + Jost; Pinyon Script só na assinatura.
- Construído **por partes** (cada seção com componente e CSS próprios). Para ver uma parte sozinha: `?parte=hero | servicos | desenho | monica | contato`.
- Regras: só logo, foto da dona e fotos da clínica sem pessoas. **Nenhuma foto de paciente, antes/depois ou preço.**
- A tabela "VALORES" do Google Drive é de outra profissional (CM Beauty): não usar.
- Logo "MM" redesenhado em SVG a partir de uma foto de brinde: pedir o arquivo original.

## Pendências (CONFIRMAR com a Mônica antes de publicar)
- Profissão e **número de registro no conselho** (campo `site.registry` em `src/content.ts`; aparece em "Quem atende").
  Harmonização e preenchimento exigem habilitação específica: confirmar quem faz e o registro.
- Textos dos serviços, etapas do atendimento e perguntas frequentes (conteúdo de saúde: revisão dela).
- Foto do espaço/fachada (não encontrada) e fotos originais em alta.
- Datas e conteúdo dos cursos.

## Ao terminar uma conversa
Atualize "Situação" e as pendências aqui.
