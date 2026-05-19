const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";
const h = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Token ${token}`,
});

export const kanbanService = {
  async list(token, demandeId) {
    const res  = await fetch(`${BASE}/demandes/${demandeId}/taches/`, { headers: h(token) });
    if (!res.ok) throw new Error("Erreur chargement tâches");
    const data = await res.json();
    return data.results ?? data;
  },

  async create(token, demandeId, payload) {
    const res = await fetch(`${BASE}/demandes/${demandeId}/taches/`, {
      method: "POST", headers: h(token), body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Erreur création tâche");
    return res.json();
  },

  async update(token, demandeId, tacheId, payload) {
    const res = await fetch(`${BASE}/demandes/${demandeId}/taches/${tacheId}/`, {
      method: "PATCH", headers: h(token), body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Erreur mise à jour");
    return res.json();
  },

  async remove(token, demandeId, tacheId) {
    const res = await fetch(`${BASE}/demandes/${demandeId}/taches/${tacheId}/`, {
      method: "DELETE", headers: h(token),
    });
    if (!res.ok) throw new Error("Erreur suppression");
  },

  async reorder(token, demandeId, items) {
    await fetch(`${BASE}/demandes/${demandeId}/taches/reorder/`, {
      method: "POST", headers: h(token), body: JSON.stringify(items),
    });
  },
};