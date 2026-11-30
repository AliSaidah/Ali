# TRIA · Checklist da venda e da versão final

Situação: a cliente quer comprar (30/11/2026). Nada disto foi feito ainda.

## 1. Fechar o negócio (antes de mexer no site)
- [ ] Combinar o valor, a forma de pagamento (sugestão: 50% para começar e 50% na entrega) e o prazo.
- [ ] Deixar claro o que está incluso: as páginas, as rodadas de ajuste, o domínio e a publicação.
- [ ] Oferecer a manutenção mensal (opcional).
- [ ] Contrato simples (pode ser como pessoa física) ou, no mínimo, tudo combinado por escrito no WhatsApp.
- [ ] Receber a entrada.
- [ ] Pedir autorização para mostrar o site no portfólio da 03 Agency.

## 2. Pedir à clínica
- [ ] **WhatsApp oficial** (hoje os botões levam ao Direct do Instagram).
- [ ] Endereço completo, link do Google Maps e horários.
- [ ] **Fotos originais em alta resolução** e autorização de uso (as atuais são prints do Instagram).
- [ ] Logo em arquivo de boa qualidade (PNG ou vetor).
- [ ] **Lista real de serviços** de cada frente: Mente, Face e Corpo. Hoje está genérica, marcada como CONFIRMAR em `src/content.ts`.
- [ ] Profissionais: nomes, fotos, especialidades e **registros** (CRP, CRM, CRBM, Coren etc.).
- [ ] Textos sobre a clínica, perguntas frequentes e redes sociais.
- [ ] Os ajustes que ela quer no site atual.
- [ ] Dados para registrar o domínio no nome dela (CNPJ ou CPF).

## 3. Construir a versão final
- [ ] Várias páginas, no modelo da `crosta-paes` (cada página com HTML próprio, pré-renderizado):
  - Início, Sobre e equipe, **uma página por frente** (Mente, Face, Corpo), Blog, Contato.
- [ ] Aplicar os ajustes pedidos pela cliente.
- [ ] Trocar o conteúdo genérico pelo real (serviços, equipe, fotos, contatos).
- [ ] **Regras de publicidade da área da saúde**: nada de antes e depois, promessa de resultado, preço como chamariz ou depoimento de paciente sem cuidado. Mostrar o nome e o registro do responsável técnico.
- [ ] Política de privacidade (LGPD), simples, no rodapé.
- [ ] Contador de visitas gratuito (Cloudflare Web Analytics), opcional.
- [ ] Desligar o modo prévia: `preview.enabled = false` e remover a meta `robots` do `index.html`.

## 4. SEO (Rio Preto)
- [ ] Títulos e descrições por página com as buscas da cidade, por exemplo "clínica de estética em Rio Preto", "psicólogo em São José do Rio Preto" e "harmonização facial Rio Preto".
- [ ] Dados estruturados de clínica (MedicalClinic / HealthAndBeautyBusiness), com endereço, horários e serviços.
- [ ] `sitemap.xml`, `robots.txt`, página 404 e imagem de compartilhamento.
- [ ] Posts no blog sobre os serviços e dúvidas comuns.
- [ ] Lighthouse no celular com nota alta em tudo.
- [ ] **Perfil da Empresa no Google** da clínica (o do mapa), com o link do site. É o que mais pesa na busca local.
- [ ] Mesmo nome, endereço e telefone no site, no Google, no Instagram e em outros cadastros.

## 5. Domínio e publicação
- [ ] Comprar o domínio no registro.br (`.com.br`, cerca de R$ 40/ano) **no nome da clínica**.
- [ ] Ligar o domínio ao projeto `tria-clinica` na Cloudflare Pages, com o `www` redirecionando para o endereço principal. O certificado de segurança (cadeado) é automático.
- [ ] E-mail com o domínio, como contato@…, opcional.
- [ ] Google Search Console com o tipo **Domínio** (registro TXT), enviar o sitemap e pedir a indexação.
- [ ] Conferir o site no ar, no celular e no computador.

## 6. Entrega
- [ ] Receber o restante do pagamento.
- [ ] Explicar à cliente como pedir alterações e como funciona a manutenção.
- [ ] Atualizar a tabela **Publicações** no `CLAUDE.md`.
