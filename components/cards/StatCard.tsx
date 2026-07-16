interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  color?: string
  subtitle?: string
}

export default function StatCard({ title, value, icon, color, subtitle }: StatCardProps) {
  return (
    <div className="bg-surface-container border border-outline-variant rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-on-surface-variant">{title}</p>
          <p className="text-2xl font-semibold text-primary mt-2">{value}</p>
          {subtitle && <p className="text-xs text-on-surface-variant mt-1">{subtitle}</p>}
        </div>
        <div className="text-primary opacity-40">{icon}</div>
      </div>
    </div>
  )
}
