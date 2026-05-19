import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/isims-logo.jpg";
import { authService } from "./service/AuthService";

function parseApiError(err) {
  if (!err.response) {
    return "Impossible de contacter le serveur. Vérifiez votre connexion.";
  }

  const { status, data } = err.response;

  if (data && typeof data === "object") {
    const messages = Object.entries(data)
      .flatMap(([key, val]) => {
        const msgs = Array.isArray(val) ? val : [val];
        if (key === "non_field_errors" || key === "detail") return msgs;
        return msgs.map((m) => `${key} : ${m}`);
      })
      .filter(Boolean);

    if (messages.length) return messages.join(" — ");
  }

  const fallbacks = {
    400: "Données invalides. Veuillez vérifier les champs.",
    401: "Identifiant ou mot de passe incorrect.",
    403: "Accès refusé. Vous n'avez pas les droits administrateur.",
    404: "Ressource introuvable.",
    500: "Erreur interne du serveur. Réessayez plus tard.",
  };
  return fallbacks[status] ?? `Erreur inattendue (${status}).`;
}

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    if (!username.trim()) { setError("Veuillez saisir votre identifiant."); return; }
    if (!password.trim()) { setError("Veuillez saisir votre mot de passe."); return; }

    try {
      setLoading(true);
      const data = await authService.login(username.trim(), password);

      if (data.token) localStorage.setItem("token", data.token);


      onLogin(data.user ?? data);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => e.key === "Enter" && !loading && handleLogin();

  return (
    <div className="min-h-screen flex bg-[#f0f3f8] font-[Noto_Sans,sans-serif]">
      <div className="flex-1 flex items-center justify-center p-10">
        <div className="bg-white rounded-2xl shadow-2xl shadow-[#1b3a6b]/13 px-10 py-11 w-full max-w-md">

           
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c8973a] to-[#e8b84b] border-[3px] border-[#1b3a6b] flex items-center justify-center mx-auto mb-3.5 shadow-lg shadow-[#c8973a]/20 overflow-hidden">
            <img src={logo} alt="logo" className="w-full h-full object-cover" />
          </div>
          <div className="font-serif text-xl font-bold text-[#1b3a6b] text-center mb-1">
            Espace Administration
          </div>
          
          <div className="h-px bg-[#edf0f7] mb-6" />

           
          <div className="mb-4">
            <label className="block text-[11.5px] font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-widest">
              Identifiant
            </label>
            <input
              className="w-full bg-[#f8fafc] border border-[#d1d9e6] rounded-lg px-3.5 py-3 text-sm font-[inherit] text-[#1e2d40] outline-none transition-all focus:border-[#c8973a] focus:bg-white focus:shadow-[0_0_0_3px_rgba(200,151,58,0.1)] placeholder:text-[#b0bdc8] disabled:opacity-50"
              placeholder="admin"
              value={username}
              disabled={loading}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={handleKey}
              autoComplete="username"
            />
          </div>

           
          <div className="mb-4">
            <label className="block text-[11.5px] font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-widest">
              Mot de passe
            </label>
            <input
              className="w-full bg-[#f8fafc] border border-[#d1d9e6] rounded-lg px-3.5 py-3 text-sm font-[inherit] text-[#1e2d40] outline-none transition-all focus:border-[#c8973a] focus:bg-white focus:shadow-[0_0_0_3px_rgba(200,151,58,0.1)] placeholder:text-[#b0bdc8] disabled:opacity-50"
              type="password"
              placeholder="••••••••"
              value={password}
              disabled={loading}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKey}
              autoComplete="current-password"
            />
          </div>

           
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 text-sm text-red-800 mb-3.5 flex items-start gap-2">
              <span className="mt-px shrink-0">⚠</span>
              <span>{error}</span>
            </div>
          )}

           
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] text-white border-none rounded-xl py-3 text-[14.5px] font-bold cursor-pointer font-[inherit] transition-all mt-1 hover:from-[#c8973a] hover:to-[#e8b84b] hover:text-[#1b3a6b] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#c8973a]/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12" cy="12" r="10"
                    stroke="currentColor" strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                  />
                </svg>
                Connexion en cours…
              </>
            ) : (
              "Se connecter →"
            )}
          </button>

          
        </div>
      </div>
    </div>
  );
}