# Conta Filimania Uniformes — contexto para o Claude Code

Este repositório é usado por uma **agência de marketing** que cuida da Filimania Uniformes: Instagram, Google Perfil da Empresa (Maps), WhatsApp Business e site. Responda em português do Brasil.

## Onde está cada coisa
- `marketing/CONTEXTO.md`: fatos confirmados, pendências e regras de conteúdo. **Leia sempre primeiro.**
- `.claude/agents/`: agentes por etapa.
  - `filimania-estrategista`: plano mensal e campanhas.
  - `filimania-conteudo`: posts, Reels e Stories.
  - `filimania-google-local`: Google Maps e SEO local.
  - `filimania-whatsapp`: atendimento e orçamento.
  - `filimania-site`: site em `site-filimania/`.
  - `filimania-relatorios`: KPIs mensais.
  - `filimania-design`: arte, prompts de imagem (ChatGPT/Gemini) e checklist visual.
- `marketing/FLUXO-SEMANAL.md`: passo a passo da semana com agentes, ChatGPT, Gemini e Canva.
- `marketing/marca/`: logo, identidade visual e referências. `marketing/prompts/`: biblioteca de prompts, carrossel v2, destaques, GPT/Gem.
- `research_notes/Mercado de uniformes e marketing digital/`: 5 notas da pesquisa, com fontes. Os temas são:
  - diagnóstico e concorrentes locais;
  - referências nacionais;
  - referências internacionais;
  - boas práticas por canal;
  - mercado e público-alvo.
- `reports/Mercado de uniformes e marketing digital.md`: relatório consolidado. Se não existir, gere a partir das notas.
- `site-filimania/`: site estático (revisão 4). Verificação: `node site-filimania/scripts/check.mjs`.
- `marketing/{calendario,posts,google,whatsapp,relatorios}/`: entregas mensais, no formato `AAAA-MM`.

## Decisões já tomadas pela agência
- Atende o **Brasil todo, com envio**. A base é Praia Grande/SP, mas o endereço exato ainda precisa ser confirmado.
- Segmentos: comércio e empresas; saúde e estética; alimentação e hotelaria; indústria, porto e escolas.
- Costura própria. **Estampa e bordado são feitos por parceiros.**
- Pacote **Essencial**:
  - 3 posts por semana, mais Stories;
  - Google Perfil da Empresa atualizado todo mês;
  - relatório mensal;
  - sem anúncios.

## Pendências de dados (coletar com acesso web)
A sessão em nuvem não conseguiu abrir Instagram, Google Maps nem o site Wix. Faltam:
1. @filimania_uniformes e o perfil no Google Maps (https://share.google/89vKFS60oMnMo0WL7): seguidores, frequência e tipos de posts, destaques e bio, nota e número de avaliações, categoria, fotos e horário.
2. O mesmo para os concorrentes: Galgo Uniformes, Actual & Cia, Alvares, Sierra, NRA2 e JD Uniformes.
3. Atualizar `research_notes/.../diagnostico_filimania_e_concorrentes_locais.md` e o relatório com esses dados.
4. Google Trends: "uniformes personalizados", "jaleco personalizado", "uniforme restaurante".

## Skills
São 95 skills de terceiros (MIT) em `.claude/skills/`. A origem e as notas de segurança estão em `.claude/skills/TERCEIROS.md`. Todo texto em português passa por `deai-text` antes de ser entregue.

## Regras
Nunca invente preço, número, depoimento, certificação ou cliente. Imagens de IA são conceituais. Os detalhes estão em `marketing/CONTEXTO.md`.
