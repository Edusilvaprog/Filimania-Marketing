# Skills de terceiros incorporadas

Todas usam licença MIT (o arquivo `LICENSE` está em cada pasta). O conteúdo foi copiado sem alteração, em 08/12/2026.

**Pacotes completos instalados (95 skills):**
- `coreyhaines31/marketingskills` (b985a4d): todas as 53 skills (copywriting, social, seo-audit, cro, emails, content-strategy, customer-research etc.).
- `garrettjsmith/localseoskills` (2e59da8): todas as 40 skills de SEO local.
- `blader/humanizer` (a32f244) e `kayquer/deai-text` (0ed20b1).

Segurança: tudo é Markdown, com uma exceção. O `reverse-engineer-marketing/scripts/teardown.mjs` é um script Node opcional de análise de concorrentes. Ele consulta Wayback, crt.sh e a API do GitHub. Só consulta a ScrapeCreators se a variável `SCRAPECREATORS_API_KEY` existir, e só usa o `GITHUB_TOKEN` se ele existir. Cada chave vai apenas para a sua própria API. As skills `*-tool` (Ahrefs, Semrush, BrightLocal, DataForSEO, Whitespark, Local Falcon etc.) precisam de assinatura e chave de API dessas ferramentas, que não estão contratadas.

## Skills mais usadas na conta Filimania

| Skill | Origem (commit) | Para que usamos |
|---|---|---|
| `humanizer` | blader/humanizer (a32f244) | Revisão final de textos em inglês ou como checklist geral de "cara de IA" |
| `deai-text` | kayquer/deai-text (0ed20b1) | **Revisão final de toda legenda, roteiro, resposta de WhatsApp e texto do site em PT-BR** |
| `social` | coreyhaines31/marketingskills (b985a4d) | Formatos, ganchos e calendário de redes sociais |
| `copywriting` | coreyhaines31/marketingskills (b985a4d) | Textos de site e páginas de segmento |
| `gbp-optimization` | garrettjsmith/localseoskills (2e59da8) | Auditoria do Google Perfil da Empresa |
| `gbp-posts` | garrettjsmith/localseoskills (2e59da8) | Atualizações mensais no Google |
| `review-management` | garrettjsmith/localseoskills (2e59da8) | Pedido e resposta de avaliações |
| `local-landing-pages` | garrettjsmith/localseoskills (2e59da8) | Páginas por cidade e segmento sem conteúdo duplicado |

## Ajustes de uso para a Filimania
- As regras de `marketing/CONTEXTO.md` vencem qualquer orientação genérica das skills. Exemplos: não inventar números, terceirização da estampa, pacote sem anúncios.
- `review-management` cita ferramentas pagas (LocalSEOData, Whitespark). Não estão contratadas, então use apenas a parte de processo e de textos.
- A Filimania não atende só um local. Nas páginas por cidade, use `local-landing-pages` com conteúdo real de cada cidade, nunca só trocando o nome dela.

## Outros repositórios avaliados e não incorporados
- `AgriciDaniel/claude-seo`: auditoria de SEO técnica completa. É útil quando o site for publicado. Instale no computador local se quiser.
- `Jakeschincariol/instagram-agent-skill`: 13 skills de Instagram com foco em viralização. Não foi revisado linha a linha. Avaliar antes de usar.
- `Ryze-AI-Adgent/marketing-engineering-skills`: inclui Meta e Google Ads. Fica para quando houver verba de anúncio.
- `heliodcf/gmb-skill`, `Insightful-Pipe/local-skills`: alternativas de Google Perfil da Empresa com poucos usuários.
- `Nanako0129/sepia` e `finestructure-ai/humanizer-multilingual`: outros "humanizadores". O `deai-text` foi preferido por ter catálogo específico de PT-BR e testes.
