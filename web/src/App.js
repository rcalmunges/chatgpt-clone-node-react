import { useState } from 'react';

import './styles/App.css';
import './styles/reset.css';

import { makeRequest } from './api/api';
import { SideMenu } from './components/SideMenu/SideMenu';
import { ChatMessage } from './components/ChatMessage/ChatMessage';

// App() é a função raiz que controla toda a aplicação React no navegador.
function App() {

  // useState guarda o texto que o usuário está digitando no campo na parte inferior ("input") e atualiza com "setInput"
  const [input, setInput] = useState("");

  // chatlog mantém uma lista ou histórico de todas as mensagens trocadas. Inicialmente, já colocamos uma do robô saudando.
  const [chatlog, setChatlog] = useState([
    {
      user: "gpt",
      message: "Como posso te ajudar hoje?"
    }
  ]);

  // handleSubmit é executado toda vez que o usuário aperta "Enter" para enviar a mensagem
  async function handleSubmit(e) {
    e.preventDefault(); // Evita que a tela faça um refresh desnecessário, padrão do 'form' no HTML

    // Chama nossa API, passando como "prompt" o texto que o usuário digitou e espera a resposta (await)
    let response = await makeRequest({ prompt: input });

    // Modificamos a resposta que vem em formato de texto para separar cada parágrafo
    // Se não houver '\n', ele transforma em um bloco só. O 'map' envolve esses textos com a tag `<p>`
    response = response.data.split('\n')
      .map(line => <p>{line}</p>)

    // Atualiza a lista de mensagens (chatlog):
    // 1. Mantém todas as conversas anteriores usando "...chatlog"
    // 2. Registra o que o usuário acabou de enviar "user: me"
    // 3. Registra a resposta que a API devolveu "user: gpt"
    setChatlog([
      ...chatlog,
      {
        user: 'me', // Quem enviou a pergunta: Usuário (eu)
        message: `${input}`
      },
      {
        user: 'gpt', // Quem devolveu a resposta: ChatGPT (robô)
        message: response
      }
    ]);

    // Ao fim, limpamos a caixa de digitação para o usuário não ficar precisando apagar
    setInput("");
  }

  // O return renderiza exatamente como a aplicação vai aparecer no navegador, em HTML.
  return (
    <div className="App">
      {/* O menu escuro da lateral esquerda */}
      <SideMenu />

      {/* A sessão onde vai estar tanto o histórico de chat quanto o campo de enviar mensagem */}
      <section className='chatbox'>

        {/* chat-log exibe a lista, repetindo o componente "ChatMessage" para cada linha de conversa no array `chatlog` */}
        <div className='chat-log'>
          {chatlog.map((message, index) => (
            <ChatMessage
              key={index} // o React pede uma chave única
              message={message} // repassa os dados individuais
            />
          ))}
        </div>

        {/* Footer do campo de enviar */}
        <div className='chat-input-holder'>
          <form onSubmit={handleSubmit}>
            <input
              className='chat-input-textarea'
              value={input}
              onChange={e => setInput(e.target.value)}
            />
          </form>
        </div>

      </section>
    </div>
  );
}

export default App;