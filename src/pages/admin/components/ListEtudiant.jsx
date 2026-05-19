import { useState, useEffect } from "react";
import {
  ConfirmDialog,
  SectionHeader,
  SearchBar,
  AddButton,
  EmptyState,
} from "./AdminUI";
import ImportEtudiant from "./ImportEtudiant";
import etudiantService from "../service/EtudiantService";
import { TrashIcon, PencilIcon, PlusIcon } from "@heroicons/react/24/outline";

const NIVEAU_LABELS = {
  L1: "Licence 1",
  L2: "Licence 2",
  L3: "Licence 3",
  M1: "Master 1",
  M2: "Master 2",
};

const EMPTY = {
  cin: "",
  nom: "",
  prenom: "",
  email: "",
  login: "",
  groupe: "",
  niveau: "L1",
  filiere: "",
  sexe: "M",
  is_active: true,
};

export default function ListEtudiant() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const GRID = "grid grid-cols-[120px_1fr_160px_100px_150px_80px_80px_120px] gap-x-4";

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await etudiantService.getAll();
      const results = Array.isArray(data) ? data : (data?.results ?? []);
      setStudents(results);
    } catch {
      setError("Impossible de charger les étudiants.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    return (
      (s.nom ?? "").toLowerCase().includes(q) ||
      (s.prenom ?? "").toLowerCase().includes(q) ||
      (s.cin ?? "").toLowerCase().includes(q) ||
      (s.email ?? "").toLowerCase().includes(q) ||
      (s.login ?? "").toLowerCase().includes(q)
    );
  });

  const handleDelete = async (id) => {
    try {
      await etudiantService.delete(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch {
      alert("Erreur lors de la suppression.");
    } finally {
      setConfirm(null);
    }
  };

  const handleSave = async () => {
    if (!modal?.data) return;
    setSaving(true);
    try {
      if (modal.mode === "add") {
        const res = await etudiantService.create(modal.data);
        setStudents((prev) => [...prev, res.data]);
      } else {
        const res = await etudiantService.update(modal.data.id, modal.data);
        setStudents((prev) =>
          prev.map((s) => (s.id === modal.data.id ? res.data : s))
        );
      }
      setModal(null);
    } catch (err) {
      const detail = err?.response?.data;
      const msg = detail
        ? Object.entries(detail)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join("\n")
        : "Erreur lors de la sauvegarde.";
      alert(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleFieldChange = (field, value) =>
    setModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));

  const handleImported = () => fetchStudents();

  return (
    <div>
      <SectionHeader
        title="Gestion des Étudiants"
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowImport(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2e7d5e] text-[#2e7d5e] text-[13px] font-bold hover:bg-[#2e7d5e] hover:text-white transition-all"
            >
              Importer
            </button>
            <AddButton
              onClick={() => setModal({ mode: "add", data: { ...EMPTY } })}
              label="Ajouter un étudiant"
            />
          </div>
        }
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Rechercher par nom, prénom, CIN, login ou email…"
      />

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-[13px] flex items-center justify-between">
          <span>⚠️ {error}</span>
          <button
            onClick={fetchStudents}
            className="text-[12px] underline font-bold"
          >
            Réessayer
          </button>
        </div>
      )}

<div className="bg-white border border-[#dde4ef] rounded-xl shadow-sm overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[900px] text-sm border-collapse">
      <thead>
        <tr className="bg-[#f8fafc] border-b border-[#edf0f7]">
          {["CIN","Nom complet","Email","Groupe","Niveau / Filière","Statut","Actions"].map((h) => (
            <th
              key={h}
              className="px-4 py-3 text-left text-[11px] font-bold text-[#7a90aa] uppercase tracking-wider whitespace-nowrap"
            >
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
              <div className="text-4xl mb-2">🎓</div>
              Aucun étudiant trouvé
            </td>
          </tr>
        )}

        {!loading && !error && filtered.map((s) => (
          <tr
            key={s.id || s.cin}
            className="border-b border-[#f0f3f8] last:border-0 hover:bg-[#fafbfd] transition-colors"
          >
              
            <td className="px-4 py-3 whitespace-nowrap">
              <span className="font-mono text-[12px] font-bold text-[#1b3a6b] bg-[#eff6ff] rounded-lg px-2 py-1">
                {s.cin}
              </span>
            </td>

              
            <td className="px-4 py-3">
              <div className="text-[13px] font-bold text-[#1e2d40] whitespace-nowrap">
                {s.nom} {s.prenom}
              </div>
              {s.login && (
                <div className="text-[11px] text-[#7a90aa]">@{s.login}</div>
              )}
            </td>

              
            <td className="px-4 py-3 text-[12px] text-[#7a90aa] max-w-[180px]">
              <div className="truncate">{s.email || "—"}</div>
            </td>

              
            <td className="px-4 py-3 text-[12px] font-semibold text-[#1e2d40] whitespace-nowrap">
              {s.groupe || <span className="text-[#d1d9e6]">—</span>}
            </td>

              
            <td className="px-4 py-3">
              <div className="text-[12px] font-semibold text-[#1e2d40] whitespace-nowrap">
                {NIVEAU_LABELS[s.niveau] ?? s.niveau}
              </div>
              <div className="text-[11px] text-[#aab5c4] max-w-[160px] truncate">
                {s.filiere}
              </div>
            </td>

              
           

              
            <td className="px-4 py-3 whitespace-nowrap">
              <span className={`inline-flex px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                s.is_active
                  ? "bg-green-50 text-green-700 border-green-200"
                  : "bg-gray-100 text-gray-500 border-gray-200"
              }`}>
                {s.is_active ? "Actif" : "Inactif"}
              </span>
            </td>

              
            <td className="px-4 py-3 whitespace-nowrap">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setModal({ mode: "edit", data: { ...s } })}
                  className="p-1.5 text-[#7a90aa] hover:text-[#1b3a6b] hover:bg-[#eff6ff] rounded-lg transition-all"
                  title="Modifier"
                >
                  <PencilIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setConfirm(s.id)}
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
          message={`Êtes-vous sûr de vouloir supprimer l'étudiant "${students.find((s) => s.id === confirm)?.nom ?? ""
            } ${students.find((s) => s.id === confirm)?.prenom ?? ""
            }" ?`}
          onConfirm={() => handleDelete(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}

       
      {modal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4">
            <h2 className="text-[16px] font-bold text-[#1e2d40] flex items-center gap-2">
              {modal.mode === "add" ? (
                <>
                  <PlusIcon className="w-5 h-5 text-[#2e7d5e]" />
                  Ajouter un étudiant
                </>
              ) : (
                <>
                  <PencilIcon className="w-5 h-5 text-[#1b3a6b]" />
                  Modifier l'étudiant
                </>
              )}
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  CIN *
                </label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.cin}
                  onChange={(e) => handleFieldChange("cin", e.target.value)}
                  disabled={modal.mode === "edit"}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Prénom *
                </label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.prenom}
                  onChange={(e) => handleFieldChange("prenom", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Nom *
                </label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.nom}
                  onChange={(e) => handleFieldChange("nom", e.target.value)}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Login
                </label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.login}
                  onChange={(e) => handleFieldChange("login", e.target.value)}
                  placeholder="login universitaire"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Groupe
                </label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.groupe}
                  onChange={(e) => handleFieldChange("groupe", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Niveau *
                </label>
                <select
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30 bg-white"
                  value={modal.data.niveau}
                  onChange={(e) => handleFieldChange("niveau", e.target.value)}
                >
                  {Object.entries(NIVEAU_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Sexe *
                </label>
                <select
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30 bg-white"
                  value={modal.data.sexe}
                  onChange={(e) => handleFieldChange("sexe", e.target.value)}
                >
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-[#7a90aa] mb-1 uppercase tracking-wide">
                  Filière
                </label>
                <input
                  className="w-full border border-[#dde4ef] rounded-xl px-3 py-2 text-[13px] text-[#1e2d40] focus:outline-none focus:ring-2 focus:ring-[#2e7d5e]/30"
                  value={modal.data.filiere}
                  onChange={(e) => handleFieldChange("filiere", e.target.value)}
                />
              </div>

              <div className="col-span-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={modal.data.is_active}
                  onChange={(e) => handleFieldChange("is_active", e.target.checked)}
                  className="w-4 h-4 accent-[#2e7d5e]"
                />
                <label className="text-sm text-gray-700">Compte actif</label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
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
        <ImportEtudiant
          onImported={handleImported}
          onClose={() => setShowImport(false)}
        />
      )}
    </div>
  );
}