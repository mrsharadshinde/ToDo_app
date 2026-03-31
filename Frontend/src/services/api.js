import axios from 'axios';

// Create a configured Axios instance
const apiClient = axios.create({
    baseURL: 'http://127.0.0.1:8000', // Your FastAPI backend URL
    headers: {
        'Content-Type': 'application/json'
    }
});

export default apiClient;