import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/isims-logo.jpg";
import { etudiantAuthService } from "./services/EtudiantAuthService";
import { enseignantAuthService } from "./services/EnseignantAuthService";

export default function LoginPage({ onLogin }) {
  const [role,     setRole]     = useState(null);
  const [id,       setId]       = useState("");
  const [pwd,      setPwd]      = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loading,  setLoading]  = useState(false);
  const navigate = useNavigate();

  const handleSelectRole = (r) => {
    setRole(r);
    setId("");
    setPwd("");
    setLoginErr("");
  };

  const handleLogin = async () => {
    if (!role)              { setLoginErr("Veuillez sélectionner votre rôle."); return; }
    if (!id.trim() || !pwd) { setLoginErr("Veuillez remplir tous les champs."); return; }

    setLoading(true);
    setLoginErr("");
    try {
      const service = role === "etudiant" ? etudiantAuthService : enseignantAuthService;
      const data    = await service.login(id.trim(), pwd);
      onLogin({ ...data, role });
      navigate("/home");
    } catch (err) {
      setLoginErr(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => e.key === "Enter" && handleLogin();

  const isEtudiant    = role === "etudiant";
  const idLabel       = isEtudiant ? "Numéro CIN" : "Matricule";
  const idPlaceholder = isEtudiant ? "ex : 12345678" : "ex : E-2024-001";

  return (
    <div className="min-h-screen flex bg-[#f0f3f8] font-[Noto_Sans,sans-serif]">

      <div className="w-[42%] bg-gradient-to-br from-[#1b3a6b] via-[#224490] to-[#1d3c75] px-12 py-14 flex flex-col justify-center relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url('https://upload.wikimedia.org/wikipedia/commons/7/79/%D8%A7%D9%84%D9%85%D8%B9%D9%87%D8%AF_%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%8A_%D9%84%D9%84%D8%A7%D8%B9%D9%84%D8%A7%D9%85%D9%8A%D8%A9_%D9%88_%D8%A7%D9%84%D9%85%D9%84%D8%AA%D9%8A%D9%85%D9%8A%D8%AF%D9%8A%D8%A7_%D8%A8%D8%B5%D9%81%D8%A7%D9%82%D8%B3.JPG')`,
            opacity: 0.12,
          }}
        />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#2e7d5e]/15 pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-44 h-44 rounded-full bg-white/[0.03] pointer-events-none" />
        <div className="relative z-10">
          <div className="text-[11px] text-white/45 mb-10 font-bold tracking-widest uppercase">
            ISIMS · Sfax
          </div>
          <h2 className="font-serif text-[24px] text-white leading-snug mb-3">
            Portail de Gestion des Stages Étudiants
          </h2>
          <div className="mt-12 text-[11px] text-[#8ab3e0]/40 leading-7">
            Institut Supérieur d'Informatique et de Multimédia de Sfax
            <br />Université de Sfax — Ministère de l'Enseignement Supérieur
            <br />République Tunisienne
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-10">
        <div className="bg-white rounded-2xl shadow-2xl shadow-[#1b3a6b]/10 px-9 py-10 w-full max-w-md">

          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#c8973a] to-[#e8b84b] border-[3px] border-[#1b3a6b] flex items-center justify-center mx-auto mb-3 shadow-lg shadow-[#c8973a]/20 overflow-hidden">
            <img src={logo} alt="logo" className="w-full h-full object-cover" />
          </div>

          <div className="font-serif text-xl font-bold text-[#1b3a6b] text-center mb-3">
            {role === "enseignant" ? "Espace Enseignant" : role === "etudiant" ? "Espace Étudiant" : "Bienvenue"}
          </div>
          <div className="h-px bg-[#edf0f7] mb-5" />

          <label className="block text-[11px] font-bold text-[#1b3a6b] mb-2 uppercase tracking-widest">
            Je suis…
          </label>
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            {[
              { key: "etudiant",   label: "Étudiant",   sub: "Espace stage"     },
              { key: "enseignant", label: "Enseignant", sub: "Espace encadrant" },
            ].map(({ key, label, sub }) => (
              <button
                key={key}
                onClick={() => handleSelectRole(key)}
                className={`relative flex flex-col items-center gap-1.5 rounded-xl border-[1.5px] py-3.5 px-2 text-center transition-all
                  ${role === key
                    ? "border-[#1b3a6b] bg-[#f0f4fa] shadow-[0_0_0_3px_rgba(27,58,107,0.08)]"
                    : "border-[#d1d9e6] bg-[#f8fafc] hover:border-[#2e7d5e] hover:bg-[#f0faf6]"
                  }`}
              >
                {role === key && (
                  <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#1b3a6b] flex items-center justify-center">
                    <svg width="8" height="8" viewBox="0 0 10 10">
                      <polyline points="1.5,5 4,7.5 8.5,2" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                )}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center
                  ${key === "etudiant"   ? (role === key ? "bg-[#b5d4f4]" : "bg-[#e6f1fb]") : ""}
                  ${key === "enseignant" ? (role === key ? "bg-[#9fe1cb]" : "bg-[#e1f5ee]") : ""}
                `}>
                  {key === "etudiant" ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#185fa5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5"/>
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0f6e56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                    </svg>
                  )}
                </div>
                <span className="text-[13px] font-bold text-[#1b3a6b]">{label}</span>
                <span className="text-[10.5px] text-[#7a8fa8]">{sub}</span>
              </button>
            ))}
          </div>

          {role && (
            <>
              <div className="mb-4">
                <label className="block text-[11px] font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-widest">
                  {idLabel}
                </label>
                <input
                  className="w-full bg-[#f8fafc] border border-[#d1d9e6] rounded-lg px-3.5 py-3 text-sm text-[#1e2d40] outline-none transition-all focus:border-[#2e7d5e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,125,94,0.1)]"
                  placeholder={idPlaceholder}
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  onKeyDown={handleKey}
                  disabled={loading}
                  autoFocus
                />
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-[11px] font-bold text-[#1b3a6b] uppercase tracking-widest">
                    Mot de passe
                  </label>
                </div>
                <input
                  className="w-full bg-[#f8fafc] border border-[#d1d9e6] rounded-lg px-3.5 py-3 text-sm text-[#1e2d40] outline-none transition-all focus:border-[#2e7d5e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,125,94,0.1)]"
                  type="password"
                  placeholder="••••••••"
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  onKeyDown={handleKey}
                  disabled={loading}
                />
              </div>

              {loginErr && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 text-sm text-red-800 mb-3.5">
                  ⚠ {loginErr}
                </div>
              )}

              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] text-white border-none rounded-xl py-3 text-[14px] font-bold cursor-pointer transition-all mt-1 hover:from-[#2e7d5e] hover:to-[#39a374] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#2e7d5e]/30 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Connexion…
                  </span>
                ) : "Se connecter →"}
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}