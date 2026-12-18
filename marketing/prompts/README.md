# Prompts de imagem: como usar ChatGPT e Gemini na Filimania

## O método: "foto pela IA, texto e logo no Canva"
Nas duas ferramentas, o melhor resultado vem de dividir o trabalho:

1. **A IA gera só a imagem:** a peça, o tecido, o cenário, os detalhes. Sem texto e sem o logo da Filimania.
2. **O Canva monta a arte:** título, rótulos, logo oficial, onda laranja e botão de WhatsApp, usando os modelos salvos da marca.

Por que dividir:
- As IAs ainda erram letras. O modelo v1 saiu com "Capa do Perfii" e com a etiqueta da gola ilegível.
- Elas deformam o logo.
- Cada geração sai com um layout diferente.

O guia da OpenAI recomenda finalizar a tipografia numa ferramenta de design quando há muito texto. O Google recomenda escrever o texto exato entre aspas. Por isso, só use texto dentro da imagem quando for um rascunho rápido, e mesmo assim com o texto entre aspas.

## Qual ferramenta usar

| Tarefa | Melhor opção | Por quê |
|---|---|---|
| Foto de produto em estúdio (polo, jaleco, avental) | Gemini (Nano Banana Pro / Nano Banana 2) ou ChatGPT | As duas são boas. O Gemini aceita várias imagens de referência ao mesmo tempo. |
| **Aplicar o logo do cliente numa foto real da peça** (prévia para orçamento) | Gemini, com a foto da peça e o logo anexados | Combina várias referências e mantém a peça |
| Rascunho de arte completa com texto, para aprovação interna | ChatGPT (GPT Image) | Escreve bem textos curtos entre aspas e faz edições por etapas ("mude só X") |
| Conjunto de ícones para destaques | ChatGPT | Mantém o estilo consistente numa grade de ícones |
| Ajuste leve de foto real (luz, enquadramento) | Gemini ou ChatGPT, com a frase "não adicione nem remova nada" | Melhor ainda: use o ajuste automático do celular ou do Canva |

## Regras fixas (copiadas em todo prompt)
Cole o **bloco de estilo** de `biblioteca.md` no início de cada conversa, ou crie o GPT ou Gem da marca (veja `gpt-e-gem.md`) para não precisar colar toda vez.

- Nenhuma pessoa gerada por IA.
- Sem texto e sem logo da Filimania dentro da imagem gerada.
- Marca de cliente fictício só com o selo "Simulação de personalização" na arte final.
- Nada de especificação de tecido inventada.

## Arquivos
- `biblioteca.md`: bloco de estilo e modelos de prompt por formato (carrossel, post, Stories, capa de Reel, destaques, catálogo, prévia de orçamento, ajuste de foto real).
- `carrossel-polo-v2.md`: o modelo v1 revisado, tela por tela, com prompts para ChatGPT e Gemini e o que muda em relação ao v1.
- `destaques.md`: as 8 capas de destaque, com prompts e ordem.
- `gpt-e-gem.md`: instruções para criar o "Filimania Designer" como GPT personalizado no ChatGPT e como Gem no Gemini.

## Fontes
- OpenAI, guia de prompts de imagem: https://developers.openai.com/api/docs/guides/image-prompting
- Google DeepMind, guia de prompts Nano Banana: https://deepmind.google/models/nano-banana/prompt-guide/
- Google, dicas de prompt do Nano Banana Pro: https://blog.google/products/gemini/prompting-tips-nano-banana-pro/
- Google, dicas de foto do Perfil da Empresa ("representar a realidade, sem uso excessivo de IA"): https://support.google.com/business/answer/6123536
- Tamanho da grade 3:4 do Instagram: https://www.kapwing.com/resources/instagrams-new-grid-layout-size-and-dimensions-2025/ e https://buffer.com/resources/instagram-image-size/
