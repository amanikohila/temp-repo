const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8081/api/v1";

export const enseignantAuthService = {
  async login(matricule, password) {
    const res = await fetch(`${BASE}/auth/enseignant/login/`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ matricule, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.non_field_errors?.[0] ?? err?.detail ?? "Identifiants invalides.");
    }
    return res.json(); // { token, enseignant }
  },

  async me(token) {
    const res = await fetch(`${BASE}/auth/enseignant/me/`, {
      headers: { Authorization: `Token ${token}` },
    });
    if (!res.ok) throw new Error("Session expirée.");
    return res.json();
  },

  async logout(token) {
    await fetch(`${BASE}/auth/enseignant/logout/`, {
      method:  "POST",
      headers: { Authorization: `Token ${token}` },
    }).catch(() => {});
  },

  async mesStages(token, enseignantId) {
    const res = await fetch(`${BASE}/enseignants/${enseignantId}/mes-stages/`, {
      headers: { Authorization: `Token ${token}` },
    });
    if (!res.ok) throw new Error("Erreur chargement stages.");
    return res.json();
  },
};