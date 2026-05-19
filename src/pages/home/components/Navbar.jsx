export default function Navbar({ student, onLogout }) {
  const fullName = `${student.prenom} ${student.nom}`;
  const initial  = student.prenom?.[0] ?? "?";

  return (
    <nav className="bg-white border-b-4 border-[#2e7d5e] px-8 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-4 py-3.5">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] border-2 border-[#2e7d5e] flex items-center justify-center font-serif text-xl font-bold text-white shrink-0">
          I
        </div>
        <div>
          <div className="font-serif text-sm font-bold text-[#1b3a6b] leading-snug">
            Institut Supérieur d'Informatique et de Multimédia de Sfax
          </div>
          <div className="text-[11px] text-[#7a90aa] mt-0.5">
            Portail de gestion des stages — Espace étudiant
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="text-right">
          <div className="text-sm font-semibold text-[#1e2d40]">{fullName}</div>
          <div className="text-[11px] text-[#7a90aa]">
            {student.niveau} · {student.filiere} · {student.cin}
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] border-2 border-[#2e7d5e] flex items-center justify-center text-white font-bold text-sm shrink-0">
          {initial}
        </div>
        <button
          onClick={onLogout}
          className="bg-white border border-[#d1d9e6] text-[#4a5568] rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer flex items-center gap-1.5 hover:border-red-400 hover:text-red-500 transition-colors"
        >
          ⬅ Déconnexion
        </button>
      </div>
    </nav>
  );
}