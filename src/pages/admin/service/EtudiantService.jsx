import axios from "axios";
const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";
const etudiantApi = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
});

 
etudiantApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Token ${token}`;
  return config;
});

const etudiantService = {
  bulkCreate: (students) => etudiantApi.post("/etudiants/bulk-create/", students),
  getAll:     ()         => etudiantApi.get("/etudiants/"),
  getOne:     (id)       => etudiantApi.get(`/etudiants/${id}/`),
  create:     (data)     => etudiantApi.post("/etudiants/", data),
  update:     (id, data) => etudiantApi.put(`/etudiants/${id}/`, data),
  delete:     (id)       => etudiantApi.delete(`/etudiants/${id}`),   
};

export default etudiantService;