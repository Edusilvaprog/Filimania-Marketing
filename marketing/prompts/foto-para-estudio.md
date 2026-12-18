# Prompts: foto do celular → foto de estúdio padronizada

Este é o **único uso de IA de imagem** no feed: limpar e padronizar uma foto **real** da peça. A IA não cria peça, pessoa, logo nem cenário novo.

Os prompts funcionam no **ChatGPT**, no **Gemini** e no **Muse (Meta AI)**. Anexe **uma foto por vez** e use **a mesma conversa** para as 5 fotos de um cliente, para que todas saiam com o mesmo fundo e a mesma luz.

Os prompts estão em inglês porque as ferramentas seguem melhor as instruções técnicas nessa língua. As versões em português ficam no fim do arquivo, para o Muse, se ele responder melhor assim.

---

## Prompt base (cole antes de cada pedido)
```
This is a REAL photo of a garment made by a uniform company. Edit it, do not reinvent it.
Keep 100% identical: the garment's shape, color, fabric texture, seams, collar, buttons, zipper, pockets,
and the printed/embroidered client logo (same letters, colors, size and position). Do not redraw the logo.
Do NOT add people, hands, mannequins with faces, text, watermarks, props or new logos.
Only change: background, lighting and framing, as described below.
```

## 1. Frente da peça (tela 1 e metade da tela 2)
```
{PROMPT BASE}
Remove the background and place the garment on a seamless light grey studio background (#EDEDED).
Garment centered and straight, front view, as a flat lay or ghost-mannequin look if the photo allows it without inventing parts.
Soft even studio light, gentle natural shadow under the garment. Vertical 3:4, garment occupying about 70% of the height.
```

## 2. Costas
```
{PROMPT BASE}
Same background, light and framing as the previous image in this chat. Back view. Vertical 3:4.
```

## 3. Close da logo ou personalização
```
{PROMPT BASE}
Same studio background and light as before. Tight crop on the logo area, square 1:1, logo sharp and readable.
Keep the embroidery thread texture or print texture exactly as in the photo.
```

## 4. Close do tecido ou acabamento
```
{PROMPT BASE}
Crop on the {collar / cuff / pocket / zipper / fabric weave}, square 1:1, soft side light to show the real texture.
Do not smooth the fabric into plastic, keep natural wrinkles.
```

## 5. Peça dobrada ou conjunto
```
{PROMPT BASE}
Same light grey studio background and light as the previous images. Keep the exact number of pieces in the photo.
Vertical 3:4, centered, with space at the top for a title.
```

## Se a foto original for ruim
Não peça à IA para "consertar" a peça: rasgo, mancha, logo torto ou cor estranha por causa da luz. Peça uma nova foto à Filimania, perto de uma janela, com a peça bem esticada. A IA só pode mudar fundo, luz e enquadramento.

## Correções rápidas (na mesma conversa)

| Problema | Prompt |
|---|---|
| A cor mudou | `The garment color changed. Restore the exact color from the original photo. Change nothing else.` |
| O logo mudou | Descarte a imagem. Refaça com a foto original e o prompt base. Não tente corrigir o logo pela IA. |
| Apareceu mão ou pessoa | `Remove the hand/person. Garment only. Change nothing else.` |
| Ficou com aparência de plástico | `More natural fabric texture, keep real wrinkles and weave, softer contrast.` |
| Fundo diferente das outras fotos | Anexe a primeira foto aprovada e peça: `Match background and light to the attached image exactly.` |

## Versão em português (para o Muse, se responder melhor)
```
Esta é uma foto REAL de uma peça de uniforme. Edite, não recrie.
Mantenha idênticos: formato, cor, textura do tecido, costuras, gola, botões, zíper, bolsos e a logo do cliente (mesmas letras, cores, tamanho e posição). Não redesenhe a logo.
Não adicione pessoas, mãos, texto, marca d'água, objetos nem logos novos.
Mude apenas: fundo cinza-claro de estúdio liso (#EDEDED), luz suave e uniforme, sombra leve, peça centralizada, formato vertical 3:4.
```

## Onde usar cada ferramenta
- **Gemini:** costuma manter melhor a peça e o logo quando se anexa a foto. É o primeiro a testar.
- **ChatGPT:** bom para os ajustes em sequência ("mude só o fundo").
- **Muse (Meta AI):** funciona no app Muse, no muse.ai e pelo WhatsApp, em português, com limite de uso gratuito. A vantagem é estar dentro do ecossistema da Meta. Teste com 1 cliente e compare com o Gemini antes de adotar.

Seja qual for a ferramenta, a conferência da ficha (cor, logo, nada inventado) é obrigatória.

## Fontes
- OpenAI, guia de prompts de imagem (edição com "mude só X"): https://developers.openai.com/api/docs/guides/image-prompting
- Google DeepMind, guia de prompts do Nano Banana: https://deepmind.google/models/nano-banana/prompt-guide/
