import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage           from "./pages/login/LoginPage";
import HomePage            from "./pages/home/Home";
import AdminLoginPage      from "./pages/admin/Login";
import AdminPage           from "./pages/admin/AdminPage";
import EnseignantHomePage  from "./pages/enseignant/EnsiegnantHomePage";  // ← add
import { authService }           from "./pages/admin/service/AuthService";
import { etudiantAuthService }   from "./pages/login/services/EtudiantAuthService";
import { enseignantAuthService } from "./pages/login/services/EnseignantAuthService";
import KanbanBoard from "./pages/home/components/KanbanBoard";

function AdminRoute({ admin, children }) {
  if (admin === undefined) return null;
  return admin ? children : <Navigate to="/admin" replace />;
}

function StudentRoute({ student, children }) {
  if (student === undefined) return null;
  return student ? children : <Navigate to="/login" replace />;
}

function Spinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0f3f8]">
      <div className="w-8 h-8 border-4 border-[#1b3a6b] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [student,    setStudent]    = useState(undefined);
  const [enseignant, setEnseignant] = useState(undefined);
  const [admin,      setAdmin]      = useState(undefined);

  useEffect(() => {
 
    const adminToken = localStorage.getItem("token");
    if (adminToken) {
      authService.me()
        .then(setAdmin)
        .catch(() => { localStorage.removeItem("token"); setAdmin(null); });
    } else { setAdmin(null); }

 
    const etudiantToken = localStorage.getItem("etudiant_token");
    if (etudiantToken) {
      etudiantAuthService.me(etudiantToken)
        .then((e) => setStudent({
          ...e, token: etudiantToken,
          name:       `${e.prenom} ${e.nom}`,
          idCard:     e.cin,
          specialite: e.filiere,
        }))
        .catch(() => { localStorage.removeItem("etudiant_token"); setStudent(null); });
    } else { setStudent(null); }

 
    const enseignantToken = localStorage.getItem("enseignant_token");
    if (enseignantToken) {
      enseignantAuthService.me(enseignantToken)
        .then((e) => setEnseignant({ ...e, token: enseignantToken }))
        .catch(() => { localStorage.removeItem("enseignant_token"); setEnseignant(null); });
    } else { setEnseignant(null); }
  }, []);

  const handleLogin = ({ token, etudiant, enseignant: ens, role }) => {
    if (role === "etudiant") {
      localStorage.setItem("etudiant_token", token);
      setStudent({
        ...etudiant, token,
        name:       `${etudiant.prenom} ${etudiant.nom}`,
        idCard:     etudiant.cin,
        specialite: etudiant.filiere,
      });
    } else {
      localStorage.setItem("enseignant_token", token);
      setEnseignant({ ...ens, token });
    }
  };

  const handleStudentLogout = async () => {
    const token = student?.token;
    setStudent(null);
    localStorage.removeItem("etudiant_token");
    if (token) await etudiantAuthService.logout(token);
  };

  const handleEnseignantLogout = async () => {
    const token = enseignant?.token;
    setEnseignant(null);
    localStorage.removeItem("enseignant_token");
    if (token) await enseignantAuthService.logout(token);
  };

 
  const handleAdminLogout = async () => {
    try { await authService.logout(); } catch (_) {}
    localStorage.removeItem("token");
    setAdmin(null);
  };

  if (student === undefined || enseignant === undefined || admin === undefined) return <Spinner />;

  return (
    <BrowserRouter>
      <Routes>
         
        <Route
            path="/login"
            element={
              student    ? <Navigate to="/home"           replace /> :
              enseignant ? <Navigate to="/enseignant/home" replace /> :
                          <LoginPage onLogin={handleLogin} />
            }
          />
        <Route
          path="/home/*"
          element={
            <StudentRoute student={student}>
              <HomePage student={student} onLogout={handleStudentLogout} />
            </StudentRoute>
          }
        />

         
        <Route
          path="/enseignant/*"
          element={
            enseignant
              ? <EnseignantHomePage token={{ token: enseignant.token }} enseignant={enseignant} onLogout={handleEnseignantLogout} />
              : <Navigate to="/login" replace />
          }
        />


         
        <Route
          path="/admin"
          element={admin ? <Navigate to="/admin/dashboard" replace /> : <AdminLoginPage onLogin={setAdmin} />}
        />
        <Route
          path="/admin/*"
          element={
            <AdminRoute admin={admin}>
              <AdminPage onLogout={handleAdminLogout} />
            </AdminRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}