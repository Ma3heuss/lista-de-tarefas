# Lista de Tarefas (Projeto 3)

Este é um projeto de lista de tarefas desenvolvido em JavaScript. A aplicação permite cadastrar, organizar, concluir e remover tarefas, acompanhar prazos e prioridades, salvar os dados no navegador e importar tarefas de exemplo da internet.

## O que o projeto oferece

| Funcionalidade | O que faz |
|---|---|
| Cadastro de tarefas | Permite adicionar tarefas com título, prioridade e prazo |
| Prioridades | Organiza as tarefas em alta, média e baixa |
| Prazos | Identifica tarefas atrasadas, vencendo hoje ou nos próximos dias |
| Conclusão | Permite marcar tarefas como concluídas |
| Tarefas recorrentes | Permite criar tarefas que se repetem |
| Filtros | Organiza a visualização das tarefas |
| Salvamento | Guarda as tarefas no Local Storage do navegador |
| Importação de exemplos | Busca tarefas da API DummyJSON e importa as pendentes |

## Primeiros passos

1. Abra a pasta `lista-de-tarefas` no VS Code.
2. No terminal, execute `npm install` para instalar as dependências.
3. Execute `npm test` para rodar os testes do Jest.
4. Execute `npx serve .` para iniciar o servidor.
5. Abra `http://localhost:3000/web/` no navegador.

Não abra o `index.html` com dois cliques. Use sempre o `npx serve .`, executado na pasta do projeto.

## A tela

A aplicação apresenta uma lista de tarefas com informações sobre título, prioridade e prazo. É possível adicionar, concluir, remover e filtrar tarefas.

Os dados ficam salvos no Local Storage do navegador, permitindo que as tarefas continuem disponíveis ao recarregar a página.

Também é possível importar tarefas de exemplo da internet por meio da API DummyJSON.

### Computador

![A lista no computador](docs/computador.png)

### Celular

![A lista no celular](docs/celular.png)

## Organização dos arquivos

| Arquivo | O que é |
|---|---|
| `src/utils/datas.js` | Funções para trabalhar com datas |
| `src/utils/datas.test.js` | Testes das funções de datas |
| `src/regras/prazos.js` | Regras de prioridade e situação dos prazos |
| `src/regras/prazos.test.js` | Testes das regras de prazos |
| `src/modelos/Tarefa.js` | Classe que representa uma tarefa |
| `src/modelos/Tarefa.test.js` | Testes da classe Tarefa |
| `src/modelos/TarefaRecorrente.js` | Classe para tarefas recorrentes |
| `src/modelos/TarefaRecorrente.test.js` | Testes das tarefas recorrentes |
| `src/modelos/ListaDeTarefas.js` | Classe que gerencia a lista de tarefas |
| `src/modelos/ListaDeTarefas.test.js` | Testes da lista de tarefas |
| `src/modelos/ErroDeTarefa.js` | Classe para representar erros de tarefas |
| `src/modelos/ErroDeTarefa.test.js` | Testes dos erros de tarefas |
| `src/servicos/armazenamento.js` | Funções para salvar e carregar tarefas |
| `src/servicos/armazenamento.test.js` | Testes do armazenamento |
| `src/servicos/exemplos.js` | Funções para buscar e converter tarefas da API |
| `src/servicos/exemplos.test.js` | Testes da importação de exemplos |

## Comandos

```bash
npm install     # instala as dependências
npm test        # executa os testes do Jest
npx serve .     # inicia o servidor da aplicação
```

A aplicação utiliza JavaScript, HTML, CSS, Jest, Local Storage e a API DummyJSON.