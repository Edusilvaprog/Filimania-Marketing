# Coleta de dados com IAs que têm acesso às contas

| Arquivo | Onde colar | Resultado vai para |
|---|---|---|
| `prompt-muse-instagram.md` | Muse (Meta AI), com acesso ao Instagram @filimania_uniformes | `respostas/AAAA-MM-instagram.md` |
| `prompt-google-perfil.md` | A IA que tem acesso ao Perfil da Empresa no Google | `respostas/AAAA-MM-google.md` |

Depois de colar a resposta, peça no Claude Code:
```
Analise marketing/coleta/respostas/{arquivo} e faça o diagnóstico do perfil, conforme marketing/PADRAO.md.
```

Repita todo mês, antes do relatório mensal. Os mesmos prompts servem de base para o agente `filimania-relatorios`.
