import { useState, useEffect, useCallback } from "react";
import { adminDemandeService } from "../service/DemandeService";
import {
  EnvelopeIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
  CheckIcon
} from "@heroicons/react/24/outline";

const STATUS_META = {
  soumis: {
    label: "Soumis",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    icon: <EnvelopeIcon className="w-3.5 h-3.5" />
  },
  en_cours: {
    label: "En cours",
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    border: "border-yellow-200",
    icon: <ClockIcon className="w-3.5 h-3.5" />
  },
  accepte: {
    label: "Accepté",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    icon: <CheckCircleIcon className="w-3.5 h-3.5" />
  },
  refuse: {
    label: "Refusé",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    icon: <XCircleIcon className="w-3.5 h-3.5" />
  },
};

function Badge({ status }) {
  const m = STATUS_META[status] ?? STATUS_META.soumis;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${m.bg} ${m.text} ${m.border}`}>
      {m.icon} {m.label}
    </span>
  );
}

 
function ApproveModal({ demande, token, onConfirm, onClose, loading, error }) {
  const [enseignants, setEnseignants] = useState([]);
  const [loadingEnc, setLoadingEnc] = useState(true);
  const [encadrantId, setEncadrantId] = useState("");
  const [commentaire, setCommentaire] = useState("");

  useEffect(() => {
    setLoadingEnc(true);
    adminDemandeService
      .enseignantsDisponibles(token, demande.date_debut, demande.date_fin)
      .then(setEnseignants)
      .finally(() => setLoadingEnc(false));
  }, [demande.id]);

  const disponibles = enseignants.filter((e) => e.disponible);
  const indisponibles = enseignants.filter((e) => !e.disponible);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] px-6 py-4">
          <div className="font-serif text-lg font-bold text-white">Approuver & Assigner un encadrant</div>
          <div className="text-[12px] text-white/60 mt-0.5">
            {demande.etudiant_nom} · {demande.entreprise} · {demande.date_debut} → {demande.date_fin}
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-[#1b3a6b] mb-2 uppercase tracking-wide">
              Choisir l'encadrant <span className="text-red-500">*</span>
            </label>

            {loadingEnc ? (
              <div className="flex items-center justify-center py-10">
                <div className="w-6 h-6 border-4 border-[#1b3a6b] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">

                 
                {disponibles.length > 0 && (
                  <>
                    <div className="text-[10px] font-bold text-green-600 uppercase tracking-widest mb-1">
                      <CheckCircleIcon className="w-3.5 h-3.5 inline mr-1" /> Disponibles sur cette période ({disponibles.length})
                    </div>
                    {disponibles.map((e) => (
                      <label
                        key={e.id}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${encadrantId === String(e.id)
                            ? "border-[#2e7d5e] bg-green-50"
                            : "border-[#edf0f7] hover:border-[#2e7d5e]/40 hover:bg-green-50/40"
                          }`}
                      >
                        <input
                          type="radio"
                          name="encadrant"
                          value={e.id}
                          checked={encadrantId === String(e.id)}
                          onChange={(ev) => setEncadrantId(ev.target.value)}
                          className="accent-[#2e7d5e]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-[#1e2d40] text-sm">
                            {e.prenom} {e.nom}
                          </div>
                          <div className="text-[11px] text-[#7a90aa]">
                            {e.specialite} · {e.grade}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-[11px] font-bold text-green-600">
                            {e.places_restantes} place{e.places_restantes > 1 ? "s" : ""} libre{e.places_restantes > 1 ? "s" : ""}
                          </div>
                          <div className="text-[10px] text-[#aab5c4]">
                            {e.stages_actifs} / {e.max_etudiants} stages
                          </div>
                        </div>
                      </label>
                    ))}
                  </>
                )}

                 
                {indisponibles.length > 0 && (
                  <>
                    <div className="text-[10px] font-bold text-red-400 uppercase tracking-widest mt-3 mb-1">
                      <XCircleIcon className="w-3.5 h-3.5 inline mr-1" /> Indisponibles sur cette période ({indisponibles.length})
                    </div>
                    {indisponibles.map((e) => (
                      <div
                        key={e.id}
                        className="flex items-center gap-3 p-3 rounded-xl border border-[#edf0f7] bg-[#f8fafc] opacity-50"
                      >
                        <div className="w-4 h-4 rounded-full border-2 border-[#d1d9e6] shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-[#1e2d40] text-sm">{e.prenom} {e.nom}</div>
                          <div className="text-[11px] text-[#7a90aa]">{e.specialite}</div>
                        </div>
                        <div className="text-[11px] font-bold text-red-400 shrink-0">
                          Complet ({e.stages_actifs}/{e.max_etudiants})
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {enseignants.length === 0 && (
                  <div className="text-center py-6 text-[#7a90aa] text-sm">Aucun enseignant actif trouvé.</div>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">
              Commentaire (optionnel)
            </label>
            <textarea
              className="w-full border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#2e7d5e] bg-[#f8fafc] resize-none h-20"
              placeholder="Message à l'étudiant..."
              value={commentaire}
              onChange={(e) => setCommentaire(e.target.value)}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
              <ExclamationTriangleIcon className="w-4 h-4 inline mr-1" /> {error}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2.5 px-6 pb-6">
          <button onClick={onClose} className="px-5 py-2 rounded-lg border border-[#d1d9e6] text-sm text-[#4a5568] hover:border-[#aab5c4] transition-colors">
            Annuler
          </button>
          <button
            onClick={() => onConfirm(Number(encadrantId), commentaire)}
            disabled={!encadrantId || loading}
            className="px-5 py-2 rounded-lg bg-gradient-to-br from-[#2e7d5e] to-[#39a374] text-white text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-lg transition-all inline-flex items-center gap-2"
          >
            {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            Approuver & Assigner
          </button>
        </div>
      </div>
    </div>
  );
}

 
function RefuseModal({ demande, onConfirm, onClose, loading }) {
  const [commentaire, setCommentaire] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="bg-gradient-to-br from-red-700 to-red-500 px-6 py-4">
          <div className="font-serif text-lg font-bold text-white">Refuser la demande</div>
          <div className="text-[12px] text-white/60 mt-0.5">{demande.etudiant_nom} · {demande.entreprise}</div>
        </div>
        <div className="p-6">
          <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">Motif du refus (optionnel)</label>
          <textarea
            className="w-full border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-red-400 bg-[#f8fafc] resize-none h-24"
            placeholder="Expliquer le motif..."
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
          />
        </div>
        <div className="flex justify-end gap-2.5 px-6 pb-6">
          <button onClick={onClose} className="px-5 py-2 rounded-lg border border-[#d1d9e6] text-sm text-[#4a5568] hover:border-[#aab5c4] transition-colors">Annuler</button>
          <button
            onClick={() => onConfirm(commentaire)}
            disabled={loading}
            className="px-5 py-2 rounded-lg bg-gradient-to-br from-red-600 to-red-500 text-white text-sm font-bold disabled:opacity-40 hover:shadow-lg transition-all inline-flex items-center gap-2"
          >
            {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}

 
function DetailDrawer({ demande, onClose, onApprove, onRefuse }) {
  if (!demande) return null;
  const rows = [
    { l: "Étudiant", v: demande.etudiant_nom },
    { l: "CIN", v: demande.etudiant_cin },
    { l: "Niveau", v: demande.etudiant_niveau },
    { l: "Entreprise", v: demande.entreprise },
    { l: "Secteur", v: demande.secteur || "—" },
    { l: "Poste", v: demande.poste },
    { l: "Type", v: demande.type_stage },
    { l: "Période", v: `${demande.date_debut} → ${demande.date_fin}` },
    { l: "Encadreur entreprise", v: demande.encadreur || "—" },
    { l: "Encadrant assigné", v: demande.encadrant_nom ?? "Non assigné" },
    { l: "Déposé le", v: demande.date_depot },
  ];

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg h-full overflow-y-auto shadow-2xl flex flex-col">
        <div className="bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] px-6 py-5 flex items-start justify-between shrink-0">
          <div>
            <div className="font-serif text-xl font-bold text-white">{demande.entreprise}</div>
            <div className="text-[12px] text-white/60 mt-1">{demande.poste} · STG-{demande.id}</div>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white text-xl font-bold bg-transparent border-none cursor-pointer"><XMarkIcon className="w-5 h-5" /></button>
        </div>

        <div className="px-6 py-3 border-b border-[#edf0f7] flex items-center gap-3">
          <Badge status={demande.status} />
          {demande.commentaire && <span className="text-[12px] text-[#7a90aa] italic">"{demande.commentaire}"</span>}
        </div>

        <div className="p-6 flex-1">
          <div className="grid grid-cols-2 gap-3 mb-5">
            {rows.map((r) => (
              <div key={r.l} className="bg-[#f8fafc] border border-[#edf0f7] rounded-lg px-3 py-2.5">
                <div className="text-[10.5px] text-[#7a90aa] mb-0.5">{r.l}</div>
                <div className="text-[13px] font-bold text-[#1b3a6b]">{r.v}</div>
              </div>
            ))}
          </div>

          {demande.competences?.length > 0 && (
            <div className="mb-5">
              <div className="text-xs font-bold text-[#1b3a6b] mb-2 uppercase tracking-wide">Compétences</div>
              <div className="flex flex-wrap gap-2">
                {demande.competences.map((c, i) => (
                  <span key={i} className="bg-blue-50 border border-blue-200 text-blue-700 text-[11.5px] font-medium px-2.5 py-0.5 rounded-full">{c}</span>
                ))}
              </div>
            </div>
          )}

          {demande.description && (
            <div className="bg-[#f8fafc] border border-[#edf0f7] rounded-lg p-4">
              <div className="text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">Description</div>
              <div className="text-[13px] text-[#4a5568] leading-relaxed">{demande.description}</div>
            </div>
          )}
        </div>

        {(demande.status === "soumis" || demande.status === "en_cours") && (
          <div className="px-6 py-4 border-t border-[#edf0f7] flex gap-3 shrink-0">
            <button onClick={onRefuse} className="flex-1 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-bold hover:bg-red-50 transition-colors">
              ❌ Refuser
            </button>
            <button
              onClick={onApprove}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-br from-[#2e7d5e] to-[#39a374] text-white text-sm font-bold hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <CheckIcon className="w-4 h-4" />
              Approuver
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

 
export default function DemandeStageList({ token }) {
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [selected, setSelected] = useState(null);
  const [approveTarget, setApproveTarget] = useState(null);
  const [refuseTarget, setRefuseTarget] = useState(null);
  const [filters, setFilters] = useState({ status: "", niveau: "", search: "" });

  const load = useCallback(() => {
    setLoading(true);
    adminDemandeService.list(token, filters)
      .then(setDemandes)
      .finally(() => setLoading(false));
  }, [token, filters]);

  useEffect(() => { load(); }, [load]);

  const handleApprove = async (encadrantId, commentaire) => {
    setActionLoading(true);
    setActionError("");
    try {
      const updated = await adminDemandeService.approuver(token, approveTarget.id, encadrantId, commentaire);
      setDemandes((prev) => prev.map((d) => d.id === updated.id ? updated : d));
      setApproveTarget(null);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRefuse = async (commentaire) => {
    setActionLoading(true);
    try {
      const updated = await adminDemandeService.refuser(token, refuseTarget.id, commentaire);
      setDemandes((prev) => prev.map((d) => d.id === updated.id ? updated : d));
      setRefuseTarget(null);
    } finally {
      setActionLoading(false);
    }
  };

  const sf = (k) => (e) => setFilters((p) => ({ ...p, [k]: e.target.value }));

  const counts = {
    total: demandes.length,
    soumis: demandes.filter((d) => d.status === "soumis").length,
    en_cours: demandes.filter((d) => d.status === "en_cours").length,
    accepte: demandes.filter((d) => d.status === "accepte").length,
    refuse: demandes.filter((d) => d.status === "refuse").length,
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="font-serif text-2xl font-bold text-[#1b3a6b]">Demandes de stage</div>

      </div>

       
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: "Total", value: counts.total, color: "text-[#1b3a6b]" },
          { label: "Soumis", value: counts.soumis, color: "text-blue-600" },
          { label: "En cours", value: counts.en_cours, color: "text-yellow-600" },
          { label: "Acceptés", value: counts.accepte, color: "text-green-600" },
          { label: "Refusés", value: counts.refuse, color: "text-red-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-[#dde4ef] rounded-xl px-4 py-3 text-center shadow-sm">
            <div className={`font-serif text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-[#7a90aa] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

       
      <div className="bg-white border border-[#dde4ef] rounded-xl px-5 py-4 mb-5 flex flex-wrap gap-3 shadow-sm">
        <input
          className="flex-1 min-w-[200px] border border-[#d1d9e6] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2e7d5e] bg-[#f8fafc]"
          placeholder="🔍 Rechercher étudiant, CIN, entreprise…"
          value={filters.search}
          onChange={sf("search")}
          onKeyDown={(e) => e.key === "Enter" && load()}
        />
        <select className="border border-[#d1d9e6] rounded-lg px-3 py-2 text-sm outline-none bg-[#f8fafc]" value={filters.status} onChange={sf("status")}>
          <option value="">Tous les statuts</option>
          <option value="soumis">Soumis</option>
          <option value="en_cours">En cours</option>
          <option value="accepte">Acceptés</option>
          <option value="refuse">Refusés</option>
        </select>
        <select className="border border-[#d1d9e6] rounded-lg px-3 py-2 text-sm outline-none bg-[#f8fafc]" value={filters.niveau} onChange={sf("niveau")}>
          <option value="">Tous les niveaux</option>
          {["L1", "L2", "L3", "M1", "M2", "D"].map((n) => <option key={n}>{n}</option>)}
        </select>
        <button onClick={load} className="px-4 py-2 rounded-lg bg-[#1b3a6b] text-white text-sm font-semibold hover:bg-[#2a52a0] transition-colors">
          Filtrer
        </button>
      </div>

       
      <div className="bg-white border border-[#dde4ef] rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-[#1b3a6b] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : demandes.length === 0 ? (
          <div className="text-center py-16 text-[#7a90aa] text-sm">
            <div className="text-4xl mb-3"><EnvelopeIcon className="w-10 h-10 mx-auto mb-3 text-gray-300" /></div>Aucune demande trouvée.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f4f7fb] border-b border-[#edf0f7] text-left">
                {["Réf", "Étudiant", "Niv.", "Entreprise / Poste", "Période", "Encadrant", "Statut", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-[11px] font-bold text-[#7a90aa] uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demandes.map((d) => (
                <tr
                  key={d.id}
                  className="border-b border-[#f0f3f8] hover:bg-[#f8fafc] cursor-pointer transition-colors"
                  onClick={() => setSelected(d)}
                >
                  <td className="px-4 py-3 font-bold text-[#1b3a6b] text-[12px]">STG-{d.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#1e2d40]">{d.etudiant_nom}</div>
                    <div className="text-[11px] text-[#7a90aa]">{d.etudiant_cin}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-[#e8f0fb] text-[#1b3a6b] text-[11px] font-bold px-2 py-0.5 rounded-md">{d.etudiant_niveau}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#1e2d40]">{d.entreprise}</div>
                    <div className="text-[11px] text-[#7a90aa]">{d.poste}</div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[#7a90aa] whitespace-nowrap">
                    {d.date_debut} → {d.date_fin}
                  </td>
                  <td className="px-4 py-3 text-[12px]">
                    {d.encadrant_nom
                      ? <span className="text-[#2e7d5e] font-semibold">{d.encadrant_nom}</span>
                      : <span className="text-[#aab5c4] italic">Non assigné</span>}
                  </td>
                  <td className="px-4 py-3"><Badge status={d.status} /></td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    {(d.status === "soumis" || d.status === "en_cours") && (
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => { setActionError(""); setApproveTarget(d); }}
                          className="px-2.5 py-1 rounded-lg bg-green-50 border border-green-200 text-green-700 text-[11px] font-bold hover:bg-green-100 transition-colors whitespace-nowrap"
                        ><CheckIcon className="w-4 h-4" /> Approuver</button>
                        <button
                          onClick={() => setRefuseTarget(d)}
                          className="px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 text-red-600 text-[11px] font-bold hover:bg-red-100 transition-colors"
                        ><XCircleIcon className="w-4 h-4" /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

       
      <DetailDrawer
        demande={selected}
        onClose={() => setSelected(null)}
        onApprove={() => { setActionError(""); setApproveTarget(selected); setSelected(null); }}
        onRefuse={() => { setRefuseTarget(selected); setSelected(null); }}
      />

      {approveTarget && (
        <ApproveModal
          demande={approveTarget}
          token={token}
          onConfirm={handleApprove}
          onClose={() => setApproveTarget(null)}
          loading={actionLoading}
          error={actionError}
        />
      )}

      {refuseTarget && (
        <RefuseModal
          demande={refuseTarget}
          onConfirm={handleRefuse}
          onClose={() => setRefuseTarget(null)}
          loading={actionLoading}
        />
      )}
    </div>
  );
}