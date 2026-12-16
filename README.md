# Agenda de Contatos

Aplicação desktop desenvolvida com Electron para a avaliação
de reposição da disciplina de Programação Desktop do IFMA.

O sistema permite cadastrar e consultar contatos, mantendo
os dados armazenados localmente em um arquivo JSON.

## Funcionalidades

- Cadastro de contatos com nome e telefone.
- Listagem dos contatos cadastrados.
- Validação de nome obrigatório.
- Verificação de telefones duplicados.
- Normalização de telefones para comparação.
- Mensagens de sucesso e erro.
- Persistência dos dados em arquivo JSON.
- Menu nativo com atalhos de teclado.
- Testes automatizados das regras de negócio.

## Tecnologias utilizadas

- Electron
- Node.js
- JavaScript
- HTML
- CSS
- JSON
- Node Test Runner (node:test)

## Como executar

É necessário ter o Node.js e o Git instalados.

Clone o repositório:

```bash
git clone https://github.com/FelypeFelps/agenda-de-contatos.git
cd agenda-de-contatos
```

Instale as dependências:

```bash
npm ci
```

Execute a aplicação:

```bash
npm start
```

## Estrutura do projeto

```text
agenda-de-contatos/
├── main.js
├── preload.js
├── repositorio.js
├── service.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
├── src/
│   ├── index.html
│   ├── style.css
│   └── renderer.js
└── test/
    └── service.test.js
```

## Arquitetura

O projeto utiliza a separação de responsabilidades entre
a interface, o processo principal, as regras de negócio
e a persistência dos dados.

| Arquivo | Responsabilidade |
|---|---|
| main.js | Janela, menu nativo e handlers IPC |
| preload.js | Comunicação entre os processos |
| service.js | Validação das regras de negócio |
| repositorio.js | Leitura e gravação do JSON |
| index.html | Estrutura da interface |
| style.css | Estilização da interface |
| renderer.js | Interações com o usuário |
| service.test.js | Testes automatizados |

### Fluxo de cadastro

1. O usuário preenche o formulário.
2. O renderer.js recebe os dados.
3. O preload.js envia a solicitação por IPC.
4. O main.js recebe a solicitação pelo handler.
5. O repositório carrega os contatos existentes.
6. O service.js valida as regras de negócio.
7. Se os dados forem válidos, o repositório salva o contato.
8. O resultado retorna à interface.
9. A tabela é atualizada após o cadastro.

### Comunicação IPC

| Canal | Finalidade |
|---|---|
| contatos:listar | Carregar os contatos cadastrados |
| contatos:cadastrar | Validar e cadastrar um contato |
| menu:novo-contato | Posicionar o cursor no campo de nome |

## Persistência de dados

Os contatos são armazenados no arquivo contatos.json,
localizado na pasta retornada por app.getPath('userData').

Os dados permanecem disponíveis mesmo após fechar
e abrir novamente o aplicativo.

## Regras de negócio

As regras são implementadas no arquivo service.js:

- O nome do contato é obrigatório.
- Não é permitido cadastrar telefones duplicados.

A comparação dos telefones desconsidera espaços,
parênteses, hífens e outros caracteres não numéricos.

## Atalhos de teclado

| Atalho | Ação |
|---|---|
| Ctrl + N | Posicionar o cursor no campo de nome |
| Ctrl + Q | Encerrar o aplicativo |
| Enter | Enviar o formulário |

## Testes automatizados

Os testes são executados utilizando o módulo nativo
node:test, sem dependências externas.

```bash
npm test
```

Cenários testados:

- Cadastro de um contato válido.
- Rejeição de nome vazio.
- Rejeição de nome contendo apenas espaços.
- Rejeição de telefone duplicado.
- Rejeição de telefone duplicado com formatação diferente.

Resultado: 5 testes aprovados e nenhuma falha.

## Autor

Luís Felype Monteiro da Silva Sousa

Curso: Análise e Desenvolvimento de Sistemas

Disciplina: Programação Desktop

Professor: Rainan Carneiro Araújo

Instituto Federal do Maranhão - Campus Grajaú