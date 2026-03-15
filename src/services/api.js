import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000, // timeout 15s pra conexões instáveis
});

// interceptor pra logar erros de requisição
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // loga erro de rede ou servidor
    console.error('Erro na requisição API:', error.message);
    return Promise.reject(error);
  }
);

export default api;
