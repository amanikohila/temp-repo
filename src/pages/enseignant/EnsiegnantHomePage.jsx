import { useState, useEffect } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import { enseignantAuthService } from "../login/services/EnseignantAuthService";

import {
  CheckCircleIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  Squares2X2Icon,
  ArrowLeftOnRectangleIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";
import KanbanPage from "../home/components/KanbanBoard";


function StageCard({ d, onKanban }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="bg-white border border-[#dde4ef] rounded-xl mb-3 overflow-hidden cursor-pointer hover:shadow-lg hover:shadow-[#1b3a6b]/10 transition-shadow"
      onClick={() => setIsOpen((o) => !o)}
    >
      <div className="px-5 py-4 flex justify-between items-start">
        <div>
          <div className="text-[15px] font-bold text-[#1b3a6b] mb-0.5">{d.entreprise}</div>
          <div className="text-xs text-[#7a90aa]">
            {d.poste}&nbsp;·&nbsp;Déposé le {d.date_depot}&nbsp;·&nbsp;
            <span className="font-bold text-[#1b3a6b]">STG-{d.id}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="bg-green-50 border border-green-200 text-green-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <CheckCircleIcon className="w-4 h-4" />
            Accepté
          </span>
          {isOpen ? (
            <ChevronUpIcon className="w-4 h-4 text-[#aab5c4]" />
          ) : (
            <ChevronDownIcon className="w-4 h-4 text-[#aab5c4]" />
          )}
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-[#edf0f7]">
          <div className="grid grid-cols-2 gap-2 mt-4">
            {[
              { l: "Étudiant",   v: d.etudiant_nom },
              { l: "CIN",        v: d.etudiant_cin },
              { l: "Niveau",     v: d.etudiant_niveau },
              { l: "Type stage", v: d.type_stage?.replace(/_/g, " ") },
              { l: "Période",    v: `${d.date_debut} → ${d.date_fin}` },
              { l: "Entreprise", v: d.entreprise },
              { l: "Secteur",    v: d.secteur || "—" },
              { l: "Adresse",    v: d.adresse || "—" },
              { l: "Encadreur",  v: d.encadreur || "—" },
              { l: "Email enc.", v: d.email_enc || "—" },
              { l: "Référence",  v: `STG-${d.id}` },
              { l: "Déposé le",  v: d.date_depot },
            ].map((r) => (
              <div key={r.l} className="bg-[#f8fafc] border border-[#edf0f7] rounded-lg px-3 py-2.5">
                <div className="text-[10.5px] text-[#7a90aa] mb-0.5">{r.l}</div>
                <div className="text-[13px] font-bold text-[#1b3a6b]">{r.v}</div>
              </div>
            ))}
          </div>

          {d.competences?.length > 0 && (
            <div className="mt-4">
              <div className="text-[10.5px] font-bold text-[#1b3a6b] uppercase tracking-widest mb-2">
                Compétences
              </div>
              <div className="flex flex-wrap gap-2">
                {d.competences.map((c, i) => (
                  <span
                    key={i}
                    className="bg-blue-50 border border-blue-200 text-blue-700 text-[11.5px] font-medium px-2.5 py-0.5 rounded-full"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {d.description && (
            <div className="bg-[#f8fafc] border border-[#edf0f7] rounded-lg p-4 mt-4">
              <div className="text-[10.5px] font-bold text-[#1b3a6b] uppercase tracking-widest mb-1.5">
                Description du stage
              </div>
              <div className="text-[13px] text-[#4a5568] leading-relaxed">{d.description}</div>
            </div>
          )}

          {d.commentaire && (
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 mt-4">
              <div className="text-[10.5px] font-bold text-green-700 uppercase tracking-widest mb-1">
                💬 Note de l'administration
              </div>
              <div className="text-[13px] text-green-800">{d.commentaire}</div>
            </div>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); onKanban(d); }}
            className="mt-4 w-full flex items-center justify-center gap-2 bg-[#2e7d5e] hover:bg-[#246348] text-white text-[13px] font-semibold py-2.5 rounded-xl transition-colors"
          >
            <Squares2X2Icon className="w-4 h-4" />
            Ouvrir le tableau Kanban
          </button>
        </div>
      )}
    </div>
  );
}
 
function EnseignantNavbar({ enseignant, onLogout }) {
  return (
    <nav className="bg-white border-b-4 border-[#2e7d5e] px-8 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <div className="font-serif text-sm font-bold text-[#1b3a6b]">
        Institut Supérieur d'Informatique et de Multimédia de Sfax
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-sm font-semibold text-[#1e2d40]">
            {enseignant.prenom} {enseignant.nom}
          </div>
          <div className="text-[11px] text-[#7a90aa]">
            {enseignant.grade} · {enseignant.specialite}
          </div>
        </div>

        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2e7d5e] to-[#39a374] border-2 border-[#1b3a6b] flex items-center justify-center text-white font-bold text-sm">
          {enseignant.prenom?.[0]}
        </div>

        <button
          onClick={onLogout}
          className="bg-white border border-[#d1d9e6] text-[#4a5568] rounded-lg px-3.5 py-2 text-xs font-semibold hover:border-red-400 hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <ArrowLeftOnRectangleIcon className="w-4 h-4" />
          Déconnexion
        </button>
      </div>
    </nav>
  );
}


function DashboardContent({ enseignant, stages, loading, error, onKanban }) {
  return (
    <div className="min-h-screen bg-[#f0f3f8] font-[Noto_Sans,sans-serif]">
      <main className="max-w-4xl mx-auto px-6 py-8">

          
        <div className="bg-gradient-to-br from-[#1b3a6b] via-[#224490] to-[#1e3d80] rounded-xl px-8 py-7 text-white mb-6 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-14 w-56 h-56 rounded-full bg-[#2e7d5e]/20 pointer-events-none" />
          <div className="relative z-10">
            <div className="text-[10.5px] tracking-widest uppercase text-[#8ab3e0] font-bold mb-1">
              Tableau de bord · Encadrement
            </div>
            <div className="font-serif text-2xl font-bold mb-1">
              Bienvenue, {enseignant.prenom} {enseignant.nom}
            </div>
            <div className="text-sm text-[#8ab3e0]">
              Gérez vos stages encadrés et suivez l'avancement des étudiants.
            </div>
            <div className="flex gap-3.5 mt-5">
              {[
                { n: stages.length,                          l: "Stages encadrés" },
                { n: enseignant.max_etudiants,               l: "Capacité max" },
                { n: enseignant.max_etudiants - stages.length, l: "Places libres" },
              ].map((s) => (
                <div key={s.l} className="bg-white/10 border border-white/[0.13] rounded-xl px-4 py-2.5 min-w-[110px]">
                  <div className="font-serif text-2xl font-bold text-[#7dd3b8]">{s.n}</div>
                  <div className="text-[11px] text-[#8ab3e0] mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

          
        <div className="font-serif text-lg font-bold text-[#1b3a6b] mb-4 flex items-center gap-2">
          <ClipboardDocumentListIcon className="w-5 h-5" />
          Mes stages encadrés
        </div>

          
        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-[#2e7d5e] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-6 py-8 text-center text-red-700 text-sm">
            ⚠ {error}
          </div>
        )}

        {!loading && !error && stages.length === 0 && (
          <div className="bg-white border border-[#dde4ef] rounded-xl text-center py-16">
            <ClipboardDocumentListIcon className="w-10 h-10 mx-auto text-gray-400 mb-3" />
            <div className="font-serif text-lg text-[#1b3a6b] mb-1">Aucun stage assigné</div>
            <div className="text-[#7a90aa] text-sm">
              Les stages qui vous sont assignés apparaîtront ici.
            </div>
          </div>
        )}

        {!loading && !error && stages.map((d) => (
          <StageCard key={d.id} d={d} onKanban={onKanban} />
        ))}

      </main>
    </div>
  );
}


export default function EnseignantHomePage({ enseignant, onLogout, token }) {
  const [stages,  setStages]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const navigate = useNavigate();

  const refreshStages = () => {
    setLoading(true);
    enseignantAuthService
      .mesStages(enseignant.token, enseignant.id)
      .then(setStages)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { refreshStages(); }, [enseignant.id]);

  const handleLogout = async () => {
    await onLogout();
    navigate("/login");
  };

  const handleKanban = (stage) => {
    navigate(`/enseignant/kanban/${stage.id}`, { state: { app: stage } });
  };

  return (
    <div className="min-h-screen bg-[#f0f3f8] flex flex-col font-[Noto_Sans,sans-serif] text-[#1e2d40]">

        
      <EnseignantNavbar enseignant={enseignant} onLogout={handleLogout} />

      <main className="flex-1">
        <Routes>
          <Route
            path="kanban/:id"
            element={<KanbanPage student={token} />}
          />
          <Route
            path="*"
            element={
              <DashboardContent
                enseignant={enseignant}
                stages={stages}
                loading={loading}
                error={error}
                onKanban={handleKanban}
              />
            }
          />
        </Routes>
      </main>

    </div>
  );
}