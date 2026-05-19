import { useState, useEffect } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import NouvelleTab from "./components/NouvelleTab";
import SuiviTab from "./components/SuiviTab";
import TopBar from "./components/TopBar";
import KanbanPage from "./components/KanbanBoard";
import { demandeService } from "./services/DemandeService";
import {
  ClipboardDocumentListIcon,
  PlusIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";

export default function HomePage({ student, onLogout }) {
  const [tab,  setTab]  = useState("suivi");
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

 
  const refreshApps = () => {
    demandeService.list(student.token).then((data) => setApps(data.results ?? data)) .catch(() => {});
  };

  useEffect(() => { refreshApps(); }, [student.token]);

  const handleLogout = () => { onLogout(); navigate("/login"); };

  const handleSubmitSuccess = () => {
    refreshApps();          // re-fetch so badge + SuiviTab are up to date
    setTab("suivi");
  };

  return (
    <div className="min-h-screen bg-[#f0f3f8] flex flex-col font-[Noto_Sans,sans-serif] text-[#1e2d40]">
      <TopBar />
      <Navbar student={student} onLogout={handleLogout} />
      <main className="flex-1">
        <Routes>
          <Route
            path="kanban/:id"
            element={<KanbanPage student={student} apps={apps} onLogout={handleLogout} />}
          />
          <Route
            path="*"
            element={
              <div className="max-w-4xl mx-auto px-6 py-7 pb-16">
                <div className="text-xs text-[#7a90aa] mb-4 flex items-center gap-1.5">
                  Accueil <ChevronRightIcon className="w-3.5 h-3.5" />{" "}
                  <strong className="text-[#1b3a6b]">Gestion des stages</strong>
                </div>

                 
                <Hero student={student} apps={apps} />

                 
                <div className="flex border-b-2 border-[#dde4ef] mb-5">
                  <button
                    className={`px-5 py-2.5 border-none bg-transparent font-[inherit] text-[13.5px] font-medium cursor-pointer transition-all border-b-2 -mb-0.5 flex items-center gap-1.5 ${
                      tab === "suivi"
                        ? "text-[#2e7d5e] border-b-[#2e7d5e] font-bold"
                        : "text-[#7a90aa] border-b-transparent hover:text-[#1b3a6b]"
                    }`}
                    onClick={() => setTab("suivi")}
                  >
                    <ClipboardDocumentListIcon className="w-4 h-4" /> Mes Demandes
                    <span className="bg-[#2e7d5e] text-white rounded-xl px-2 py-0.5 text-[11px] font-bold">
                      {apps.length}
                    </span>
                  </button>
                  <button
                    className={`px-5 py-2.5 border-none bg-transparent font-[inherit] text-[13.5px] font-medium cursor-pointer transition-all border-b-2 -mb-0.5 flex items-center gap-1.5 ${
                      tab === "nouvelle"
                        ? "text-[#2e7d5e] border-b-[#2e7d5e] font-bold"
                        : "text-[#7a90aa] border-b-transparent hover:text-[#1b3a6b]"
                    }`}
                    onClick={() => setTab("nouvelle")}
                  >
                    <PlusIcon className="w-4 h-4" /> Nouvelle Demande
                  </button>
                </div>

                {tab === "suivi" && (
                  <SuiviTab
                    apps={apps}           // use shared state, no internal fetch needed
                    student={student}
                    onNewRequest={() => setTab("nouvelle")}
                  />
                )}
                {tab === "nouvelle" && (
                  <NouvelleTab
                    student={student}
                    onSubmitSuccess={handleSubmitSuccess}
                    onCancel={() => setTab("suivi")}
                  />
                )}
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}