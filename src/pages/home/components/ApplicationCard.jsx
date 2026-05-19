import { useNavigate } from "react-router-dom";
import { getStatusMeta, getStepState , STATUS_STEPS } from "../../../utils/statusHelpers.jsx";
import {
  CheckIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  AcademicCapIcon,
  ChatBubbleLeftEllipsisIcon,
  RectangleStackIcon
} from "@heroicons/react/24/outline";

function StepDot({ state, icon }) {
  const base = "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all";
  const variants = {
    done: "bg-[#2e7d5e] border-[#2e7d5e] text-white",
    active: "bg-white border-[#2e7d5e] text-[#2e7d5e] shadow-[0_0_0_4px_rgba(46,125,94,0.12)]",
    pending: "bg-[#f4f7fb] border-[#d1d9e6] text-[#aab5c4]",
  };
  return (
    <div className={`${base} ${variants[state]}`}>
      {state === "done" ? <CheckIcon className="w-4 h-4" /> : icon}
    </div>
  );
}

function Stepper({ currentStatus }) {
  return (
    <div className="flex items-start my-4">
      {STATUS_STEPS.map((step, i) => {
        const st = getStepState(step.key, currentStatus);
        return (
          <div key={step.key} className={`flex items-start ${i < STATUS_STEPS.length - 1 ? "flex-1" : ""}`}>
            <div className="flex flex-col items-center gap-1">
              <StepDot state={st} icon={step.icon} />
              <span className={`text-[10.5px] font-semibold text-center max-w-[80px] leading-tight ${st === "pending" ? "text-[#aab5c4]" : "text-[#2e7d5e]"
                }`}>
                {step.label}
              </span>
            </div>
            {i < STATUS_STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mt-4 ${st === "done" ? "bg-[#2e7d5e]" : "bg-[#e4eaf2]"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ApplicationCard({ app, isOpen, onToggle }) {
  const navigate = useNavigate();
  const sm = getStatusMeta(app.status);
  const dateDepot = app.date_depot;
  const dateDebut = app.date_debut;
  const dateFin = app.date_fin;
  const ref = `STG-${app.id}`;

  return (
    <div
      className="bg-white border border-[#dde4ef] rounded-xl mb-3 overflow-hidden cursor-pointer hover:shadow-lg hover:shadow-[#1b3a6b]/10 transition-shadow"
      onClick={onToggle}
    >
      <div className="px-5 py-4 flex justify-between items-start">
        <div>
          <div className="text-[15px] font-bold text-[#1b3a6b] mb-0.5">{app.entreprise}</div>
          <div className="text-xs text-[#7a90aa]">
            {app.poste}&nbsp;·&nbsp;Déposé le {dateDepot}&nbsp;·&nbsp;
            <span className="text-[#1b3a6b] font-bold">{ref}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-2xl text-xs font-semibold border ${sm.bg} ${sm.text} ${sm.border}`}>
            {sm.icon} {sm.label}
          </span>
          <span className="text-[#aab5c4] text-base">{isOpen
            ? <ChevronUpIcon className="w-4 h-4" />
            : <ChevronDownIcon className="w-4 h-4" />
          }</span>
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-[#edf0f7]">
          {app.status !== "refuse" && <Stepper currentStatus={app.status} />}

          <div className="grid grid-cols-2 gap-2 mt-3">
            {[
              { l: "Période", v: `${dateDebut} → ${dateFin}` },
              { l: "Poste", v: app.poste },
              { l: "Entreprise", v: app.entreprise },
              { l: "Date de dépôt", v: dateDepot },
              { l: "Référence", v: ref },
              { l: "Type", v: app.type_stage?.replace(/_/g, " ") },
            ].map((d) => (
              <div key={d.l} className="bg-[#f8fafc] border border-[#edf0f7] rounded-lg px-3 py-2.5">
                <div className="text-[11px] text-[#7a90aa] mb-0.5">{d.l}</div>
                <div className="text-[13px] font-bold text-[#1b3a6b]">{d.v}</div>
              </div>
            ))}
          </div>

           
          {app.status === "accepte" && app.encadrant_nom && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 mt-3 flex items-center gap-3">
              <AcademicCapIcon className="w-6 h-6 text-blue-600" />
              <div>
                <div className="text-[10.5px] font-bold text-blue-700 uppercase tracking-widest mb-0.5">
                  Encadrant assigné
                </div>
                <div className="text-[13px] font-bold text-blue-900">{app.encadrant_nom}</div>
              </div>
            </div>
          )}

           
          {app.commentaire && (
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 mt-3">
              <div className="text-[10.5px] font-bold text-green-700 uppercase tracking-widest mb-1">
                <ChatBubbleLeftEllipsisIcon className="w-4 h-4 inline mr-1" />
              </div>
              <div className="text-[13px] text-green-800">{app.commentaire}</div>
            </div>
          )}

           
          {app.status === "accepte" && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate(`/home/kanban/${app.id}`, { state: { app } }); }}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-[#2e7d5e] hover:bg-[#246348] text-white text-[13px] font-semibold py-2.5 rounded-xl transition-colors"
            >
              <RectangleStackIcon className="w-4 h-4" /> Ouvrir le tableau Kanban
            </button>
          )}
        </div>
      )}
    </div>
  );
}