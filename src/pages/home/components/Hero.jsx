import { useState, useEffect } from "react";
import { demandeService } from "../services/DemandeService";

export default function Hero({ student }) {
  const [apps,    setApps]    = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    demandeService.list(student.token)
    .then((data) => setApps(data.results ?? data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [student.token]);

  const stats = [
    { n: apps.length,                                                          l: "Dossiers déposés" },
    { n: apps.filter((a) => a.status === "accepte").length,                    l: "Dossiers validés" },
    { n: apps.filter((a) => a.status === "soumis" || a.status === "en_cours").length, l: "En attente" },
  ];

  return (
    <div className="bg-gradient-to-br from-[#1b3a6b] via-[#224490] to-[#1e3d80] rounded-xl px-8 py-7 text-white mb-6 relative overflow-hidden">
      <div className="absolute -right-12 -bottom-14 w-56 h-56 rounded-full bg-[#2e7d5e]/20 pointer-events-none" />
      <div className="absolute right-28 -top-10 w-36 h-36 rounded-full bg-white/[0.04] pointer-events-none" />
      <div className="relative z-10">
        <div className="text-[10.5px] tracking-widest uppercase text-[#8ab3e0] font-bold mb-1">
          Tableau de bord · Stages
        </div>
        <div className="font-serif text-2xl font-bold mb-1">
          Bienvenue, {student.prenom} {student.nom}
        </div>
        <div className="text-sm text-[#8ab3e0]">
          Gérez vos demandes de stage et suivez leur état d'avancement depuis cet espace.
        </div>
        <div className="flex gap-3.5 mt-5">
          {stats.map((s) => (
            <div key={s.l} className="bg-white/10 border border-white/[0.13] rounded-xl px-4 py-2.5 min-w-[110px]">
              <div className="font-serif text-2xl font-bold text-[#7dd3b8]">
                {loading ? (
                  <span className="inline-block w-5 h-5 border-2 border-[#7dd3b8] border-t-transparent rounded-full animate-spin align-middle" />
                ) : s.n}
              </div>
              <div className="text-[11px] text-[#8ab3e0] mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}