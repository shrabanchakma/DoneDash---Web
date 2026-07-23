import { ChevronRight } from "lucide-react";

function SettingsRow({ icon: Icon, label, sublabel, onClick, danger = false }) {
  if (danger) {
    return (
      <button
        onClick={onClick}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-status-alert/20 text-status-alert text-sm font-medium hover:bg-status-alert/5 transition-colors cursor-pointer"
      >
        <Icon className="w-4 h-4" />
        {label}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-donedash-50 transition-colors text-left cursor-pointer"
    >
      <Icon className="w-4 h-4 text-gray-500 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-gray-800">{label}</p>
        {sublabel && <p className="text-xs text-gray-400">{sublabel}</p>}
      </div>
      <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
    </button>
  );
}

export default SettingsRow;
