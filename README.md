# Painel do Relator – SEV-Relatoria (TJPB)

Ferramenta estática de página única para apoiar a relatoria em sessão de julgamento no Tribunal de Justiça da Paraíba. O painel abre no navegador, organiza a pauta de votos e permite ler, revisar e registrar o resultado de cada processo.

## Acesso publicado

[https://solucoessustentaveistjpb-alt.github.io/painel_relator/](https://solucoessustentaveistjpb-alt.github.io/painel_relator/)

Não é necessário instalar servidor nem banco de dados. Basta abrir o endereço acima em um navegador atual.

## Principais funcionalidades

- Importação de um voto ou de vários arquivos da pauta (`.pdf`, `.docx`, `.doc`, `.docm`, `.dot`, `.dotx`, `.odt`, `.txt` e `.html`).
- Extração automática de metadados a partir do nome do arquivo e do texto: número CNJ, classe, polos e sigla do assessor.
- Análise do texto do voto para sugerir o resultado do julgamento quando o dispositivo é identificado.
- Cabeçalho da sessão com órgão julgador, relator(a), data, modalidade (videoconferência, presencial ou híbrida) e número inicial da pauta.
- Lista da pauta com busca, filtros (todos, pendentes, julgados e prioridades), ordem do gabinete ou da sessão, prioridade legal e sustentação oral.
- Registro rápido do resultado (provido, procedente, concedida, improvido, improcedente, denegada, parcial, não conhecido, extinção) e adiamento.
- Editor do voto com formatação, citação longa, modo correção em vermelho, desfazer/refazer, salvar e restaurar o texto original.
- Exportação do voto corrigido em `.docx`, `.odt`, `.doc` ou impressão em PDF A4.
- Ações em lote para adiar ou excluir processos selecionados.
- Geração da ata da sessão, pronta para copiar.
- Atalhos para sistemas institucionais, Google Workspace e ferramentas de pesquisa e IA.
- Assistente de IA no próprio painel, com envio do texto do voto em tela para consulta.
- Motor adaptativo que observa o uso e sugere atalhos e a próxima ação.
- Tema claro e escuro, com layout responsivo para computador, tablet e celular.

## Como usar

1. Abra o painel publicado e confira órgão, relator(a), data e modalidade da sessão.
2. Importe um voto avulso ou o lote da pauta pelos botões **Voto** e **Lote**.
3. Na barra lateral, localize o processo, revise os metadados e abra o voto.
4. Edite o texto se necessário, use o modo **Correção** para marcar alterações em vermelho e clique em **Salvar**.
5. Registre o resultado no cartão do processo ou adie o julgamento.
6. Exporte o voto corrigido e, ao final, gere a ata da sessão.
7. Antes de encerrar ou trocar de computador, exporte o backup da sessão.

A nomenclatura recomendada no próprio painel é: sigla do recurso, número CNJ, sigla do assessor e um resumo curto no nome do arquivo.

## Onde os dados ficam salvos

A pauta e os votos ficam no `localStorage` do navegador, neste computador e neste perfil. O painel não grava esses dados em um servidor próprio. O assistente de IA, quando usado, envia o texto do voto em tela para a API do Gemini. Os dados locais incluem:

- estado da sessão e dos votos importados;
- preferência de tema claro ou escuro;
- perfil do motor adaptativo;
- chave da API do assistente de IA, quando ela existir no navegador.

Não há uso de IndexedDB. Limpar os dados do site, usar outro navegador ou outro computador faz a pauta local desaparecer, salvo se houver backup.

### Backup e importação

- **Exportar Sessão (.pir)** grava um arquivo com o estado atual da pauta.
- **Carregar Sessão (.pir)** restaura esse arquivo (também aceita `.json` no mesmo formato).
- O motor adaptativo permite exportar o perfil de uso em JSON.
- O voto em edição pode ser baixado em `.docx`, `.odt`, `.doc` ou PDF.

Guarde o arquivo `.pir` em local seguro. Ele contém o conteúdo dos votos e os metadados da sessão.

## Estrutura principal de arquivos

| Arquivo | Função |
| --- | --- |
| `index.html` | Aplicação completa: interface, estilos e lógica do painel. |
| `README.md` | Esta documentação. |
| `.nojekyll` | Evita o processamento Jekyll na publicação estática. |
| `.github/workflows/static.yml` | Publica o conteúdo do repositório no GitHub Pages. |

## Como atualizar

1. Altere os arquivos necessários em uma branch.
2. Abra um Pull Request para a branch `main`.
3. Depois da revisão, faça o merge na `main`.

Alterações mescladas na `main` disparam a publicação automática e atualizam o GitHub Pages em [https://solucoessustentaveistjpb-alt.github.io/painel_relator/](https://solucoessustentaveistjpb-alt.github.io/painel_relator/).
