import { useState } from "react";
import { EMPTY_FORM } from "../../../data/mockData";
import { demandeService } from "../services/DemandeService";
import {
  CheckCircleIcon,
  InformationCircleIcon,
  BuildingOfficeIcon,
  ClipboardDocumentListIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
  ArrowRightIcon
} from "@heroicons/react/24/outline";

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 tracking-wide">
        {label}{required && <span className="text-red-600 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full bg-[#fbfcfe] border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-[13.5px] font-[inherit] text-[#1e2d40] outline-none transition-all focus:border-[#2e7d5e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,125,94,0.1)] placeholder:text-[#aab5c4]";

function CardSection({ icon, title, sub, children }) {
  return (
    <div className="bg-white border border-[#dde4ef] rounded-xl shadow-sm mb-5">
      <div className="px-6 py-4 border-b border-[#edf0f7] flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#e8f4ec] flex items-center justify-center text-lg shrink-0">
          {icon}
        </div>
        <div>
          <div className="font-serif text-[15px] font-bold text-[#1b3a6b]">{title}</div>
          <div className="text-[11.5px] text-[#7a90aa] mt-0.5">{sub}</div>
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

export default function NouvelleTab({ student, onSubmitSuccess, onCancel }) {
  const [form,    setForm]    = useState(EMPTY_FORM);
  const [comp,    setComp]    = useState("");
  const [ok,      setOk]      = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const sf = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const canSubmit = form.entreprise && form.poste && form.dateDebut && form.dateFin && !loading;

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const payload = {
        entreprise:  form.entreprise,
        secteur:     form.secteur,
        adresse:     form.adresse,
        encadreur:   form.encadreur,
        email_enc:   form.emailEnc,
        poste:       form.poste,
        type_stage:  form.type,
        date_debut:  form.dateDebut,
        date_fin:    form.dateFin,
        description: form.motivation,
        competences: form.competences,
      };
      const saved = await demandeService.create(student.token, payload);
      setOk(true);
      setTimeout(() => {
        setOk(false);
        setForm(EMPTY_FORM);
        onSubmitSuccess(saved);   // real object from DB
      }, 3000);
    } catch (err) {
      setError("Une erreur est survenue. Veuillez réessayer.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addComp = () => {
    if (comp.trim()) {
      setForm((p) => ({ ...p, competences: [...p.competences, comp.trim()] }));
      setComp("");
    }
  };

  if (ok) {
    return (
      <div className="bg-white border border-[#dde4ef] rounded-xl">
        <div className="text-center py-16 px-8">
          <div className="w-20 h-20 rounded-full bg-green-50 border-[3px] border-[#2e7d5e] flex items-center justify-center text-4xl mx-auto mb-5">  <CheckCircleIcon className="w-10 h-10 text-[#2e7d5e]" /></div>
          <div className="font-serif text-xl text-[#1b3a6b] mb-2">Demande soumise avec succès !</div>
          
        </div>
      </div>
    );
  }

  return (
    <>
      

      <CardSection icon={<BuildingOfficeIcon className="w-5 h-5 text-[#2e7d5e]" />} title="Informations sur l'entreprise d'accueil" sub="Coordonnées de l'organisme d'accueil">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <Field label="Nom de l'entreprise" required>
            <input className={inputCls}  value={form.entreprise} onChange={sf("entreprise")} />
          </Field>
          <Field label="Secteur d'activité">
            <select className={inputCls} value={form.secteur} onChange={sf("secteur")}>
              <option value="">— Sélectionner —</option>
              {["Informatique / IT","Télécommunications","Finance / Banque","Industrie","Conseil","Startup","Administration publique","Autre"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Adresse de l'entreprise">
          <input className={`${inputCls} mb-4`} placeholder="Adresse complète" value={form.adresse} onChange={sf("adresse")} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Nom de l'encadreur">
            <input className={inputCls} placeholder="M. / Mme ..." value={form.encadreur} onChange={sf("encadreur")} />
          </Field>
          <Field label="Email de l'encadreur">
            <input className={inputCls} type="email" placeholder="encadreur@entreprise.tn" value={form.emailEnc} onChange={sf("emailEnc")} />
          </Field>
        </div>
      </CardSection>

      <CardSection icon={<ClipboardDocumentListIcon className="w-5 h-5 text-[#2e7d5e]" />} title="Détails du stage" sub="Poste, type de stage et période">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <Field label="Intitulé du poste" required>
            <input className={inputCls} placeholder="ex : Développeur Web" value={form.poste} onChange={sf("poste")} />
          </Field>
          <Field label="Type de stage">
            <select className={inputCls} value={form.type} onChange={sf("type")}>
              <option value="pfe">Projet de Fin d'Études (PFE)</option>
              <option value="perfectionnement">Stage de perfectionnement</option>
              <option value="initiation">Stage d'initiation</option>
            </select>
          </Field>
          <Field label="Date de début" required>
            <input className={inputCls} type="date" value={form.dateDebut} onChange={sf("dateDebut")} />
          </Field>
          <Field label="Date de fin" required>
            <input className={inputCls} type="date" value={form.dateFin} onChange={sf("dateFin")} />
          </Field>
        </div>
        <Field label="Description du stage">
          <textarea className={`${inputCls} resize-y min-h-[88px] mb-4`} value={form.motivation} onChange={sf("motivation")} />
        </Field>
        <Field label="Compétences techniques">
          <div className="flex gap-2.5">
            <input
              className={`${inputCls} flex-1`}
              placeholder="ex : React, Python — Entrée pour ajouter"
              value={comp}
              onChange={(e) => setComp(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addComp()}
            />
            <button onClick={addComp} className="bg-white text-[#4a5568] border border-[#d1d9e6] rounded-lg px-5 py-2.5 text-sm font-medium cursor-pointer hover:border-[#aab5c4] transition-colors">
              Ajouter
            </button>
          </div>
          {form.competences.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2.5">
              {form.competences.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-2xl px-2.5 py-0.5 text-[11.5px] font-medium">
                  {c}
                  <button onClick={() => setForm((p) => ({ ...p, competences: p.competences.filter((_, j) => j !== i) }))} className="bg-transparent border-none text-blue-300 cursor-pointer text-sm leading-none"><XMarkIcon className="w-3.5 h-3.5" /></button>
                </span>
              ))}
            </div>
          )}
        </Field>
      </CardSection>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-800 mb-4">
          <ExclamationTriangleIcon className="w-5 h-5 inline mr-1" /> {error}
        </div>
      )}

      <div className="flex justify-end items-center gap-2.5 mt-2">
        <button onClick={onCancel} className="bg-white text-[#4a5568] border border-[#d1d9e6] rounded-lg px-5 py-2.5 text-sm font-medium cursor-pointer hover:border-[#aab5c4] transition-colors">
          Annuler
        </button>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="bg-gradient-to-br from-[#2e7d5e] to-[#39a374] text-white border-none rounded-lg px-6 py-2.5 text-[13.5px] font-bold cursor-pointer inline-flex items-center gap-1.5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2e7d5e]/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? (
            <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Envoi…</>
          ) : <>
          Soumettre la demande
          <ArrowRightIcon className="w-4 h-4" />
        </>}
        </button>
      </div>
    </>
  );
}