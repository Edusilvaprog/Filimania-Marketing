# Carrossel "Polo personalizada" — versão 2

Revisão do modelo v1 (`marketing/marca/referencias/modelo-v1-polo-voltluz.jpg`).
Formato: 5 telas de **1080 × 1440 (3:4)**. Pilar: produto e como pedir. Segmento: comércio e empresas. Liga com o destaque **"Orçamento"**.

## O que muda em relação ao v1

| Ponto do v1 | Problema | Na v2 |
|---|---|---|
| Tela 5 com casal gerado por IA | Pessoa de IA parece cliente ou equipe real e quebra a confiança. A regra da conta não permite. | Tela 5 só com produto, mostrando os 3 passos do orçamento e o botão do WhatsApp. É o mesmo conteúdo do destaque "Orçamento". |
| Marca "VOLTLUZ" | Se o cliente não existe, parece um case real. | Selo "Simulação de personalização" nas telas 1 a 3. Ou troca por um cliente real autorizado. |
| "Dry Fit, 100% poliéster, 160 g/m²" | Não confirmado. Uma polo com textura de piquet também não costuma ser dry fit. | A tela 4 vira "Escolha o tecido com a gente" (versão B). A versão A, com especificações, só entra com dados confirmados. |
| "Punho com ajuste" | Punho de polo é ribana, não tem ajuste. | "Punho em ribana" [A CONFIRMAR]. |
| "Google Meu Negócio", "Capa do perfil 1200 × 675" | O nome atual é "Perfil da Empresa no Google". O Google pede foto real e não aceita uso excessivo de IA. | O kit do Google usa só fotos reais (ver `marketing/google/otimizacao-inicial.md`). Mockup de IA fica fora do Google. |
| Erros de escrita ("Perfii", etiqueta ilegível) | Texto gerado dentro da imagem. | Texto e logo aplicados no Canva. A IA gera só as fotos. |
| 1080 × 1350 | A grade do perfil corta em 3:4. | 1080 × 1440. |

O que **fica** do v1, porque funciona:
- fundo gelo com cards;
- título grosso e itálico com sublinhado laranja;
- onda laranja no canto;
- a peça como protagonista;
- frente e costas lado a lado;
- os detalhes com linha de chamada laranja.

---

## Tela 1: capa
- **Arte (Canva):** fundo grafite, foto em close da gola, logo Filimania no topo à esquerda, título "Polo personalizada para a sua equipe", selo pequeno "Simulação de personalização" no canto inferior esquerdo.
- **Prompt da foto (ChatGPT ou Gemini):**
```
{STYLE RULES}
Close-up product photo of a black piqué polo shirt lying at a slight diagonal on dark graphite fabric,
yellow contrast tipping on collar and placket edge, blank neck label, 
{a fictional client logo embroidered on the left chest in yellow and white — use attached logo / OR leave left chest plain},
dramatic soft side light from the left, rich black fabric texture visible.
Vertical 3:4, garment fills the lower 70%, empty dark area at the top for a headline. No people, no text.
```

## Tela 2: "Conheça o uniforme"
- **Arte:** fundo gelo, título, frente e costas, 3 ícones com rótulos: "Camisa polo", "Visual profissional" e "Sua marca na peça". O rótulo "Conforto e durabilidade" foi retirado porque é promessa sem comprovação.
- **Prompt:**
```
{STYLE RULES}
Front and back view of the same black piqué polo shirt with yellow collar tipping and yellow sleeve cuffs,
displayed side by side as invisible-mannequin (ghost mannequin) product shots, front on the left, back on the right,
{client logo small on left chest front and larger centered on the back}, off-white background, even studio light.
Vertical 3:4, garments in the middle band, empty top area for a headline, empty bottom area for icons. No text.
```

## Tela 3: "Detalhes do acabamento"
- **Arte:** 3 cards com linha de chamada laranja: "Gola com friso em contraste", "Punho em ribana" [A CONFIRMAR] e "Personalização com a sua marca (bordado ou estampa)".
- **Prompts (na mesma conversa da tela 2, anexando a imagem aprovada da tela 2):**
```
Same garment as the attached image. Macro photo of the collar with yellow tipping, blank label. 1:1, graphite background. No text.
```
```
Same garment as the attached image. Macro photo of the yellow ribbed sleeve cuff. 1:1. No text.
```
```
Same garment as the attached image. Macro photo of the embroidered chest logo, thread texture visible. 1:1. No text.
```

## Tela 4: tecido
- **Versão B (usar agora):** título "Escolha o tecido com a gente". Foto macro do tecido e 3 perguntas em cards: "Onde a equipe trabalha? (sol, cozinha, escritório)", "Quantas vezes por semana vai lavar?" e "Prefere toque de algodão ou mais leve?". Rodapé: "A gente indica a melhor opção no orçamento."
- **Versão A (só com dados confirmados pelo cliente):** "Tecido: {…} · Composição: {…} · Gramatura: {…}".
- **Prompt:**
```
{STYLE RULES}
Extreme macro of black piqué knit fabric, gentle wave fold, soft raking light showing the weave. 
Horizontal 4:3 crop. No text.
```

## Tela 5: CTA (substitui o personagem de IA)
- **Arte:** fundo gelo, logo Filimania, título "Peça seu orçamento", foto da pilha de polos e 3 passos numerados em laranja:
  1. "Mande sua logo e a quantidade"
  2. "Aprove a prévia da peça"
  3. "Receba onde estiver. Enviamos para todo o Brasil"

  Embaixo, o botão verde com o WhatsApp "(13) 98197-3731" e o texto pequeno "Link na bio · Destaque Orçamento".
- **Prompt da foto:**
```
{STYLE RULES}
A neat stack of four folded polo shirts in black, navy, white and orange, with a yellow tape measure 
loosely coiled beside them and a blank kraft shipping box partially visible behind,
off-white surface, soft top light. Square 1:1, objects centered with breathing room. No people, no text, no logos.
```
- **Alternativa ainda melhor:** a foto real de uma entrega da Filimania, com peças embaladas e uma etiqueta de envio com os dados pessoais borrados. Isso prova o "envio para todo o Brasil".

---

## Legenda (passa pelo `deai-text` antes de publicar)
```
Uniforme polo personalizado para a sua equipe.

Gola com friso, punho em contraste e a sua marca no peito e nas costas.
Este exemplo é uma simulação. A gente monta a prévia com a sua logo antes de produzir.

Para pedir: mande a logo, a quantidade e as cores no WhatsApp (link na bio).
Enviamos para todo o Brasil.

#uniformespersonalizados #camisapolo #uniformeempresa #praiagrande #baixadasantista
```

## Texto alternativo
- **Tela 1:** "Camisa polo preta com friso amarelo e logo bordado no peito, em close."
- **Tela 2:** "Frente e costas de uma polo preta com logo no peito e nas costas."
- **Tela 3:** "Detalhes da gola, do punho amarelo e do bordado."
- **Tela 4:** "Tecido preto em close com três perguntas para escolher o tecido."
- **Tela 5:** "Pilha de polos dobradas e os 3 passos para pedir orçamento pelo WhatsApp."
