export default function KPI({ value, label, change, pos, icon, sub }) {
  return (
    <div className="bg-surface border border-line rounded-xl p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-muted text-xs font-medium uppercase tracking-wider leading-tight">{label}</span>
        <span className="text-xl flex-shrink-0 ml-2">{icon}</span>
      </div>
      <div className="text-xl sm:text-2xl font-bold text-fg mb-1 truncate">{value}</div>
      {change && (
        <div className={`text-xs font-medium ${pos ? 'text-ok' : 'text-danger'}`}>
          {pos ? '↑' : '↓'} {change} {sub ?? 'vs mes anterior'}
        </div>
      )}
      {!change && sub && <div className="text-xs text-subtle">{sub}</div>}
    </div>
  )
}
