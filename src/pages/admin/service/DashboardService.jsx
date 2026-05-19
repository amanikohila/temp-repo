const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";
const h = (token) => ({ Authorization: `Token ${token}` });

export const dashboardService = {
  async admin(token) {
    const res = await fetch(`${BASE}/dashboard/admin/`, { headers: h(token) });
    if (!res.ok) throw new Error("Erreur chargement dashboard");
    return res.json();
  },
};