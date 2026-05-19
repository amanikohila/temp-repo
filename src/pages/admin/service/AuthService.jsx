import axios from "axios";
const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";

const api = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Token ${token}`;
  return config;
});

export const authService = {
  login: async (username, password) => {
    const { data } = await api.post("/auth/login/", { username, password });
    return data; 
  },

  logout: async () => {
    await api.post("/auth/logout/");
    localStorage.removeItem("token");
  },

  me: async () => {
    const { data } = await api.get("/auth/me/");
    return data;
  },

  register: async (payload) => {
    const { data } = await api.post("/auth/register/", payload);
    return data;
  },
};

export default api;