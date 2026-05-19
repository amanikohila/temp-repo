const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";
const h = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Token ${token}`,
});

export const adminDemandeService = {
  async list(token, filters = {}) {
    const params = new URLSearchParams(
      Object.fromEntries(Object.entries(filters).filter(([, v]) => v))
    );
    const res  = await fetch(`${BASE}/demandes/?${params}`, { headers: h(token) });
    if (!res.ok) throw new Error("Erreur chargement");
    const data = await res.json();
    return data.results ?? data;
  },

 
 
async enseignantsDisponibles(token, date_debut, date_fin) {
  const params = new URLSearchParams({ date_debut, date_fin });
  const res    = await fetch(`${BASE}/enseignants/disponibles/?${params}`, { headers: h(token) });
 
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? `Erreur ${res.status}`);
  }
  return res.json();
},

  async approuver(token, id, encadrant_id, commentaire = "") {
    const res = await fetch(`${BASE}/demandes/${id}/approuver/`, {
      method: "POST",
      headers: h(token),
      body: JSON.stringify({ encadrant_id, commentaire }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail ?? "Erreur approbation");
    }
    return res.json();
  },

  async refuser(token, id, commentaire = "") {
    const res = await fetch(`${BASE}/demandes/${id}/refuser/`, {
      method: "POST",
      headers: h(token),
      body: JSON.stringify({ commentaire }),
    });
    if (!res.ok) throw new Error("Erreur refus");
    return res.json();
  },
};