const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";

const authHeaders = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Token ${token}`,
});

export const demandeService = {
  async create(token, payload) {
    const res = await fetch(`${BASE}/demandes/`, {
      method:  "POST",
      headers: authHeaders(token),
      body:    JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(JSON.stringify(err));
    }
    return res.json();
  },

  async list(token) {
    const res = await fetch(`${BASE}/demandes/`, {
      headers: authHeaders(token),
    });
    if (!res.ok) throw new Error("Erreur lors du chargement.");
    return res.json();
  },
};