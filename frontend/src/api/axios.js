import axios from "axios";

const apiUrl = "http://localhost:8000"

console.log("API URL:", apiUrl);
console.log("Window hostname:", window.location.hostname);

const api = axios.create({
  baseURL: apiUrl,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;