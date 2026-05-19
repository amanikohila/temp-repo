import { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import {
  ClipboardDocumentListIcon,
  AcademicCapIcon,
  UserGroupIcon,
  CheckCircleIcon,
  CheckBadgeIcon,
  XCircleIcon,
  ClockIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { dashboardService } from "../service/DashboardService";

const STATUS_COLORS = {
  soumis:   "#3b82f6",
  en_cours: "#f59e0b",
  accepte:  "#22c55e",
  refuse:   "#ef4444",
};
const STATUS_LABELS = {
  soumis:   "Soumis",
  en_cours: "En cours",
  accepte:  "Accepté",
  refuse:   "Refusé",
};
const NIVEAU_COLORS = ["#1b3a6b","#2563eb","#3b82f6","#60a5fa","#93c5fd","#bfdbfe"];

 
function KpiCard({ icon: Icon, iconColor, label, value, color = "text-[#1b3a6b]", sub }) {
  return (
    <div className="bg-white border border-[#dde4ef] rounded-xl px-5 py-4 shadow-sm">
      <div className={`w-8 h-8 mb-3 ${iconColor}`}>
        <Icon className="w-full h-full" />
      </div>
      <div className={`font-serif text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-[13px] font-semibold text-[#1e2d40] mt-0.5">{label}</div>
      {sub && <div className="text-[11px] text-[#7a90aa] mt-0.5">{sub}</div>}
    </div>
  );
}

 
function ChartCard({ title, sub, children }) {
  return (
    <div className="bg-white border border-[#dde4ef] rounded-xl shadow-sm p-5">
      <div className="font-serif text-[15px] font-bold text-[#1b3a6b] mb-0.5">{title}</div>
      {sub && <div className="text-[11.5px] text-[#7a90aa] mb-4">{sub}</div>}
      {children}
    </div>
  );
}

 
function FiliereTable({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#dde4ef]">
            <th className="text-left py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">#</th>
            <th className="text-left py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Filière</th>
            <th className="text-right py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Demandes</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b border-[#f0f3f8] hover:bg-[#f8fafd] transition-colors">
              <td className="py-2.5 px-3">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#f0f3f8] text-[11px] font-semibold text-[#7a90aa]">
                  {i + 1}
                </span>
              </td>
              <td className="py-2.5 px-3 font-medium text-[#1e2d40]">{row.etudiant__filiere}</td>
              <td className="py-2.5 px-3 text-right font-bold text-[#1b3a6b] tabular-nums">{row.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

 
function EnseignantsTable({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#dde4ef]">
            <th className="text-left  py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Enseignant</th>
            <th className="text-right py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Capacité max</th>
            <th className="text-right py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Stages actifs</th>
            <th className="text-right py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Places libres</th>
            <th className="text-left  py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa] w-48">Occupation</th>
            <th className="text-left  py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#7a90aa]">Statut</th>
          </tr>
        </thead>
        <tbody>
          {data.map((e, i) => {
            const libres     = Math.max(e.max_etudiants - e.stages_actifs, 0);
            const ratio      = e.max_etudiants > 0 ? e.stages_actifs / e.max_etudiants : 0;
            const barPct     = Math.round(ratio * 100);
            const isFull     = libres === 0;
            const isNear     = !isFull && ratio >= 0.8;
            const barColor   = isFull ? "#ef4444" : isNear ? "#f59e0b" : "#22c55e";
            const badgeCls   = isFull ? "bg-red-50 text-red-700"
                             : isNear ? "bg-amber-50 text-amber-700"
                             : "bg-green-50 text-green-700";
            const StatusIcon = isFull ? XCircleIcon : isNear ? ClockIcon : CheckBadgeIcon;
            const badgeText  = isFull ? "Complet" : isNear ? "Quasi-plein" : "Disponible";

            return (
              <tr key={i} className="border-b border-[#f0f3f8] hover:bg-[#f8fafd] transition-colors">
                <td className="py-2.5 px-3 font-semibold text-[#1e2d40]">
                  {e.prenom[0]}. {e.nom}
                </td>
                <td className="py-2.5 px-3 text-right tabular-nums text-[#1e2d40]">{e.max_etudiants}</td>
                <td className="py-2.5 px-3 text-right tabular-nums font-bold text-[#1b3a6b]">{e.stages_actifs}</td>
                <td className="py-2.5 px-3 text-right tabular-nums text-[#1e2d40]">{libres}</td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-[#f0f3f8] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${barPct}%`, background: barColor }}
                      />
                    </div>
                    <span className="text-[11px] font-bold tabular-nums min-w-[32px] text-right" style={{ color: barColor }}>
                      {e.stages_actifs}/{e.max_etudiants}
                    </span>
                  </div>
                </td>
                <td className="py-2.5 px-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeCls}`}>
                    <StatusIcon className="w-3 h-3" />
                    {badgeText}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

 
function CountTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#dde4ef] rounded-lg shadow-md px-3 py-2 text-sm">
      {label && <div className="font-semibold text-[#1b3a6b] mb-1">{label}</div>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
          <span className="text-[#7a90aa]">{p.name}:</span>
          <span className="font-bold text-[#1e2d40]">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

 
export default function AdminDashboard({ token }) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  useEffect(() => {
    dashboardService.admin(token)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center py-32">
      <ArrowPathIcon className="w-10 h-10 text-[#1b3a6b] animate-spin" />
    </div>
  );

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center text-red-700">{error}</div>
  );

  const statutData = data.par_statut.map((d) => ({
    name:  STATUS_LABELS[d.status] ?? d.status,
    value: d.count,
    color: STATUS_COLORS[d.status] ?? "#7a90aa",
  }));

  const niveauData = data.par_niveau.map((d, i) => ({
    name:  d.etudiant__niveau,
    value: d.count,
    fill:  NIVEAU_COLORS[i % NIVEAU_COLORS.length],
  }));

  const moisData = data.par_mois.map((d) => ({
    name:  d.mois,
    count: d.count,
  }));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="font-serif text-2xl font-bold text-[#1b3a6b]">Tableau de bord</div>

       
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard
          icon={ClipboardDocumentListIcon}
          iconColor="text-[#1b3a6b]"
          label="Demandes totales"
          value={data.kpis.total_demandes}
          color="text-[#1b3a6b]"
        />
        <KpiCard
          icon={AcademicCapIcon}
          iconColor="text-blue-500"
          label="Étudiants actifs"
          value={data.kpis.total_etudiants}
          color="text-blue-600"
        />
        <KpiCard
          icon={UserGroupIcon}
          iconColor="text-[#2e7d5e]"
          label="Enseignants actifs"
          value={data.kpis.total_enseignants}
          color="text-[#2e7d5e]"
        />
        <KpiCard
          icon={CheckCircleIcon}
          iconColor="text-green-500"
          label="Taux d'acceptation"
          value={`${data.kpis.taux_acceptation}%`}
          color="text-green-600"
          sub="des demandes acceptées"
        />
      </div>

       
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ChartCard title="Demandes par statut" sub="Répartition des dossiers">
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie
                data={statutData}
                dataKey="value"
                nameKey="name"
                cx="50%" cy="50%"
                outerRadius={85}
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={false}
              >
                {statutData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip content={<CountTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Évolution mensuelle" sub="Demandes déposées par mois">
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={moisData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f3f8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip content={<CountTooltip />} />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#1b3a6b"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#1b3a6b" }}
                name="Demandes"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

       
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ChartCard title="Demandes par niveau" sub="Répartition L1 → Doctorat">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={niveauData} barSize={34}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f3f8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip content={<CountTooltip />} />
              <Bar dataKey="value" name="Demandes" radius={[4, 4, 0, 0]}>
                {niveauData.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top filières" sub="6 filières les plus représentées">
          <FiliereTable data={data.par_filiere} />
        </ChartCard>
      </div>

       
      <ChartCard title="Charge des enseignants" sub="Stages actifs vs places libres (top 10)">
        <EnseignantsTable data={data.enseignants_charge} />
      </ChartCard>
    </div>
  );
}