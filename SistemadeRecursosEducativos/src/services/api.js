import axios from 'axios';

const api = axios.create({
  baseURL: 'https://6a12579a78d0434e0d5d2c51.mockapi.io'
});

export default api;