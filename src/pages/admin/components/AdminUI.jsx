import { MagnifyingGlassIcon, PlusIcon, XMarkIcon, TrashIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export const inputCls =
  "w-full bg-[#f8fafc] border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-[13px] font-[inherit] text-[#1e2d40] outline-none transition-all focus:border-[#2e7d5e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,125,94,0.10)] placeholder:text-[#b0bdc8]";

export function Field({ label, required, children, className = "" }) {
  return (
    <div className={className}>
      <label className="block text-[11px] font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wider">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

export function Modal({ title, subtitle, onClose, children, width = "max-w-lg" }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className={`bg-white rounded-2xl shadow-2xl w-full ${width} max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#edf0f7]">
          <div>
            <div className="font-serif text-[16px] font-bold text-[#1b3a6b]">{title}</div>
            {subtitle && <div className="text-[11.5px] text-[#7a90aa] mt-0.5">{subtitle}</div>}
          </div>

          <button
            onClick={onClose}
            className="text-[#aab5c4] hover:text-[#1e2d40] transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>

        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({ message, onConfirm, onCancel, danger = true }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">

        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${
            danger ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-500"
          }`}
        >
          {danger ? (
            <TrashIcon className="w-6 h-6" />
          ) : (
            <ExclamationTriangleIcon className="w-6 h-6" />
          )}
        </div>

        <div className="font-serif text-[16px] font-bold text-[#1b3a6b] mb-2">
          Confirmation
        </div>

        <div className="text-[13px] text-[#7a90aa] mb-6">{message}</div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="px-5 py-2 rounded-lg border border-[#d1d9e6] text-[#4a5568] text-sm font-semibold hover:border-[#aab5c4] transition-colors"
          >
            Annuler
          </button>

          <button
            onClick={onConfirm}
            className={`px-5 py-2 rounded-lg text-white text-sm font-bold transition-all hover:-translate-y-0.5 ${
              danger ? "bg-red-500 hover:bg-red-600" : "bg-amber-500 hover:bg-amber-600"
            }`}
          >
            Confirmer
          </button>
        </div>
      </div>
    </div>
  );
}

export function SectionHeader({ icon, title, sub, count, action }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        <div>
          <div className="font-serif text-[17px] font-bold text-[#1b3a6b] flex items-center gap-2">
            {title}
            {count !== undefined && (
              <span className="text-[11px] font-bold bg-[#1b3a6b] text-white rounded-full px-2 py-0.5">
                {count}
              </span>
            )}
          </div>
          {sub && <div className="text-[12px] text-[#7a90aa]">{sub}</div>}
        </div>
      </div>
      {action}
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative mb-4">
      <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#aab5c4]" />

      <input
        className="w-full bg-[#f8fafc] border border-[#dde4ef] rounded-xl pl-9 pr-4 py-2.5 text-[13px] font-[inherit] text-[#1e2d40] outline-none transition-all focus:border-[#2e7d5e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(46,125,94,0.08)] placeholder:text-[#b0bdc8]"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function AddButton({ onClick, label }) {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-br from-[#2e7d5e] to-[#39a374] text-white border-none rounded-xl px-4 py-2.5 text-[12.5px] font-bold cursor-pointer flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2e7d5e]/30 transition-all"
    >
      <PlusIcon className="w-4 h-4" />
      {label}
    </button>
  );
}

export function IconBtn({ onClick, title, color = "text-[#7a90aa]", hoverColor = "hover:text-[#1b3a6b]", children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded-lg transition-colors ${color} ${hoverColor} hover:bg-[#f0f3f8]`}
    >
      {children}
    </button>
  );
}

export function FormActions({ onCancel, onSubmit, submitLabel = "Enregistrer", disabled = false }) {
  return (
    <div className="flex justify-end gap-3 mt-2 pt-4 border-t border-[#edf0f7]">
      <button
        onClick={onCancel}
        className="px-5 py-2.5 rounded-xl border border-[#d1d9e6] text-[#4a5568] text-sm font-semibold hover:border-[#aab5c4] transition-colors"
      >
        Annuler
      </button>

      <button
        onClick={onSubmit}
        disabled={disabled}
        className="px-6 py-2.5 rounded-xl bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] text-white text-sm font-bold hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1b3a6b]/25 transition-all disabled:opacity-40 disabled:pointer-events-none"
      >
        {submitLabel}
      </button>
    </div>
  );
}

export function EmptyState({ icon, title, sub }) {
  return (
    <div className="text-center py-14 px-6">
      <div className="text-5xl mb-3">{icon}</div>
      <div className="font-serif text-[16px] text-[#1b3a6b] mb-1.5">{title}</div>
      <div className="text-[13px] text-[#aab5c4]">{sub}</div>
    </div>
  );
}

export function StatCard({ icon, label, value, sub, accent = "from-[#1b3a6b] to-[#2a52a0]" }) {
  return (
    <div className="bg-white border border-[#dde4ef] rounded-xl p-5 flex items-start gap-4 shadow-sm">
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-xl shrink-0`}>
        {icon}
      </div>
      <div>
        <div className="font-serif text-2xl font-bold text-[#1b3a6b]">{value}</div>
        <div className="text-[12px] font-semibold text-[#4a5568]">{label}</div>
        {sub && <div className="text-[11px] text-[#aab5c4] mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}