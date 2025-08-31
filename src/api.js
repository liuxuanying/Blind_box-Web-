// src/api.js
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001/api', // 后端服务地址
});

export default api;