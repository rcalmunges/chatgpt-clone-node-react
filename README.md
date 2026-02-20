<h1 align="center">ChatGPT Clone</h1>

<p align="center">
  Um projeto Full-Stack de um clone da interface do ChatGPT explorando o design moderno e integrado diretamente à API oficial da OpenAI.
</p>

## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

### Back-end (`server/`)
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [OpenAI API](https://platform.openai.com/docs/api-reference)
- [Cors](https://www.npmjs.com/package/cors)
- [Dotenv](https://www.npmjs.com/package/dotenv)

### Front-end (`web/`)
- [React](https://reactjs.org/)
- [Axios](https://axios-http.com/)

## 💻 Estrutura do Projeto

O projeto é dividido em dois diretórios principais:

- `/server`: Aplicação back-end em Node.js responsável por criar um servidor local, se comunicar de forma segura e consumir a API da OpenAI.
- `/web`: Interface em React construída para ser responsiva, limpa e com a mesma estética do novo design do ChatGPT.

## ⚙️ Funcionalidades

- **Design clean e moderno**, inspirado no layout original do ChatGPT.
- Troca de mensagens em tempo real com a inteligência artificial (OpenAI).
- Separação de responsabilidades (Front-end e Back-end).

## 📦 Como executar o projeto

Você vai precisar do [Node.js](https://nodejs.org) instalado em sua máquina e de uma conta na [OpenAI](https://platform.openai.com/) para gerar a sua chave de API (`API KEY`).

### 1. Clonando o Repositório

```bash
git clone <url-do-seu-repositorio>
cd chatgpt-clone
```

### 2. Configurando e Rodando o Back-end (Server)

Abra o seu terminal, navegue até a pasta `server`:

```bash
cd server
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo chamado `.env` na raiz da pasta `server` e defina sua chave da API da OpenAI da seguinte forma:

```env
OPENAI_API_KEY=sk-sua-chave-gerada-na-plataforma-aqui
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```
> O servidor estará rodando (por padrão aguardando requisições do front-end) e irá monitorar as mudanças no código.

### 3. Configurando e Rodando o Front-end (Web)

Em um **novo terminal**, navegue até a pasta `web`:

```bash
cd web
```

Instale as dependências do front-end:

```bash
npm install
```

Inicie a aplicação React:

```bash
npm start
```
> O projeto abrirá no seu navegador padrão no endereço `http://localhost:3000`. Agora você já pode interagir com o ChatGPT Clone!

## 📝 Licença

Este projeto está sob a licença ISC. Se sinta livre para utilizá-lo, modificá-arlo e aprimorá-lo.
