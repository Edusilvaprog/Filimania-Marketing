# Roteiro de atendimento: do primeiro contato à reposição

Para a equipe da Filimania que responde o WhatsApp. Os atalhos estão em `respostas-rapidas.md` e as etiquetas em `etiquetas.md`.

## Metas

| Meta | Valor | Situação |
|---|---|---|
| Primeira resposta de uma pessoa, em horário comercial | Até 5 minutos | Meta interna proposta pela agência, a validar com a Filimania |
| Orçamento completo depois de receber os dados | Até 1 dia útil | A validar com a Filimania |
| Follow-up de orçamento sem resposta | 2 dias e 7 dias depois | Proposta |
| Horário comercial | [A CONFIRMAR] | Ver `perfil.md` |
| Quem responde | [A CONFIRMAR] | Ver `perfil.md` |

A saudação automática não conta como primeira resposta. Conta a primeira mensagem escrita por alguém da equipe.

Os 5 minutos vêm da pesquisa: boa parte dos consumidores considera esse o tempo ideal de resposta de uma empresa no WhatsApp (Unred, citada no relatório). Uma vez por semana, a Filimania pega 10 conversas novas, anota a hora da mensagem do cliente e a hora da primeira resposta, e manda para a agência.

## Regras de sempre

- Quem responde é uma pessoa. Robô ou menu numerado, se um dia existir, serve só para triagem e passa logo para a equipe.
- Preço, prazo, mínimo, frete e pagamento só com dado confirmado pela Filimania. Na dúvida: "Vou confirmar com a produção e te falo ainda hoje."
- Mensagem com colchete não é enviada.
- Nenhuma peça entra em produção sem "arte aprovada" e "Aprovado" escritos pelo cliente.
- Uniforme comum é de identificação, não é EPI. Não diga o contrário.
- Novidades e promoções só para quem autorizou (`/novidades`).

## Fluxo

### 1. Primeiro contato
Etiquetas: origem + Novo lead

1. Leia a primeira mensagem e coloque a etiqueta de origem (`mensagens-automaticas.md`, seção 4).
2. Responda com o seu nome:

```text
Oi, [nome]! Aqui é a [atendente], da Filimania. Recebi sua mensagem.
```

3. Em seguida, mande o `/orcamento`. Se o cliente já mandou parte dos dados na primeira mensagem, peça só o que falta.
4. Se a conversa chegou sem texto de origem, faça a pergunta de origem uma vez.

### 2. Dados do pedido
Etiqueta: Aguardando dados, se faltar algo

Com o `/orcamento`, colete: ramo, peça, quantidade, cores, logo, tipo de personalização, tamanhos, cidade de entrega e data desejada.

Se o cliente perguntar o preço antes de mandar os dados:

```text
Depende da peça, da quantidade e da personalização. Com esses dados eu te passo o valor certinho.
```

Se a data desejada parecer curta, não prometa:

```text
Anotei a data. Vou ver com a produção se dá e te respondo até [horário de hoje].
```

### 3. Personalização e logo

- Pegue a logo com o `/logo`.
- Combine a posição (peito, costas, manga) e se vai ter nome ou número por pessoa.
- Bordado ou estampa: quem decide a técnica é a produção junto com o parceiro. As técnicas oferecidas (silk, DTF, sublimação) estão [A CONFIRMAR].

### 4. Tamanhos

Mande o `/grade` com a tabela de medidas da peça. O site tem o botão "Organizar por tamanho", que ajuda o cliente a montar a lista.

### 5. Orçamento por escrito
Etiqueta: Orçamento enviado

Com os dados em mãos, a atendente leva o pedido para quem calcula o valor na Filimania. O orçamento vai por escrito e traz:
- peça e tecido;
- personalização (técnica, posição, tamanho);
- quantidade;
- valor;
- prazo de produção;
- frete;
- pagamento;
- validade do orçamento.

Sem resposta em 2 dias, `/seguir2`. Sem resposta em 7 dias, `/seguir7`. Depois disso, pare e mude a etiqueta para Não fechou.

### 6. Prévia da arte
Etiqueta: Aguardando aprovação de arte

Mande a prévia com o `/mockup`. A imagem do editor do site serve de ponto de partida. Quem faz a arte final, a Filimania ou o parceiro: [A CONFIRMAR].

Se o cliente pedir ajuste, ajuste e mande de novo. A etiqueta continua a mesma até chegar "arte aprovada".

### 7. Resumo e aprovação

Mande o `/resumo`, com peças, cores, grade, personalização, prazo, entrega, valor e pagamento. Espere o "Aprovado" por escrito.

O "Aprovado" e a arte aprovada ficam na conversa. Não apague. Se der divergência depois, é ali que se confere o que foi combinado.

### 8. Produção e envio
Etiqueta: Em produção

