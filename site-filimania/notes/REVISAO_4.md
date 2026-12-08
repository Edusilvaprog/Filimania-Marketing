# Revisão 4 — conteúdo e referências de produto

24 de outubro de 2026.

## Correção de conteúdo

O catálogo passa a apresentar referências para orçamento. As peças solicitadas pelo cliente não foram comprovadas como linha comercial completa da empresa. Por isso, as imagens geradas por IA não demonstram produtos fabricados ou qualidade de confecção. As modelagens, aplicações e condições precisam de confirmação comercial. Os trabalhos publicados no Instagram continuam separados das imagens conceituais.

Não há preços, estatísticas, depoimentos ou certificações inventadas. As descrições de produto descrevem a referência da imagem, sem especificação de tecido ou desempenho não comprovado. A navegação “Materiais e detalhes” foi renomeada para “Aplicações”, porque não havia dados reais de materiais naquela seção.

## Editor

As malhas de camiseta deformadas para representar outros produtos foram retiradas do editor. Sete pares originais de frente e costas foram gerados a partir da estética da referência enviada: roupa suspensa, volume, dobras, sem corpo aparente e sem bolsos. Cada tipo de peça tem construção visual própria: gola polo, gola social, casaco com zíper, jaleco com lapelas, scrub com decote V e calça.

O editor desta revisão é uma **prévia visual em duas vistas**, e não um novo 3D técnico. Permite cor da peça, logo na frente e nas costas, identificação, zoom, comparação e exportação. Modelagem e mangas são dados do orçamento; não alteram as imagens. O controle de cor de acabamento foi ocultado porque o recurso não tinha uma representação confiável por painel na fotografia.

A geração de imagens não produz malhas 3D com moldes e medidas. Um 3D técnico fiel para cada peça segue pendente e exige modelagem por produto, com moldes e medidas reais. Isso não foi declarado concluído nesta revisão.

## Pesquisa aplicada

- CLO: simulação costura moldes e aplica gravidade e caimento. https://support.clo3d.com/hc/en-us/articles/53856382869657-Simulation
- CLO: a construção parte dos moldes e permite avaliar caimento e materiais. https://www.clo3d.com/en/product/clo
- Browzwear: propriedades físicas dos tecidos são necessárias para uma simulação precisa. https://help.browzwear.com/en/articles/13065916-fabric-analyzer
- Baymard: miniaturas visíveis ajudam a descobrir imagens adicionais. https://baymard.com/research-articles/always-use-thumbnails-additional-images

Aplicação nesta entrega: retirar o falso aspecto de precisão das deformações anteriores; acrescentar fotos distintas de frente e costas na galeria; deixar explícita a natureza conceitual da prévia. Essas decisões são inferências de design, sem promessa de aumento de vendas.

## Arquivos

`dist/assets/garments/`: imagens otimizadas por tipo de peça, com frente e costas na mesma composição.
`dist/js/viewer.js`: renderização da prévia, cor e posicionamento de marca.
`notes/garments-v4/`: originais e prompts da geração no pacote editável. No GitHub são enviadas as imagens WebP utilizadas pelo site e o registro de prompts, para evitar duplicação dos originais grandes.

A revisão é publicada no mesmo Site privado e copiada para `Edusilvaprog/Site-Filimania`, pasta `site-filimania`. O GitHub não recebe credenciais de hospedagem. Publicar código no GitHub não configura atualização automática do Site.

## Validação realizada

Sete pares WebP com transparência foram decodificados integralmente; todos os arquivos de imagem referenciados no HTML e os IDs usados pelo JavaScript foram conferidos. Testes do resumo de orçamento verificaram logo, identificação, modelagem, mangas e grade sem mistura de numerações.

No navegador desktop: camiseta e jaleco carregados no editor; marca de exemplo aplicada; repetição nas costas selecionada; configuração do jaleco conferida no formulário de orçamento; galeria da polo conferida com vista de costas e três miniaturas distintas. Não foi feita uma bateria completa em dispositivos físicos nem validação de produção de roupas.
