# Mensagens automáticas e links por origem

Textos para colar no WhatsApp Business da Filimania (+55 13 98197-3731). Onde e como configurar: `perfil.md`, seção 2.

Regra: nenhuma mensagem vai ao ar com colchete. Se um dado estiver `[A CONFIRMAR]`, a mensagem espera.

## 1. Saudação

Vai para quem escreve pela primeira vez ou volta depois de um tempo sem conversa.

```text
Oi! Aqui é a Filimania Uniformes, de Praia Grande/SP. Fazemos uniforme com costura própria e enviamos para todo o Brasil.

Para adiantar seu orçamento, me conta:
- qual peça você precisa
- quantas, mais ou menos
- a cidade de entrega

Se já tiver a logo, pode mandar também. Alguém da equipe continua a conversa com você por aqui.
```

A saudação não promete tempo de resposta. Fora do horário ela pode chegar junto com a mensagem de ausência, e as duas precisam fazer sentido lado a lado. Teste isso no aparelho.

## 2. Ausência fora do horário

```text
Oi! Recebemos sua mensagem, mas agora estamos fora do horário. Atendemos [A CONFIRMAR: dias e horário], horário de Brasília.

Se quiser adiantar, manda a peça, a quantidade, a cidade de entrega e a logo. Quando a gente voltar, já começa pelo seu orçamento.
```

"Horário de Brasília" fica no texto porque parte dos clientes de fora da Baixada está em outro fuso.

## 3. Ausência em feriado e recesso

Use com a programação personalizada do app, com data de início e de fim.

```text
Oi! A Filimania está em recesso de [A CONFIRMAR: data de início] a [A CONFIRMAR: data de volta]. Sua mensagem fica guardada e a gente responde na volta.

Se precisa de uniforme para o começo do ano, manda a peça, a quantidade e a cidade de entrega. Assim seu orçamento já sai logo no primeiro dia.
```

Para feriado de um dia, troque a primeira frase por: "Oi! Hoje é feriado e a Filimania não abre. Voltamos [A CONFIRMAR: dia]."

## 4. Links wa.me com mensagem pronta, por origem

Cada canal tem um link com um texto diferente. A primeira mensagem do cliente mostra de onde ele veio, e a atendente coloca a etiqueta de origem na hora (`etiquetas.md`).

| Origem | Texto que o cliente vê pronto | Etiqueta |
|---|---|---|
| Instagram, link da bio | Olá! Vim pelo Instagram e quero orçamento de uniforme. | Origem: Instagram |
| Instagram, Stories | Olá! Vi o story de vocês e quero orçamento de uniforme. | Origem: Stories |
| Google (Perfil da Empresa) | Olá! Achei vocês no Google e quero orçamento de uniforme. | Origem: Google |
| Site | Olá! Vim pelo site e quero orçamento de uniforme. | Origem: Site |
| Cliente indicado | Olá! Um cliente de vocês me indicou e quero orçamento de uniforme. | Origem: Indicação |
| Cliente antigo (reposição) | Olá! Já fiz pedido com vocês e quero repor peças. | Mantém a origem original + Reposição |

### Links prontos para copiar

Instagram, bio:
```text
https://wa.me/5513981973731?text=Ol%C3%A1%21%20Vim%20pelo%20Instagram%20e%20quero%20or%C3%A7amento%20de%20uniforme.
```

Instagram, Stories (figurinha de link):
```text
https://wa.me/5513981973731?text=Ol%C3%A1%21%20Vi%20o%20story%20de%20voc%C3%AAs%20e%20quero%20or%C3%A7amento%20de%20uniforme.
```

Google:
```text
https://wa.me/5513981973731?text=Ol%C3%A1%21%20Achei%20voc%C3%AAs%20no%20Google%20e%20quero%20or%C3%A7amento%20de%20uniforme.
```

Site:
```text
https://wa.me/5513981973731?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20quero%20or%C3%A7amento%20de%20uniforme.
```

Cliente indicado:
```text
https://wa.me/5513981973731?text=Ol%C3%A1%21%20Um%20cliente%20de%20voc%C3%AAs%20me%20indicou%20e%20quero%20or%C3%A7amento%20de%20uniforme.
```

Cliente antigo (reposição):
```text
https://wa.me/5513981973731?text=Ol%C3%A1%21%20J%C3%A1%20fiz%20pedido%20com%20voc%C3%AAs%20e%20quero%20repor%20pe%C3%A7as.
```

### Onde cada link entra

- **Bio do Instagram:** a bio pode levar ao site com UTM (`?utm_source=instagram&utm_medium=bio`) ou direto a este link. Se for para o site, o botão do site usa o link do site e a conversa chega como "Site". Combine com a agência qual dos dois fica na bio, para a etiqueta não confundir Instagram com site.
- **Stories:** figurinha de link nos Stories de orçamento e no destaque "Orçamento".
- **Google:** botão dos posts do Google Perfil da Empresa. No campo de WhatsApp ou chat do perfil, use o link completo se o painel aceitar. Se ele aceitar só o número, a conversa chega sem texto e a atendente pergunta a origem.
- **Site:** botões "Pedir orçamento no WhatsApp". O site já monta um resumo do pedido. A primeira linha desse resumo deve começar com "Vim pelo site", e pode trazer a página: "Vim pelo site (página Saúde)". O agente `filimania-site` cuida da codificação do texto.
- **Indicação:** vai na mensagem de pós-venda, para o cliente repassar a quem pedir indicação.
- **Reposição:** vai na mensagem de pós-venda e no atalho `/reposicao`.

### Quando a conversa chega sem texto

O cliente pode apagar o texto pronto antes de enviar. Nesse caso, pergunte uma vez, no começo:

```text
Antes de seguir: você chegou até a gente pelo Instagram, pelo Google, pelo site ou por indicação?
```

Sem resposta, use a etiqueta "Origem: Não informada". Não insista.

### Teste antes de publicar

Abra cada link no celular. Ele precisa abrir a conversa com a Filimania Uniformes e mostrar o texto certo, com acentos. Se aparecer `%C3%A1` ou algo parecido no texto, o link foi copiado errado.
