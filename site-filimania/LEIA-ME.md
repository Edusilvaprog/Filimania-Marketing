# Filimania — revisão 4

Sirva a pasta `dist` por HTTP/HTTPS. HTML, CSS e JavaScript sem dependências de build.

O editor usa imagens conceituais de frente e costas por peça. Não é um molde ou visualizador 3D técnico. Permite testar cor, logo, identificação, zoom, comparação e exportação. Modelagem e mangas são dados do pedido; não modificam a fotografia.

- `dist/index.html`, `styles.css`: página e layout.
- `dist/js/app.js`, `geometry.js`: interação, resumo e metadados das referências.
- `dist/js/viewer.js`: prévia visual em Canvas.
- `dist/assets/garments/`: imagens de produto, duas vistas por peça.
- `dist/assets/photos/`: fotos conceituais em uso.
- `notes/REVISAO_4.md`: decisões, limites e fontes.
- `notes/garments-v4/`: originais e prompts.
- `scripts/check.mjs`: testes do resumo de orçamento e estrutura.

Execute `node scripts/check.mjs` para as verificações de conteúdo e orçamento. A referência visual não garante disponibilidade, medidas ou caimento. Confirme as características reais com a Filimania.
