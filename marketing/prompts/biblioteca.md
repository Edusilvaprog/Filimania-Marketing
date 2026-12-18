# Biblioteca de prompts — Filimania Uniformes

Os prompts estão em inglês porque as duas ferramentas seguem melhor as instruções de estilo nessa língua. Todo texto que deve aparecer em português vai **entre aspas**. Troque o que está entre `{chaves}`.

---

## 0. Bloco de estilo (sempre no início)

```
STYLE RULES FOR THIS SESSION (Filimania Uniformes, Brazilian uniform maker):
- Commercial product photography of real workwear garments, photorealistic.
- Soft diffused studio light, gentle shadows, fabric texture clearly visible.
- Background: warm off-white (#F4F2EF) or deep graphite (#120302), clean, no clutter.
- Accent color only as small details: orange #FC860F.
- NO people, NO hands, NO faces, NO mannequins with faces.
- NO text, NO letters, NO watermarks, NO Filimania logo in the image. Leave clean empty space where indicated for text added later.
- Garment labels and tags must be blank (no readable words).
- Realistic construction: correct seams, collar, placket and buttons; nothing a normal garment factory could not make.
```

Os itens "NO people" e "NO text" são o que mais muda o resultado.

---

## 1. Foto de produto: peça sozinha (feed, catálogo, site)

```
{STYLE RULES}
A {cor} {peça: short-sleeve piqué polo shirt / lab coat / kitchen apron / scrub top}, 
{detalhes: yellow contrast collar tipping and sleeve cuffs}, 
{posição: laid flat, neatly folded with collar facing camera / hanging on a minimal wooden hanger / front and back views side by side}.
{Se tiver marca do cliente: small embroidered logo on left chest — use the logo from the attached image exactly, do not redraw it.}
Camera: 50mm, eye level, sharp focus on {collar / embroidery}, shallow depth of field.
Composition: vertical 3:4, garment in the lower two thirds, empty clean area in the top third for a headline.
```

**Variações de posição:** `folded stack of three in {cores}` / `close-up macro of the fabric weave` / `detail of collar and first button` / `sleeve cuff close-up`.

---

## 2. Prévia para orçamento: logo do cliente numa peça real (principal uso comercial)

Anexe **Imagem 1**, a foto real da peça lisa (de preferência feita na Filimania), e **Imagem 2**, o logo do cliente em PNG.

```
Image 1 is a real photo of a plain garment. Image 2 is a client logo.
Place the logo from Image 2 on the {left chest / center back / sleeve} of the garment in Image 1,
as {embroidery with visible thread texture / flat screen print / DTF print}, about {8 cm} wide.
Keep everything else exactly the same: garment shape, color, fabric, folds, lighting, background.
Do not redraw, recolor or change the logo. No logo drift. No extra text.
```

- Para enviar ao cliente no WhatsApp: o arquivo sai com a frase "Prévia ilustrativa. A peça final pode variar" (`/mockup` no kit do WhatsApp).
- Para usar no Instagram: precisa de autorização do cliente. Se o cliente não autorizar, use o selo "Simulação de personalização".

---

## 3. Detalhe de acabamento (tela de "detalhes" do carrossel)

```
{STYLE RULES}
Macro product photo of a {cor} {peça}: {detalhe: ribbed collar with contrast tipping / ribbed sleeve cuff / button placket / embroidered logo thread texture}.
Square crop 1:1, very close, crisp texture, soft side light, graphite background. No text.
```

Gere de 3 a 4 detalhes na mesma conversa, sem trocar de chat. Isso mantém a mesma peça e a mesma luz.

---

## 4. Fundo de capa de Reel ou de post sem foto da peça

```
{STYLE RULES}
Abstract background for a social media cover: deep graphite (#120302) with a single smooth orange (#FC860F) flowing curve from bottom left, like a sewing thread, subtle fabric texture. 
Vertical {9:16 / 3:4}. Large empty area in the center for text. No objects, no text.
```

---

## 5. Bastidores: só com foto real

Bastidor é prova. **Não gere costura, máquina ou ateliê por IA.** Fotografe na Filimania:
- tecido sendo cortado, peça na máquina, pilha de peças prontas, embalagem com etiqueta de envio.

Prompt de **ajuste leve** para foto real (seção 8).

---

## 6. Capa de destaque (detalhes em `destaques.md`)

```
Minimal flat line icon of {objeto}, white stroke, 6px rounded lines, centered on a solid orange (#FC860F) circle, 
graphite (#120302) background, vertical 9:16 canvas, icon inside the central 60% area. No text.
```

---

## 7. Stories: fundos para enquete, caixinha e lembrete

```
{STYLE RULES}
Vertical 9:16 story background: off-white (#F4F2EF) with a {peça} {dobrada/pendurada} in the bottom third, 
orange curved wave at the bottom edge. Keep the top 250px and the middle area empty for stickers and text. No text.
```

---

## 8. Ajuste leve de foto real (Instagram, WhatsApp e Google)

```
This is a real photo. Only improve exposure, white balance and sharpness, and straighten the horizon.
Do not add, remove or change any object, person, text, logo or color of the garment. Keep it realistic.
```

**No Google Perfil da Empresa, use só este tipo de ajuste.** Nada de trocar fundo, inserir peça ou gerar cena.

---

## 9. Rascunho rápido de arte completa (só para aprovação interna, no ChatGPT)

Quando precisar mostrar uma ideia ao cliente antes de montar no Canva:

```
{STYLE RULES, except: text is allowed only as specified}
Vertical 3:4 Instagram slide. Top-left headline in bold italic sans-serif, graphite color: "{TÍTULO EXATO}".
Short orange underline below it. {Foto descrita}. Orange curved wave in the bottom-right corner.
Render the text exactly as written, Brazilian Portuguese with accents, no other text anywhere.
```

Confira letra por letra. Se errar, peça: `Change only the headline text to "{texto}". Keep everything else identical.`

---

## Erros comuns e correções

| Problema | O que pedir |
|---|---|
| A IA colocou uma pessoa | `Remove the person. Product only, no people, no hands.` |
| Etiqueta com texto inventado | `Make the neck label blank, no letters.` |
| Logo do cliente deformado | Não corrija pela IA. Gere a peça sem logo e aplique o PNG no Canva, ou use o prompt 2 com "Do not redraw the logo". |
| A peça mudou entre um slide e outro | Gere todos os slides **na mesma conversa** e anexe a primeira imagem aprovada como referência: `Same garment as the attached image.` |
| Ficou "perfeito demais" e parece de plástico | `More natural fabric: slight wrinkles, real cotton texture, softer contrast.` |
