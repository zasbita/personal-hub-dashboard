interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  color: string
  subtitle?: string
}

export default function StatCard({ title, value, icon, color, subtitle }: StatCardProps) {
  return (
    <div className={`${color} rounded-lg p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{value}</p>
          {subtitle && <p className="text-xs text-slate-600 mt-1">{subtitle}</p>}
        </div>
        <div className="text-slate-600 opacity-50">{icon}</div>
      </div>
    </div>
  )
}
