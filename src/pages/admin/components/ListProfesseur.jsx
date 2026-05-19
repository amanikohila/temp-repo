import { useState, useEffect } from "react";
import { ConfirmDialog, SectionHeader, SearchBar, AddButton, EmptyState } from "./AdminUI";
import ImportProfesseur from "./ImportProfesseur";
import professeurService from "../service/ProfesseurService";
import { TrashIcon, PencilIcon } from "@heroicons/react/24/outline";

const EMPTY = {
  matricule: "", login: "", nom: "", prenom: "", email: "",
  telephone: "", specialite: "", departement: "", grade: "assistant",
  date_recrutement: "", is_active: true,
};

const GRADE_LABELS = {
  assistant:   "Assistant",
  maitre_conf: "Maître de Conférences",
  professeur:  "Professeur",
};

const GRADE_COLORS = {
  assistant:   "bg-blue-50 text-blue-700 border-blue-200",
  maitre_conf: "bg-purple-50 text-purple-700 border-purple-200",
  professeur:  "bg-teal-50 text-teal-700 border-teal-200",
};

export default function ListProfesseur() {
  const [professors, setProfessors] = useState([]);
  const [search,     setSearch]     = useState("");
  const [modal,      setModal]      = useState(null);
  const [confirm,    setConfirm]    = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);
  const [saving,     setSaving]     = useState(false);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true); setError(null);
    try {
      const res  = await professeurService.getAll();
      const data = Array.isArray(res.data) ? res.data : (res.data?.results ?? []);
      setProfessors(data);
    } catch { setError("Impossible de charger les enseignants."); }
    finally  { setLoading(false); }
  };

  const filtered = professors.filter((p) => {
    const q = search.toLowerCase();
    return (
      (p.matricule  ?? "").toLowerCase().includes(q) ||
      (p.nom        ?? "").toLowerCase().includes(q) ||
      (p.prenom     ?? "").toLowerCase().includes(q) ||
      (p.email      ?? "").toLowerCase().includes(q) ||
      (p.specialite ?? "").toLowerCase().includes(q) ||
      (p.login      ?? "").toLowerCase().includes(q)
    );
  });

  const handleDelete = async (matricule) => {
    try {
      const prof = professors.find((p) => p.matricule === matricule);
      await professeurService.delete(prof.id);
      setProfessors((prev) => prev.filter((p) => p.matricule !== matricule));
    } catch { alert("Erreur lors de la suppression."); }
    finally  { setConfirm(null); }
  };

  const handleSave = async () => {
    const { mode, data } = modal;
    setSaving(true);
    try {
      if (mode === "add") {
        const res = await professeurService.create(data);
        setProfessors((prev) => [...prev, res.data]);
      } else {
        const res = await professeurService.update(data.id, data);
        setProfessors((prev) => prev.map((p) => (p.id === data.id ? res.data : p)));
      }
      setModal(null);
    } catch (err) {
      const detail = err?.response?.data;
      alert(detail
        ? Object.entries(detail).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`).join("\n")
        : "Erreur lors de la sauvegarde.");
    } finally { setSaving(false); }
  };

  const handleImported = (newProfessors) => {
    setProfessors((prev) => {
      const existing = new Set(prev.map((p) => p.matricule));
      return [...prev, ...newProfessors.filter((p) => !existing.has(p.matricule))];
    });
  };

  const handleFieldChange = (field, value) =>
    setModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));

  return (
    <div>
      <SectionHeader
        title="Gestion des Enseignants"
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowImport(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2e7d5e] text-[#2e7d5e] text-[13px] font-bold hover:bg-[#2e7d5e] hover:text-white transition-all"
            >
              Importer
            </button>
            <AddButton onClick={() => setModal({ mode: "add", data: { ...EMPTY } })} label="Ajouter un enseignant" />
          </div>
        }
      />

      <SearchBar value={search} onChange={setSearch} placeholder="Rechercher par nom, matricule, login, spécialité…" />

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-[13px] flex items-center justify-between">
          <span>⚠️ {error}</span>
          <button onClick={fetchAll} className="text-[12px] underline font-bold">Réessayer</button>
        </div>
      )}

        
      <div className="bg-white border border-[#dde4ef] rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] border-b border-[#edf0f7]">
                {["Matricule","Nom complet","Email","Département","Grade","Statut","Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-[#7a90aa] uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan={8} className="text-center py-16">
                    <div className="inline-block w-6 h-6 border-2 border-[#1b3a6b] border-t-transparent rounded-full animate-spin" />
                  </td>
                </tr>
              )}

              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-16 text-[#7a90aa] text-sm">
                    <div className="text-4xl mb-2">👨‍🏫</div>
                    Aucun enseignant trouvé
                  </td>
                </tr>
              )}

              {!loading && !error && filtered.map((p) => (
                <tr key={p.id} className="border-b border-[#f0f3f8] last:border-0 hover:bg-[#fafbfd] transition-colors">

                    
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-mono text-[12px] font-bold text-[#1b3a6b] bg-[#eff6ff] rounded-lg px-2 py-1">
                      {p.matricule}
                    </span>
                  </td>

                 

                    
                  <td className="px-4 py-3">
                    <div className="text-[13px] font-bold text-[#1e2d40] whitespace-nowrap">
                      {p.prenom} {p.nom}
                    </div>
                    {p.telephone && (
                      <div className="text-[11px] text-[#aab5c4]">{p.telephone}</div>
                    )}
                  </td>

                    
                  <td className="px-4 py-3 max-w-[180px]">
                    <div className="text-[12px] text-[#7a90aa] truncate">{p.email}</div>
                  </td>

                    
                  <td className="px-4 py-3 max-w-[150px]">
                    <div className="text-[12px] text-[#4a5568] truncate">
                      {p.departement || p.specialite || <span className="text-[#d1d9e6] italic">—</span>}
                    </div>
                  </td>

                    
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex px-2.5 py-1 rounded-lg text-[11px] font-bold border ${GRADE_COLORS[p.grade] ?? "bg-gray-50 text-gray-600 border-gray-200"}`}>
                      {GRADE_LABELS[p.grade] ?? p.grade}
                    </span>
                    {p.date_recrutement && (
                      <div className="text-[10px] text-[#aab5c4] mt-0.5">{p.date_recrutement}</div>
                    )}
                  </td>

                    
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      p.is_active
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-gray-100 text-gray-500 border-gray-200"
                    }`}>
                      {p.is_active ? "Actif" : "Inactif"}
                    </span>
                  </td>

                    
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setModal({ mode: "edit", data: { ...p } })}
                        className="p-1.5 text-[#7a90aa] hover:text-[#1b3a6b] hover:bg-[#eff6ff] rounded-lg transition-all"
                        title="Modifier"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setConfirm(p.matricule)}
                        className="p-1.5 text-[#7a90aa] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Supprimer"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

        
      {confirm && (
        <ConfirmDialog
          message={`Êtes-vous sûr de vouloir supprimer "${professors.find((p) => p.matricule === confirm)?.prenom} ${professors.find((p) => p.matricule === confirm)?.nom}" ? Cette action est irréversible.`}
          onConfirm={() => handleDelete(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}

        
      {modal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-[16px] font-bold text-[#1e2d40]">
              {modal.mode === "add" ? "➕ Ajouter un enseignant" : "✏️ Modifier l'enseignant"}
            </h2>

            <div className="grid grid-cols-2 gap-3">
                
              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Matricule *</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.matricule}
                  onChange={(e) => handleFieldChange("matricule", e.target.value)}
                  disabled={modal.mode === "edit"}
                  placeholder="ex: E-2024-001"
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Login</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.login ?? ""}
                  onChange={(e) => handleFieldChange("login", e.target.value)}
                  placeholder="ex: m.dupont"
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Grade *</label>
                <select
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30 bg-white"
                  value={modal.data.grade}
                  onChange={(e) => handleFieldChange("grade", e.target.value)}
                >
                  {Object.entries(GRADE_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Prénom *</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.prenom}
                  onChange={(e) => handleFieldChange("prenom", e.target.value)}
                  placeholder="Prénom"
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Nom *</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.nom}
                  onChange={(e) => handleFieldChange("nom", e.target.value)}
                  placeholder="Nom de famille"
                />
              </div>

                
              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Email *</label>
                <input
                  type="email"
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Téléphone</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.telephone ?? ""}
                  onChange={(e) => handleFieldChange("telephone", e.target.value)}
                  placeholder="+216 ..."
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Date de recrutement</label>
                <input
                  type="date"
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.date_recrutement ?? ""}
                  onChange={(e) => handleFieldChange("date_recrutement", e.target.value || null)}
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Spécialité</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.specialite ?? ""}
                  onChange={(e) => handleFieldChange("specialite", e.target.value)}
                  placeholder="ex: Intelligence Artificielle"
                />
              </div>

                
              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">Département</label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.departement ?? ""}
                  onChange={(e) => handleFieldChange("departement", e.target.value)}
                  placeholder="ex: Informatique"
                />
              </div>

                
              <div className="col-span-2 flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="ens_active"
                  checked={modal.data.is_active}
                  onChange={(e) => handleFieldChange("is_active", e.target.checked)}
                  className="w-4 h-4 accent-[#2e7d5e]"
                />
                <label htmlFor="ens_active" className="text-[13px] text-[#1e2d40] font-medium">
                  Enseignant actif
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setModal(null)}
                disabled={saving}
                className="px-4 py-2 text-[13px] rounded-xl border border-[#dde4ef] text-[#7a90aa] hover:bg-[#f8fafc] transition-all"
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-5 py-2 text-[13px] rounded-xl bg-[#2e7d5e] text-white font-bold hover:bg-[#235f48] transition-all disabled:opacity-60"
              >
                {saving ? "Enregistrement…" : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}

        
      {showImport && (
        <ImportProfesseur
          existingMatricules={new Set(professors.map((p) => p.matricule))}
          onImported={handleImported}
          onClose={() => setShowImport(false)}
        />
      )}
    </div>
  );
}