- No dia em que entrar em produção: `/status`.
- Se for atrasar, avise antes da data prevista e diga a nova data.
- Quando sair para entrega: `/enviado`. Para retirada, avise que está pronto e combine o horário.

### 9. Entrega e pós-venda
Etiqueta: Entregue

1. Um ou dois dias depois da entrega: `/pos-venda`.
2. Se houver problema (tamanho trocado, falha na aplicação), resolva antes de qualquer outra mensagem. A política de troca e ajuste está [A CONFIRMAR].
3. Mande o `/avaliacao` para todo cliente, gostando ou não. Sem desconto, brinde ou qualquer troca.
4. Em outra mensagem, mande o `/novidades`. Uma vez só.

### 10. Reposição
Etiqueta: Reposição

Cliente que volta para repor peças, ou empresa que contratou gente nova:
1. Procure o último pedido na conversa e na planilha.
2. Mande o `/reposicao`.
3. Confirme com a produção se o tecido e a cor ainda estão disponíveis antes de passar valor e prazo.
4. Daqui em diante, siga a partir da etapa 5.

Para facilitar a reposição, guarde de cada pedido: peça, cor, tecido, arte final aprovada, posição da logo e grade.

## Versão para cliente de fora da Baixada Santista

O fluxo é o mesmo. O que muda é que o cliente não pode passar na Filimania, ver a peça nem provar o tamanho. Ele precisa confiar à distância, saber o frete cedo e entender o prazo total.

Etiqueta extra: Fora da Baixada.

### Primeiro contato

Troque a mensagem da etapa 1 por:

```text
Oi, [nome]! Aqui é a [atendente], da Filimania Uniformes. A gente fica em Praia Grande/SP e envia para todo o Brasil, então dá para fazer tudo por aqui: orçamento, prévia da arte e aprovação.

Me passa a cidade e o CEP de entrega que eu já vejo o frete.
```

Depois, `/orcamento` normalmente.

### O que fazer diferente

| Ponto | O que fazer | Atalho ou texto |
|---|---|---|
| Confiança | Mostre trabalhos já entregues (só os autorizados), o Instagram e as avaliações do Google. Se o cliente pedir, passe CNPJ e endereço. [A CONFIRMAR: CNPJ e endereço] | Texto abaixo |
| Frete | Peça o CEP logo no início e coloque o frete no orçamento. | `/frete` |
| Prazo total | Fale sempre em produção + transporte. O cliente quer saber quando recebe, não quando fica pronto. | `/prazo` |
| Tamanhos | Sem provador, a tabela de medidas é o que evita troca. Insista na dica de medir uma peça que a pessoa já usa. Peça-piloto ou amostra: [A CONFIRMAR se a Filimania oferece] | `/grade` |
| Pagamento | Formas de pagamento à distância e nota fiscal: [A CONFIRMAR] | `/pagamento` |
| Envio | Mande o rastreio no dia do envio e acompanhe até a entrega. | `/enviado` |
| Recebimento | Peça para o cliente conferir as peças assim que chegar e avisar de qualquer problema. | `/pos-venda` |
| Fuso horário | Em estados com outro fuso, combine horários pelo horário de Brasília. | |

Texto para quando o cliente quiser referências:

```text
Tem sim. No nosso Instagram tem trabalhos que já entregamos: https://www.instagram.com/filimania_uniformes/
E aqui estão as avaliações de clientes no Google: [A CONFIRMAR: link do Google Perfil da Empresa]
Se precisar de CNPJ ou endereço para cadastro, eu te passo.
```

Texto para a dúvida sobre prazo total:

```text
São [A CONFIRMAR] dias úteis de produção depois da aprovação, mais o transporte até [cidade], que fica em torno de [prazo da cotação do frete]. Para receber até [data que o cliente pediu], o ideal é aprovar até [data].
```

## Respostas para situações comuns

**"Vocês fazem só uma peça?"** Responda com o `/minimo`. Enquanto o mínimo não estiver confirmado: "Vou confirmar com a produção e te falo ainda hoje."

**"Tem pronta entrega?"** [A CONFIRMAR]. Até lá: "Me fala a peça e a data que você precisa que eu vejo com a produção."

**"Esse uniforme serve como EPI?"**

```text
Nosso uniforme é de identificação, para a equipe ficar padronizada e com a marca da empresa. Se a função exige EPI com certificado, é outro tipo de produto, com regras próprias.
```

**Reclamação.** Responda rápido, sem discutir e sem resposta pronta. Peça foto do problema, diga o que vai fazer e em quanto tempo, e cumpra. Se precisar de alguém da produção, avise o cliente que vai envolver essa pessoa.

**Cliente pede desconto.** A atendente não dá desconto por conta própria. "Vou ver com o responsável o que dá para fazer e te respondo [quando]."
