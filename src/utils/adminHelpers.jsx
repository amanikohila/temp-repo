import {
  PaperAirplaneIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

export const getDemandStatusMeta = (s) =>
  ({
    soumis: {
      label: "Soumis",
      bg: "bg-blue-50",
      text: "text-blue-700",
      border: "border-blue-200",
      icon: <PaperAirplaneIcon className="w-4 h-4 text-blue-500" />,
      dot: "bg-blue-400",
    },

    en_cours: {
      label: "En cours",
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
      icon: <MagnifyingGlassIcon className="w-4 h-4 text-amber-500" />,
      dot: "bg-amber-400",
    },

    valide: {
      label: "Validé",
      bg: "bg-green-50",
      text: "text-green-700",
      border: "border-green-200",
      icon: <CheckCircleIcon className="w-4 h-4 text-green-500" />,
      dot: "bg-green-500",
    },

    refuse: {
      label: "Refusé",
      bg: "bg-red-50",
      text: "text-red-700",
      border: "border-red-200",
      icon: <XCircleIcon className="w-4 h-4 text-red-500" />,
      dot: "bg-red-400",
    },
  }[s] || {
    label: s,
    bg: "bg-gray-50",
    text: "text-gray-600",
    border: "border-gray-200",
    icon: <span className="text-gray-400">•</span>,
    dot: "bg-gray-400",
  });
export const getStudentStatusMeta = (s) =>
  ({
    actif:   { label: "Actif",   bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
    inactif: { label: "Inactif", bg: "bg-gray-100", text: "text-gray-500",  border: "border-gray-200"  },
  }[s] || {});

export const generateId = (prefix) =>
  `${prefix}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;