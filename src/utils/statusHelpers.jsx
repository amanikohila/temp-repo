import {
  InboxArrowDownIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  PaperAirplaneIcon
} from "@heroicons/react/24/outline";


export const STATUS_STEPS = [
  {
    key: "soumis",
    label: "Soumis",
    icon: <PaperAirplaneIcon className="w-4 h-4 text-blue-500" />,
  },
  {
    key: "en_cours",
    label: "En cours d'examen",
    icon: <MagnifyingGlassIcon className="w-4 h-4 text-amber-500" />,
  },
  {
    key: "valide",
    label: "Validé",
    icon: <CheckCircleIcon className="w-4 h-4 text-green-500" />,
  },
];
export const getStatusMeta = (s) =>
  ({
    soumis: {
      label: "Soumis",
      bg: "bg-blue-50",
      text: "text-blue-700",
      border: "border-blue-200",
      icon: <InboxArrowDownIcon className="w-4 h-4" />,
    },
    en_cours: {
      label: "En cours d'examen",
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
      icon: <MagnifyingGlassIcon className="w-4 h-4" />,
    },
    accepte: {
      label: "Validé",
      bg: "bg-green-50",
      text: "text-green-700",
      border: "border-green-200",
      icon: <CheckCircleIcon className="w-4 h-4" />,
    },
    refuse: {
      label: "Refusé",
      bg: "bg-red-50",
      text: "text-red-700",
      border: "border-red-200",
      icon: <XCircleIcon className="w-4 h-4" />,
    },
  }[s] || {});

export const getStepState = (stepKey, currentStatus) => {
  const order = ["soumis", "en_cours", "valide"];
  const cur = order.indexOf(currentStatus);
  const idx = order.indexOf(stepKey);
  if (idx < cur) return "done";
  if (idx === cur) return "active";
  return "pending";
};