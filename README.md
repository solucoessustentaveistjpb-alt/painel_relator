# Painel do Relator – SEV-Relatoria (TJPB)

## Objetivo

A SEV-Relatoria é um painel interno de página única para o gabinete organizar a pauta de julgamento, ler e revisar minutas de voto, registrar resultados e gerar a ata da sessão.

## Publicação

https://solucoessustentaveistjpb-alt.github.io/painel_relator/

## Como usar e onde os dados ficam salvos

1. Abra o painel no navegador. Depois da primeira visita, ele pode ser instalado e aberto offline como aplicativo (PWA).
2. Importe um voto avulso ou vários votos em lote (`.pdf`, `.docx`, `.odt`, `.txt` e formatos correlatos).
3. Selecione o processo na pauta, revise a minuta, registre o resultado e exporte o voto ou a ata.
4. Use **Modo Sessão** no plenário para ler o voto com fonte ajustável, navegar entre processos e registrar observações, inclusive por ditado de voz quando o navegador permitir.
5. Para continuar em outro aparelho, use **Exportar Sessão (.pir)** ou **Compartilhar / Enviar sessão**.

Os dados da pauta, o tema e o perfil adaptativo ficam salvos **somente neste navegador**, em `localStorage`. Não há servidor de armazenamento. Para não perder o trabalho ao trocar de aparelho ou limpar o navegador, use o backup JSON `.pir` e, depois, **Carregar Sessão (.pir)**.

## Como atualizar

Edite os arquivos do repositório (`index.html`, `sw.js`, `manifest.json` e demais arquivos estáticos), faça commit e envie as alterações para a branch `main`. O GitHub Pages publica automaticamente a partir de `main`.
