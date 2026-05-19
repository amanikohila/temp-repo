import { useState, useEffect } from "react";
import ApplicationCard from "./ApplicationCard";
import { demandeService } from "../services/DemandeService";
import {
  ExclamationTriangleIcon,
  FolderIcon
} from "@heroicons/react/24/outline";

export default function SuiviTab({ student, onNewRequest }) {
  const [apps,    setApps]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const [openId,  setOpenId]  = useState(null);

  useEffect(() => {
    demandeService.list(student.token)
  .then((data) => setApps(data.results ?? data))  // handles both paginated and plain array
  .catch(() => setError("Impossible de charger vos demandes."))
  .finally(() => setLoading(false));
  }, [student.token]);

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-4 border-[#2e7d5e] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-xl px-6 py-10 text-center text-red-700 text-sm">
      <ExclamationTriangleIcon className="w-5 h-5 inline mr-1" />
    </div>
  );

  if (apps.length === 0) return (
    <div className="bg-white border border-[#dde4ef] rounded-xl">
      <div className="text-center py-16 px-8">
        <FolderIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
        <div className="font-serif text-lg text-[#1b3a6b] mb-2">Aucune demande déposée</div>
        <div className="text-[#7a90aa] text-sm mb-5">
          Commencez par soumettre votre première demande de stage.
        </div>
        <button
          onClick={onNewRequest}
          className="bg-gradient-to-br from-[#2e7d5e] to-[#39a374] text-white border-none rounded-lg px-6 py-2.5 text-sm font-bold cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2e7d5e]/30 transition-all"
        >
          Déposer une demande
        </button>
      </div>
    </div>
  );

  return (
    <div>
      {apps.map((app) => (
        <ApplicationCard
          key={app.id}
          app={app}
          isOpen={openId === app.id}
          onToggle={() => setOpenId(openId === app.id ? null : app.id)}
        />
      ))}
    </div>
  );
}