# Etapas: o que fazer, em que ordem

Marque cada item quando terminar. Não avance de etapa com pendências da anterior.

---

## Etapa 0: dados da Filimania (uma vez só)
- [ ] Logo em PNG com fundo transparente, ou em vetor, se existir
- [ ] Endereço, número, CEP e horário corretos para o Google e o Instagram
- [ ] Pedido mínimo e prazo médio de produção, **só se quiserem divulgar**
- [ ] Quem aprova os posts (nome e WhatsApp)
- [ ] Acesso de administrador ao Instagram (Central de Contas da Meta) e ao Perfil da Empresa no Google (Pessoas e acesso)
- [ ] Coleta de dados: rodar `coleta/prompt-muse-instagram.md` no Muse e `coleta/prompt-google-perfil.md` na IA do Google, e colar as respostas em `coleta/respostas/`. Elas viram o diagnóstico de base.

## Etapa 1: perfil do Instagram (uma vez só)
- [ ] Foto de perfil com o símbolo do logo (agulha), legível no círculo
- [ ] Nome: "Filimania Uniformes"
- [ ] Bio: o que faz, para quem, envio para todo o Brasil e chamada para o WhatsApp. O texto é refeito depois da análise do relatório do Muse.
- [ ] Link do WhatsApp com mensagem pronta (`whatsapp/mensagens-automaticas.md`)
- [ ] Arquivar posts antigos que contradizem o padrão: personagem de IA, cliente fictício, especificação inventada
- [ ] Criar os 6 destaques com as capas de `marca/destaques-capas-v1.png`: Orçamento, Produção, Entregas, Empresas, Escolares, Esportivos
- [ ] Gravar os Stories fixos do destaque "Orçamento": como pedir, o que enviar e o WhatsApp

## Etapa 2: modelos (uma vez só, no Canva)
- [ ] Kit de marca: logo, preto `#120302`, laranja `#FC860F`, branco, gelo `#F4F2EF`, fontes Montserrat ExtraBold Italic e Montserrat Medium
- [ ] Modelo do carrossel com as 5 telas fixas de 1080 × 1440 (`PADRAO.md`, seção 1), com espaços reservados para as fotos e para os textos
- [ ] Modelo de Stories de 1080 × 1920, só para avisos. Os Stories do dia a dia vão sem modelo.

## Etapa 3: Google Perfil da Empresa (uma vez, depois mensal)
- [ ] Executar `google/otimizacao-inicial.md`: categoria, descrição, serviços, área de atendimento, nome, endereço e telefone iguais em todos os canais, mensagem para pedir avaliação
- [ ] Subir **fotos reais**: fachada, produção e peças. No Google, nada de foto tratada pela IA.
- [ ] Todo mês: 2 atualizações, novas fotos reais e resposta às avaliações (`google/AAAA-MM.md`)

## Etapa 4: WhatsApp Business (uma vez só)
- [ ] Configurar conforme `whatsapp/`: perfil, saudação, ausência, respostas rápidas, etiquetas e catálogo
- [ ] Preencher os `[A CONFIRMAR]` com os dados da Etapa 0

---

## Etapa 5: ciclo de cada cliente (repetir: 2 por semana)

**A ordem importa.** Sempre ficha → fotos → estúdio → slides → legenda → aprovação → publicação.

| # | O quê | Quem | Onde | Pronto quando |
|---|---|---|---|---|
| 1 | Criar a pasta do cliente (copiar `clientes/_modelo/`) | Agência | Repositório | Pasta existe |
| 2 | Pedir a ficha e as 5 fotos à Filimania | Agência | WhatsApp | Ficha preenchida e 5 fotos em `fotos-originais/` |
| 3 | Padronizar as fotos em estúdio, uma de cada vez, na mesma conversa | Agência | Gemini, ChatGPT ou Muse, com `prompts/foto-para-estudio.md` | 5 fotos em `fotos-estudio/` |
| 4 | Conferir cor, logo e "nada inventado" | Agência | Checklist da `ficha.md` | Todos os itens marcados |
| 5 | Montar as 5 telas | Agência | Canva (modelo da Etapa 2) | 5 PNGs em `slides/` |
| 6 | Escrever a legenda e o texto alternativo | Agente `filimania-conteudo` | Claude Code | `legenda.md` em rascunho |
| 7 | Revisar o texto | `deai-text` + agência | Claude Code | Sem termos da lista "evitar" de `PADRAO.md` |
| 8 | Enviar para aprovação (slides e legenda) | Agência | WhatsApp de quem aprova | "Aprovado" por escrito |
| 9 | Agendar | Agência | Meta Business Suite (grátis) | Agendado na data |
| 10 | Compartilhar nos Stories e salvar no destaque do segmento | Agência | Instagram | Aparece no destaque |
| 11 | Atualizar o status na ficha | Agência | Repositório | `publicado em DD/MM` |

**Comando no Claude Code para os passos 6 e 7:**
```
Use o agente filimania-conteudo para escrever a legenda e o texto alternativo de marketing/clientes/{empresa}/, só com dados da ficha.md, e revise com deai-text.
```

## Etapa 6: Stories do dia a dia (contínuo)
- Quando houver produção, embalagem ou entrega: de 3 a 5 Stories pelo celular.
- No mesmo dia, salvar no destaque Produção ou Entregas.
- Mostrar pessoas da equipe só com a autorização delas.

## Etapa 7: relatório mensal
- [ ] Exportar os números do Instagram (Insights), do Google (Desempenho) e do WhatsApp (etiquetas)
- [ ] Comando: `Use o agente filimania-relatorios para o relatório de {mês}` (e colar os números)
