# Documentação do Projeto: ChatGPT Clone (Front-end)

Este documento descreve como o código do "ChatGPT Clone" está organizado e como o layout foi pensado. Foi escrito de forma simples e direta para ajudar no entendimento da arquitetura do projeto.

## Estrutura de Arquivos Principais

- **`src/App.js`**: É o coração da interface. Define as Variáveis de Estado (como o texto que usuário digita e a lista de mensagens no chat). Toda vez que você manda uma mensagem, a mágica do `makeRequest` começa aqui e salva tanto a sua mensagem, quanto a resposta em tela.  
- **`src/api/api.js`**: Usando o `axios`, este arquivo tem uma função `makeRequest` que pega o texto que o usuário digitou e manda via (método HTTP POST) para o nosso backend, que repassa para o serviço da OpenAI.
- **`src/styles/App.css` e `index.css` / `reset.css`**: Arquivos responsáveis por organizar as margens e a tela principal. O arquivo `reset.css` garante que o navegador pare de aplicar os próprios estilos "feios" para que possamos começar a estilizar do zero. `App.css` divide a tela basicamente entre menu lateral e a caixa do chat usando "flexbox".

## Componentes `src/components/`

Os componentes permitem construir os pedacinhos da nossa tela de forma isolada, limpa e padronizada.

- **`SideMenu`**: Desenha a barra escura e vertical no lado esquerdo da tela. Nela criamos um botão para inicializar "Novo Chat". O estilo dele fica no `SideMenu.css`.
- **`ChatMessage`**: Este componente é desenhado toda vez que aparece um novo "balãozinho de conversa" no site. Ele inspeciona a lista para saber de quem é a mensagem:
  - Se for `user: 'me'`, ele mostra a mensagem em um fundo neutro sem a foto do robôzinho.
  - Se for `user: 'gpt'`, ele adota um tom ligeiramente mais escuro e exibe o botão do Avatar chamando a função `<Avatar />`. Em `ChatMessage.css` garantimos que ele ocupe de ponta a ponta na tela.
- **`Avatar` (`assets/avatar.js`)**: Desenha usando Código (vetores / `<svg>`) a exata imagem oficial da logo do ChatGPT. Inicialmente, estava um pouco "gigante" na tela (isso ocorria porque faltou o atributo HTML "viewBox" que orientava a altura/largura padrão no navegador). Corrigimos isso de forma simples.

## Como o Sistema Fluxograma Funciona?

1. O projeto roda localmente lendo primeiro o `index.js`, que injeta a tela `App.js` no HTML visual.
2. Em `App.js`, temos as funções `<SideMenu />` cuidando do lado esquerdo, e um `<section className='chatbox'>` cuidando de quase tudo do lado direito.
3. No final da sua tela direita tem o fomulário `<input>` escondido lá na classe `<div className='chat-input-holder'>`. O Flexbox no CSS empurra isso lá pra parte preta inferior da tela.  
4. Você digita, aperta ENTER e isso dispara a função de React chamada `handleSubmit` (dentro do `App.js`).  
5. Ela bloqueia a página de recarregar e emite um grito (requisição) pra função `makeRequest` na tela `api.js` contendo o que foi digitado. 
6. E, claro, tudo retorna pro `App.js` onde você é respondido e salvo numa lista imaginária chamada `chatlog`... e para cada novo pedacinho do _chatlog_, a tela joga um `<ChatMessage />` exibindo isso perfeitamente!

*(Se tiver dúvidas sobre algum detalhe de layout específico, consulte os comentários em português injetados nos próprios arquivos `.css` ou `.js`).*
