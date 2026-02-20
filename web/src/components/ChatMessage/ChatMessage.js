import React from "react";
import './ChatMessage.css'; // Importa estilos visuais únicos deste componente
import Avatar from "../../assets/avatar"; // O SVG que desenha o ícone do ChatGPT

// Este componente recebe o objeto `message` contendo o texto e quem enviou (user: "me" ou "gpt")
export const ChatMessage = ({ message }) => {
  return (
    // Se a mensagem for do 'gpt', adiciona também a classe invisível 'chatgpt' no HTML que aplica uma cor de fundo escura (via CSS)
    <div className={`chat-message ${message.user === 'gpt' ? 'chatgpt' : ''}`}>
      
      {/* Esta div centraliza o conteúdo emulando a limitação de largura do ChatGPT real */}
      <div className="chat-message-center">
        
        {/* Mostra o quadradinho da foto. Se for a máquina, adiciona a cor verde (.gpt) em vez da azul padrão ou vazia */}
        <div className={`avatar ${message.user === 'gpt' ? 'gpt' : ''}`}>
          {/* Apenas exibe a logo vetorial SVG se quem escreveu isso foi a máquina */}
          {message.user === 'gpt' && <Avatar />}
        </div>

        {/* Local onde renderiza exatamente a frase digitada na tela */}
        <div className="message">
          {message.message}
        </div>

      </div>

    </div>
  );
};