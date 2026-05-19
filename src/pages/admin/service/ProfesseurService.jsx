import axios from "axios";
const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";

const professeurApi = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
});

professeurApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Token ${token}`;
  return config;
});

const professeurService = {
  bulkCreate: (professeurs) => professeurApi.post("/enseignants/bulk-create/", professeurs),
  getAll:     ()             => professeurApi.get("/enseignants/"),
  getOne:     (id)           => professeurApi.get(`/enseignants/${id}/`),
  create:     (data)         => professeurApi.post("/enseignants/", data),
  update:     (id, data)     => professeurApi.put(`/enseignants/${id}/`, data),
  delete:     (id)           => professeurApi.delete(`/enseignants/${id}/`),
};

export default professeurService;