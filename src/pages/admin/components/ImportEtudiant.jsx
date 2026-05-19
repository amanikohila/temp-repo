import { useState } from "react";
import {
  TableCellsIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowDownTrayIcon,
  ArrowRightIcon,
  ArrowPathIcon
} from "@heroicons/react/24/outline";
import etudiantService from "../service/EtudiantService";

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbySlnDZaqMwuuZgu7F6EheS5Y97iRUFnTRUFh7ro6FbOAzbIIV83naNZ4sg0onaXUzXrg/exec";

function extractSheetId(url) {
  const m = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return m ? m[1] : null;
}

const EXPECTED_COLS = "Nom, Prénom, Login, CIN, Sexe, Date de naissance, Lieu de naissance, Adresse, Téléphone, Email, Filière, Niveau, Groupe";

export default function ImportEtudiant({ onClose, onImported }) {
  const [url,     setUrl]    = useState("");
  const [status,  setStatus] = useState("idle"); // idle | loading | done | error
  const [message, setMsg]    = useState("");
  const [count,   setCount]  = useState(0);

  const handleImport = async () => {
    const sheetId = extractSheetId(url.trim());
    if (!sheetId) {
      setStatus("error");
      setMsg("URL invalide. Assurez-vous de coller l'URL complète du Google Sheet.");
      return;
    }

    try {
      setStatus("loading");

      const res  = await fetch(`${APPS_SCRIPT_URL}?sheetId=${sheetId}`, {
        method: "GET",
        redirect: "follow",
        headers: { "Content-Type": "text/plain" },
      });

      const text = await res.text();
      let data;
      try { data = JSON.parse(text); }
      catch {
        setStatus("error");
        setMsg("Réponse invalide du script. Vérifiez le déploiement Apps Script.");
        return;
      }

      if (!data.ok)             { setStatus("error"); setMsg(data.error); return; }
      if (!data.students?.length) { setStatus("error"); setMsg("Aucun étudiant trouvé dans la feuille."); return; }

      await etudiantService.bulkCreate(data.students);

      setCount(data.count);
      onImported();
      setStatus("done");
      setMsg(`${data.count} étudiant(s) importé(s) avec succès.`);
    } catch (err) {
      const apiError = err.response?.data?.error
        || (Array.isArray(err.response?.data) ? JSON.stringify(err.response.data[0]) : null)
        || null;
      setStatus("error");
      setMsg(apiError
        ? `Erreur API : ${apiError}`
        : "Erreur CORS ou réseau. Vérifiez le déploiement Apps Script.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-7">

         
        <div className="flex items-center gap-3 mb-4">
          
          <div>
            <div className="font-serif text-lg font-bold text-[#1b3a6b]">Importer depuis Google Sheets</div>
            <p className="text-[12px] text-[#7a90aa] mb-1">
          Colonnes attendues dans la feuille :
        </p>
            <p className="font-mono text-[11px] text-[#4a6080] bg-[#f0f4fa] rounded-lg px-3 py-2 mb-5 leading-relaxed">
              nom · prenom · login · CIN · sexe · date de naissance · lieu de naissance · adresse · télephone · email · filiére · niveau · groupe
            </p>
          </div>
        </div>

         
        

         
        <label className="block text-[11px] font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-widest">
          URL du Google Sheet
        </label>
        <input
          className="w-full bg-[#f8fafc] border border-[#d1d9e6] rounded-lg px-3.5 py-3 text-sm text-[#1e2d40] outline-none transition-all focus:border-[#2e7d5e] focus:shadow-[0_0_0_3px_rgba(46,125,94,0.1)] placeholder:text-[#b0bdc8] mb-4 disabled:opacity-50"
          placeholder="https://docs.google.com/spreadsheets/d/…"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={status === "loading"}
        />

         
        {status === "error" && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 text-sm text-red-800 mb-4 space-y-2">
            <div className="flex gap-2 items-start">
              <ExclamationTriangleIcon className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
            {message.includes("CORS") && (
              <div className="text-[11.5px] text-red-700 bg-red-100 rounded-lg p-2.5 leading-relaxed">
                <strong>Solution :</strong> Apps Script → Déployer → Gérer les déploiements → modifier →{" "}
                <strong>«&nbsp;Tout le monde&nbsp;»</strong> (sans compte Google requis). Puis créez un nouveau déploiement.
              </div>
            )}
            {message.includes("manquantes") && (
              <div className="text-[11.5px] text-red-700 bg-red-100 rounded-lg p-2.5 leading-relaxed">
                Vérifiez que la première ligne de votre feuille contient exactement les colonnes listées ci-dessus.
              </div>
            )}
          </div>
        )}

         
        {status === "done" && (
          <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-4">
            <div className="flex items-center gap-2 text-green-800 font-semibold text-sm mb-1">
              <CheckCircleIcon className="w-4 h-4 shrink-0" />
              <span>{message}</span>
            </div>
            <div className="text-[11.5px] text-green-700">
              Les identifiants de connexion ont été envoyés par email à chaque étudiant.
            </div>
          </div>
        )}

         
        <div className="flex justify-end gap-3 mt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-[#d1d9e6] text-[13px] font-semibold text-[#7a90aa] hover:text-[#1b3a6b] hover:border-[#1b3a6b] transition-all"
          >
            {status === "done" ? "Fermer" : "Annuler"}
          </button>

          {status !== "done" && (
            <button
              onClick={handleImport}
              disabled={status === "loading" || !url.trim()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] text-white text-[13px] font-bold transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {status === "loading" ? (
                <>
                  <ArrowPathIcon className="w-4 h-4 animate-spin" />
                  Importation…
                </>
              ) : (
                <>
                  <ArrowDownTrayIcon className="w-4 h-4" />
                  Importer
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}