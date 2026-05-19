import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { INITIAL_STUDENTS, INITIAL_PROFESSORS, INITIAL_DEMANDS } from "../../data/mockData";
import AdminSidebar from "./components/AdminSideBar";
import ListProfesseur from "./components/ListProfesseur";
import ListEtudiant from "./components/ListEtudiant";
import { authService } from "./service/AuthService";
import DemandeStageList from "./components/DemandeStageList";
import AdminDashboard from "./components/Dashboard";

export default function AdminPage({ onLogout }) {
  const navigate = useNavigate();

  const [students,   setStudents]   = useState(INITIAL_STUDENTS);
  const [professors, setProfessors] = useState(INITIAL_PROFESSORS);

  const path = window.location.pathname.split("/").pop();
  const activeTab = ["dashboard", "students", "professors", "demands"].includes(path)
    ? path
    : "dashboard";

  const handleTabChange = (tab) => navigate(`/admin/${tab}`);

  const handleLogout = async () => {
    onLogout();
    await authService.logout()
    
    navigate("/admin", { replace: true });
  };

  

  return (
    <div className="flex min-h-screen bg-[#f0f3f8] font-[Noto_Sans,sans-serif]">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onLogout={handleLogout}
      />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-[#dde4ef] px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="text-[11px] text-[#7a90aa] tracking-widest uppercase font-semibold">
            🇹🇳 ISIMS · Sfax — Interface d'administration des stages
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c8973a] to-[#e8b84b] flex items-center justify-center text-[#0d1f3c] font-bold text-xs">
              A
            </div>
            <span className="text-[12px] font-bold text-[#1b3a6b]">Administrateur</span>
          </div>
        </div>

        <div className="p-8 max-w-6xl mx-auto">
          <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route
              path="dashboard"
              element={<AdminDashboard token={localStorage.getItem("token")}  />}
            />
            <Route
              path="students"
              element={<ListEtudiant students={students} setStudents={setStudents} />}
            />
            <Route
              path="professors"
              element={<ListProfesseur professors={professors} setProfessors={setProfessors} />}
            />
            <Route
              path="demands"
              element={<DemandeStageList token={localStorage.getItem("token")} />}
            />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}