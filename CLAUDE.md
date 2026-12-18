# Conta Filimania Uniformes — contexto para o Claude Code

Este repositório é usado por uma **agência de marketing** que cuida da Filimania Uniformes: Instagram, Perfil da Empresa no Google, WhatsApp Business e site. Responda em português do Brasil.

## Leia primeiro
1. `marketing/CONTEXTO.md`: fatos confirmados, pendências e regras.
2. `marketing/PADRAO.md`: padrão de posts (carrossel de 5 telas por empresa parceira, Stories, 6 destaques, legenda, termos a evitar).
3. `marketing/ETAPAS.md`: o que fazer e em que ordem.

## Não use como fonte
`arquivo/` guarda o plano antigo: pesquisa, calendários, posts e prompts que geravam peças do zero. **Não copie números, datas, especificações, frases nem prompts de lá.**

## Onde está cada coisa
- `marketing/clientes/{empresa}/`: ficha, fotos originais, fotos de estúdio, slides e legenda de cada empresa parceira. O modelo está em `_modelo/`.
- `marketing/prompts/foto-para-estudio.md`: o único uso de IA de imagem, que é editar foto real para o padrão de estúdio (ChatGPT, Gemini ou Muse).
- `marketing/AUTOMACAO.md`: o que dá para automatizar de graça (Meta Business Suite, Muse, Google).
- `marketing/marca/`: logo, identidade visual e capas dos destaques.
- `marketing/google/` e `marketing/whatsapp/`: kits de padronização.
- `.claude/agents/`:
  - `filimania-estrategista`: fila da semana e pendências;
  - `filimania-conteudo`: legenda e textos;
  - `filimania-design`: fotos e telas;
  - `filimania-google-local`;
  - `filimania-whatsapp`;
  - `filimania-site`;
  - `filimania-relatorios`.
- `.claude/skills/`: 95 skills de terceiros (MIT). Veja `TERCEIROS.md`. Todo texto em português passa por `deai-text`.
- `site-filimania/`: site estático (revisão 4).

## Decisões em vigor
- Atende o **Brasil todo, com envio**. A base é Praia Grande/SP; o endereço exato está a confirmar.
- Costura própria. **Bordado e estampa são feitos por parceiros.**
- Feed: **2 carrosséis por semana**, só de empresas parceiras reais com ficha preenchida.
- Stories: dia a dia real, pelo celular.
- Google: atualizado todo mês. Relatório mensal. Sem anúncios.

## Regras
- Nunca invente preço, número, prazo, tecido, depoimento, certificação ou cliente.
- Sem pessoas geradas por IA.
- A IA só edita foto real; não cria peça, pessoa nem logo.
- Se faltar dado, pergunte à Filimania e não suponha.
