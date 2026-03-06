export default function Badge({ compliant }) {
  if (compliant) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
        <span className="material-symbols-outlined text-sm">check_circle</span>
        <span className="hidden sm:inline">Katılım Endeksine Uygun</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-800 border border-red-200">
      <span className="material-symbols-outlined text-sm">cancel</span>
      <span className="hidden sm:inline">Uygun Değil</span>
    </span>
  )
}
