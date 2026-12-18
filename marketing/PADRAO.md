# Padrão de publicação — Filimania Uniformes

Versão 2, de 18/12/2026. Substitui todo o plano anterior, que está em `arquivo/` e não deve ser usado.

## A ideia em uma frase
O **feed é a vitrine**: uniformes de clientes reais, em foto de estúdio padronizada, sem personagens.
Os **Stories são o dia a dia real**: produção, conferência, embalagem e entrega, salvos depois nos destaques.

## 1. Feed: um carrossel por empresa parceira
**Frequência:** 2 carrosséis por semana, sempre que houver ficha e fotos. Se faltar material, não publica. Não existe post para "tapar buraco".

**Tamanho:** 1080 × 1440 (3:4), com 5 telas, sempre nesta ordem:

| Tela | Conteúdo | Foto de origem (ficha) | Texto na tela |
|---|---|---|---|
| 1. Capa | Peça de frente, fundo de estúdio limpo | Foto 1 | Nome da empresa parceira. Exemplo: "Uniformes · {Empresa}" |
| 2. Frente e costas | As duas vistas lado a lado | Fotos 1 e 2 | "Frente e costas" |
| 3. Personalização | Close da logo | Foto 3 | "{Bordado / Estampa} · {local}". Só o que está na ficha. |
| 4. Tecido e detalhes | Close do tecido ou acabamento | Foto 4 | Até 3 rótulos tirados da ficha: tecido, composição, gola, punho, bolso, zíper. O que a ficha não traz, não aparece. |
| 5. Fechamento | Peça dobrada ou conjunto pronto | Foto 5 | "Peça o seu orçamento" + "WhatsApp (13) 98197-3731" |

**Identidade visual:** preto, branco e laranja, conforme `marca/identidade-visual.md`.
- Logo oficial da Filimania na tela 1 e na tela 5.
- Onda laranja no canto.
- Mesmo enquadramento e mesma posição de texto em todos os carrosséis.

## 2. Stories: humanizados, com o celular mesmo
Não precisa de produção elaborada. Quando houver algo acontecendo, grave de 3 a 5 Stories curtos:
- peça sendo costurada, bordada ou estampada;
- conferência e dobra das peças;
- embalagem pronta;
- entrega ou retirada;
- uma frase simples, como "Uniformes da {empresa} saindo hoje".

**Não editar a imagem com IA.** Use só o corte e o texto do próprio Instagram.

## 3. Destaques
Capas em `marca/destaques-capas-v1.png`: círculo preto com borda laranja, ícone laranja e branco, nome embaixo.

| Destaque | O que vai | Vem de |
|---|---|---|
| Orçamento | Como pedir, o que enviar, WhatsApp | Stories fixos (refazer quando mudar algo) |
| Produção | Bastidores | Stories do dia a dia |
| Entregas | Peças prontas e entregues | Stories de embalagem e entrega |
| Empresas | Carrosséis de parceiras de comércio, saúde, alimentação e indústria | Compartilhar cada carrossel nos Stories e salvar |
| Escolares | Uniformes escolares | Idem |
| Esportivos | Uniformes esportivos | Idem |

## 4. Legenda (modelo fixo, factual)
```
Uniformes da {Empresa} {@empresa se autorizado}.

{Peça} {cor}, {tecido, se informado}, com {bordado/estampa} no {local}.
{1 detalhe real da ficha, se houver.}

Orçamento pelo WhatsApp: (13) 98197-3731 (link na bio).

#uniformespersonalizados #{peça}personalizada #uniformes{segmento}
```
- De 3 a 5 hashtags, sem lista enorme.
- Só marque a empresa se a ficha disser "Sim".

## 5. O que nunca entra
- Pessoas geradas por IA. Também não entram rostos nem corpos criados.
- Informação que não está na ficha: tecido, gramatura, prazo, preço, durabilidade, "conforto", "qualidade premium".
- Cliente fictício ou peça "exemplo" no feed.
- Logo da parceira alterado, redesenhado ou recolorido.
- Cor da peça alterada na edição.
- Bordões e frases genéricas de IA (lista abaixo).

## 6. Termos: usar e evitar

| Evitar | Por quê | Usar |
|---|---|---|
| "Google Meu Negócio" | Nome antigo | "Perfil da Empresa no Google" |
| "Dry fit", "tecido tecnológico", "antimicrobiano", "respirável" | Só com confirmação na ficha | O nome do tecido que a ficha informar |
| "Alta qualidade", "excelência", "o melhor", "premium" | Promessa vazia, sem prova | O detalhe concreto: "gola com friso", "bordado no peito" |
| "Eleve", "transforme", "descubra", "potencialize", "solução completa" | Vocabulário típico de texto de IA | Verbo simples: "veja", "peça", "mande" |
| "Não é só um uniforme, é…" | Estrutura de bordão de IA | Diga o fato direto |
| "Conforto e durabilidade" | Não comprovado | Tirar |
| "Garantia", "entrega em X dias", "pedido mínimo X" | Só se o cliente confirmar e quiser divulgar | `[A CONFIRMAR]` ou omitir |
| Emoji em toda frase, travessão (—) em excesso | Marca de texto gerado | No máximo 1 emoji por legenda |
| "Fábrica própria de bordado/estampa" | Falso: bordado e estampa são feitos por parceiros | "Costura própria" e "personalização" |

Toda legenda passa pela skill `deai-text` antes de ir para aprovação.
