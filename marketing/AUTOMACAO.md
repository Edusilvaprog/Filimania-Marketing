# Automação: o que dá para fazer hoje, de graça

Situação em 18/12/2026. Os recursos de IA da Meta e do Google mudam rápido, então confira na sua conta antes de contar com eles.

## O que o Claude consegue conectar diretamente
Hoje, nenhuma conexão. Não há conector do Claude para o Instagram, o Muse ou o Perfil da Empresa no Google nesta conta. O Claude trabalha com os arquivos do repositório: fichas, legendas, prompts, revisão e relatórios a partir dos números que você colar. Quem publica é a ferramenta da Meta e a do Google.

## Instagram

| Opção | Custo | O que faz | Recomendação |
|---|---|---|---|
| **Meta Business Suite** (web e app) | Grátis | Agenda posts, carrosséis e Stories do Instagram e do Facebook. Tem caixa de entrada e Insights. | **Usar como padrão.** Agende os 2 carrosséis da semana de uma vez. |
| **Muse (Meta AI)** | Gratuito com limite de uso. Há planos pagos para uso maior. | No Brasil desde 03/12/2026, em português, pelo app, pelo muse.ai e pelo WhatsApp. Ajuda com ideias, textos e edição de imagem. | Usar para **editar as fotos em estúdio** e **analisar o perfil**. A versão para empresas, que se conecta ao Instagram e publica com aprovação, foi anunciada nos EUA e no Canadá. No Brasil, as fontes não confirmam. Confira no app se aparece "Conectar Instagram". |
| Buffer, mLabs, Postgrain etc. | Plano grátis limitado ou pago | Agendamento de vários canais | Só se o Business Suite não bastar |
| API oficial (Instagram Graph API) | Grátis, mas exige app de desenvolvedor, conta Business e revisão da Meta | Publicação automática por código | Não compensa para 2 posts por semana |

**Fluxo recomendado:** a agência monta os slides no Canva e agenda no Meta Business Suite.

O Muse entra em dois momentos:
1. Editar a foto em estúdio.
2. Fazer a análise mensal do perfil, que você cola aqui para o agente `filimania-relatorios`.

## Perfil da Empresa no Google

| Opção | Custo | O que faz | Recomendação |
|---|---|---|---|
| **Painel do Google** (pesquisa "Filimania Uniformes" logado, ou app Google Maps) | Grátis | Publica atualizações, sobe fotos, responde avaliações. **Não agenda.** | **Usar como padrão.** É 1 sessão de 30 minutos por mês (`google/AAAA-MM.md`). |
| Buffer (plano grátis) | Grátis, até 10 posts na fila | Agenda atualizações do Google | Opcional, para deixar as 2 atualizações do mês na fila |
| API do Perfil da Empresa | Grátis, mas o acesso passa por aprovação manual do Google (formulário, projeto no Google Cloud, site ativo), com fila de espera | Automação completa | Não compensa agora |

Atualizações do Google ficam menos visíveis depois de alguns dias. Por isso o ritmo é de 2 por mês, espaçadas.

## Resumo do que é automático e do que é manual

| Tarefa | Automática? |
|---|---|
| Legenda, revisão, texto alternativo, relatório | Sim, com os agentes do Claude Code |
| Foto em estúdio | Semiautomática: prompt pronto, você anexa a foto e confere |
| Montagem dos slides | Semiautomática: modelo fixo no Canva, você troca foto e texto |
| Publicação no Instagram | Agendada no Business Suite |
| Publicação no Google | Manual, cerca de 30 minutos por mês |
| Stories do dia a dia | Manual, é o que dá a cara humana |

## Fontes
- Muse no Brasil: https://leozeferino.substack.com/p/muse-meta-chegou-ao-brasil e https://greatcase.com.br/blog/muse-no-brasil-o-que-funciona/
- Muse no Instagram (EUA): https://techcrunch.com/2026/11/24/meta-brings-its-muse-ai-assistant-directly-into-instagram-dms/
- Muse para empresas e conexão com o Instagram: https://www.inman.com/2026/10/30/meta-muse-for-small-business-prompts/ e https://postfa.st/blog/meta-muse-ai-social-media-managers
- Acesso à API do Perfil da Empresa: https://developers.google.com/my-business/content/prereqs
- Buffer para o Google: https://buffer.com/google-business-profile
