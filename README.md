# Gestão de Projetos

Aplicação web desenvolvida com **React e TypeScript** para gerir projetos e respetivas tarefas. Permite organizar atividades, acompanhar o progresso dos projetos e gerir o estado de cada tarefa.

## Funcionalidades

### Gestão de projetos
- Criar novos projetos.
- Editar informações dos projetos.
- Remover projetos.
- Consultar a lista de projetos.
- Visualizar o progresso de cada projeto.

### Gestão de tarefas
- Adicionar tarefas a projetos.
- Editar tarefas existentes.
- Remover tarefas.
- Marcar tarefas como concluídas.
- Consultar o estado e a data de cada tarefa.

### Outras funcionalidades
- Validação de formulários.
- Mensagens de erro e estados de carregamento.
- Persistência de dados através de uma API REST com JSON Server.
- Testes automatizados com Jest e React Testing Library.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Desenvolvimento da interface |
| TypeScript | Tipagem estática e organização do código |
| Context API | Gestão global do estado |
| Custom Hooks | Reutilização da lógica da aplicação |
| JSON Server | Simulação de uma API REST |
| Jest | Execução de testes |
| React Testing Library | Testes de componentes React |
| CSS | Estilização e responsividade |

## Arquitetura do projeto

A aplicação está organizada por responsabilidades, separando componentes, modelos, interfaces, contexto e lógica reutilizável.

- **components/** — componentes da interface, formulários e listagens.
- **context/** — contexto global para gerir projetos e tarefas.
- **hooks/** — hooks personalizados para acesso à lógica e ao estado.
- **interfaces/** — definição dos contratos e tipos utilizados.
- **models/** — classes que representam as entidades do domínio, incluindo `Entidade`, `Project` e `Task`.

A aplicação utiliza a Context API para partilhar o estado entre componentes e um Custom Hook para facilitar o acesso ao contexto.

## Requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js
- npm

## Instalação

Clonar o repositório:

```bash
git [clone URL_DO_REPOSITORIO](https://github.com/CelioSD/gestordeprojetos.git)
```

Entrar na pasta do projeto:

```bash
cd gestaodeprojeto
```

Instalar as dependências:

```bash
npm install
```

## Como executar o projeto

A aplicação utiliza dois servidores, que devem ser executados em terminais separados.

**1. Iniciar o JSON Server**

```bash
npm run server
```

A API ficará disponível em:

```text
http://localhost:3001/projetos
```

**2. Iniciar a aplicação React**

Abrir outro terminal e executar:

```bash
npm start
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

## Testes

Para executar os testes automatizados:

```bash
npm test
```

Os testes utilizam Jest e React Testing Library para verificar o comportamento dos componentes e das funcionalidades principais.

## Compilação para produção

Para gerar a versão otimizada da aplicação:

```bash
npm run build
```

Os ficheiros de produção serão gerados na pasta `build/`.

## Persistência de dados

A aplicação utiliza o JSON Server como API REST para simular a persistência de dados.

Os dados dos projetos e das respetivas tarefas são armazenados no ficheiro `db.json`.

## Autor

**Mauro Dias**

Projeto desenvolvido no âmbito de um exercício prático de desenvolvimento web com React e TypeScript.
