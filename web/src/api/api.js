import axios from 'axios';

// URL fixa onde nossa API (backend) está rodando localmente
const URL_API = 'http://localhost:5555/api/prompt';

// Função exportada que recebe a `message` e envia para o backend via método POST
export const makeRequest = async (message) => {
    // O axios faz a requisição de rede e aguarda (await) a resposta da API
    // O backend precisa estar preparado para receber um objeto no formato { message: "texto" }
    const { data } = await axios.post(URL_API, { message });
    
    // Retorna puramente os dados vindos do backend para quem chamou a função inicial
    return data;
};