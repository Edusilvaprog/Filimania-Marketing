# Fluxo semanal: agentes + ChatGPT + Gemini + Canva

Pacote Essencial: 3 posts por semana, Stories, Google uma vez por mês e relatório mensal. O tempo estimado é de 3 a 4 horas por semana depois que os modelos do Canva estiverem prontos.

## Visão geral

| Etapa | Quem faz | Ferramenta | Sai daqui |
|---|---|---|---|
| 1. Plano do mês | `filimania-estrategista` | Claude Code | `marketing/calendario/AAAA-MM.md` |
| 2. Texto dos posts | `filimania-conteudo` | Claude Code (com `social` e `deai-text`) | `marketing/posts/AAAA-MM/DD-tema.md` |
| 3. Arte e prompts | `filimania-design` | Claude Code | `marketing/posts/AAAA-MM/DD-tema-arte.md` |
| 4. Gerar as fotos | Você | GPT "Filimania Designer" ou Gem | Imagens sem texto |
| 5. Montar a arte | Você | Canva (modelos da marca) | Artes finais 1080 × 1440 / 1080 × 1920 |
| 6. Revisão | `filimania-design` (checklist) + você | Claude Code | OK para publicar |
| 7. Aprovação | Cliente | WhatsApp | Aprovado ou ajustes |
| 8. Publicar | Você | Meta Business Suite (agendamento) | Post no ar |
| 9. Google e relatório | `filimania-google-local`, `filimania-relatorios` | Claude Code | Pacote mensal e relatório |

## Comandos prontos (cole no Claude Code, dentro da pasta do projeto)

**Segunda-feira, planejar a semana:**
```
Use o agente filimania-conteudo para escrever os 3 posts e os Stories da semana de {data} a {data}, conforme marketing/calendario/{AAAA-MM}.md.
Depois use o agente filimania-design para criar o arquivo de arte de cada post, com prompts para ChatGPT e Gemini.
```

**Revisar uma arte pronta** (anexe o print):
```
Use o agente filimania-design para revisar esta arte com o checklist de publicação.
```

**Prévia para orçamento de um cliente:**
```
Use o agente filimania-design para montar o prompt de prévia (biblioteca.md, seção 2) para {peça} {cor} com logo em {local}, técnica {bordado/estampa}.
```

**Fim do mês:**
```
Use o agente filimania-estrategista para montar o calendário de {mês seguinte}.
Use o agente filimania-google-local para o pacote do Google de {mês}.
Use o agente filimania-relatorios para o relatório de {mês} (vou colar os números dos painéis).
```

## Uma vez só, para começar
1. **Modelos no Canva:** crie 6 modelos com a identidade visual e salve na pasta "Filimania" do Canva:
   - capa de carrossel escura;
   - tela clara de conteúdo;
   - tela de detalhes com 3 cards;
   - tela de CTA "Peça seu orçamento";
   - Stories;
   - capa de destaque.

   O modelo v1 já serve de base, sem a tela 5.
2. **Kit de marca no Canva:** logo (o 3D e, quando existir, o plano), as cores `#FC860F`, `#C23404`, `#120302`, `#3D3634`, `#928B85`, `#F4F2EF` e as fontes Montserrat ExtraBold Italic e Montserrat Medium.
3. **Criar o "Filimania Designer"** no ChatGPT e/ou no Gemini (`prompts/gpt-e-gem.md`).
4. **Sessão de fotos real na Filimania**, de cerca de 1 hora com o celular e luz de janela. Ela cobre bastidores, Google Perfil da Empresa e catálogo por meses:
   - fachada ou entrada;
   - mesa de corte;
   - máquina com uma peça;
   - pilha de peças prontas;
   - embalagem para envio;
   - cada peça lisa em fundo branco: frente, costas e detalhe.
5. **Capas dos 8 destaques** (`prompts/destaques.md`).

## Quando usar ChatGPT ou Gemini
- **Gemini:** quando houver **foto real e logo do cliente para combinar** (prévia de orçamento), ou quando várias imagens de referência precisam virar uma só.
- **ChatGPT:** para **rascunhos com texto** que o cliente vai aprovar, para **conjuntos de ícones** e para edições por etapas ("mude só a cor da gola").
- Nas duas: gere todas as telas de um carrossel **na mesma conversa**, para a peça não mudar entre elas.
