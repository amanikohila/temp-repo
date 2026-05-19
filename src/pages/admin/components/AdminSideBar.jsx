import {
  Squares2X2Icon,
  AcademicCapIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
  ArrowLeftOnRectangleIcon
} from "@heroicons/react/24/outline";

import logo from "../../../assets/isims-logo.jpg";


const NAV_ITEMS = [
  { key: "dashboard",  icon: <Squares2X2Icon className="w-5 h-5" />, label: "Tableau de bord" },
  { key: "students",   icon: <AcademicCapIcon className="w-5 h-5" />, label: "Étudiants" },
  { key: "professors", icon: <UserGroupIcon className="w-5 h-5" />, label: "Professeurs" },
  { key: "demands",    icon: <ClipboardDocumentListIcon className="w-5 h-5" />, label: "Demandes de stage" },
];
  export default function AdminSidebar({ activeTab, setActiveTab, counts, onLogout }) {
    return (
      <aside className="w-60 shrink-0 bg-[#0d1f3c] min-h-screen flex flex-col">
        <div className="px-5 py-6 border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c8973a] to-[#e8b84b] flex items-center justify-center font-serif text-lg font-bold text-[#0d1f3c] shrink-0">
              <img src={logo} alt="logo" className="w-full h-full object-cover" />
              
            </div>
            <div>
              <div className="text-white font-serif text-[13px] font-bold leading-tight">ISIMS Admin</div>
              <div className="text-[#8ab3e0] text-[10px] mt-0.5">Gestion des stages</div>
            </div>
          </div>
        </div>
  
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group ${
                  isActive
                    ? "bg-[#c8973a] text-[#0d1f3c]"
                    : "text-[#8ab3e0] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                <span className="text-[13px] font-semibold flex-1">{item.label}</span>
                
              </button>
            );
          })}
        </nav>
  
        <div className="px-4 py-5 border-t border-white/[0.07]">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-[#8ab3e0] hover:text-red-300 hover:bg-red-500/10 transition-all text-[13px] font-semibold"
          >
            <ArrowLeftOnRectangleIcon className="w-5 h-5" /> Déconnexion
          </button>
        </div>
      </aside>
    );
  }