import { useState } from "react";
import professeurService from "../service/ProfesseurService";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbypXPORtaNniO375w8S7Acn6VK5HxtaBbel300coR0u5PFCW92w-Rbm2Peuvqg4XJZR7Q/exec";

function extractSheetId(url) {
  const m = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return m ? m[1] : null;
}

 
function formatBulkError(data) {
  if (!data) return "Erreur inconnue.";

 
  if (Array.isArray(data)) {
    const msgs = [];
    data.forEach((rowErr, i) => {
      if (rowErr && typeof rowErr === "object" && Object.keys(rowErr).length > 0) {
        const fields = Object.entries(rowErr)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join(" | ");
        msgs.push(`Ligne ${i + 1} — ${fields}`);
      }
    });
    return msgs.length ? msgs.join("\n") : "Erreur de validation.";
  }

 
  if (typeof data === "object") {
    return Object.entries(data)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
      .join("\n");
  }

  return String(data);
}

export default function ImportProfesseur({ onClose, onImported, existingMatricules = new Set() }) {
  const [url, setUrl]         = useState("");
  const [status, setStatus]   = useState("idle"); // idle | loading | done | error
  const [message, setMsg]     = useState("");
  const [skipped, setSkipped] = useState(0);

  const handleImport = async () => {
    const sheetId = extractSheetId(url.trim());
    if (!sheetId) { setStatus("error"); setMsg("URL invalide."); return; }

    try {
      setStatus("loading");
      setSkipped(0);

 
      const res = await fetch(`${APPS_SCRIPT_URL}?sheetId=${sheetId}`, {
        method: "GET",
        redirect: "follow",
        headers: { "Content-Type": "text/plain" },
      });

      const text = await res.text();
      let data;
      try { data = JSON.parse(text); }
      catch { setStatus("error"); setMsg("Réponse invalide du script. Vérifiez le déploiement."); return; }

      if (!data.ok) { setStatus("error"); setMsg(data.error); return; }

      const allRows = data.professors ?? [];

 
      const newRows = allRows.filter((p) => !existingMatricules.has(p.matricule));
      const skippedCount = allRows.length - newRows.length;
      setSkipped(skippedCount);

      if (newRows.length === 0) {
        setStatus("done");
        setMsg(`Aucun nouvel enseignant à importer (${skippedCount} déjà présent${skippedCount > 1 ? "s" : ""}).`);
        return;
      }

 
      const { data: saved } = await professeurService.bulkCreate(newRows);
      console.debug(data)
      const savedArray = Array.isArray(saved) ? saved : (saved?.results ?? []);

      onImported(data.professors);
      setStatus("done");
      setMsg(
        `${data.count} enseignant(s) importé(s) avec succès.` +
        (skippedCount > 0 ? ` (${skippedCount} ignoré${skippedCount > 1 ? "s" : ""} car déjà présent${skippedCount > 1 ? "s" : ""})` : "")
      );
    } catch (err) {
      const errData = err.response?.data;
      setStatus("error");
      setMsg(errData ? formatBulkError(errData) : "Erreur CORS ou réseau. Vérifiez le déploiement Apps Script.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7 font-[Noto_Sans,sans-serif]">

        <div className="font-serif text-lg font-bold text-[#1b3a6b] mb-1">
          Importer depuis Google Sheets
        </div>
        <p className="text-[12px] text-[#7a90aa] mb-1">
          Colonnes attendues dans la feuille :
        </p>
        <p className="font-mono text-[11px] text-[#4a6080] bg-[#f0f4fa] rounded-lg px-3 py-2 mb-5 leading-relaxed">
          matricule · nom · prenom · email · telephone · specialite · grade · date_recrutement
        </p>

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
              <span>⚠</span>
              <pre className="whitespace-pre-wrap text-[12px] leading-relaxed">{message}</pre>
            </div>
            {message.includes("CORS") && (
              <div className="text-[11.5px] text-red-700 bg-red-100 rounded-lg p-2.5 leading-relaxed">
                <strong>Solution :</strong> Apps Script → Déployer → Gérer les déploiements → modifier →{" "}
                <strong>«&nbsp;Tout le monde&nbsp;»</strong> (sans compte Google requis). Puis créez un nouveau déploiement.
              </div>
            )}
          </div>
        )}

        {status === "done" && (
          <div className="bg-green-50 border border-green-200 rounded-lg px-3.5 py-2.5 text-sm text-green-800 mb-4 flex gap-2 items-start">
            <span>✅</span>
            <pre className="whitespace-pre-wrap text-[12px] leading-relaxed">{message}</pre>
          </div>
        )}

        <div className="flex justify-end gap-3">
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
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                  </svg>
                  Importation…
                </>
              ) : "Importer →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}