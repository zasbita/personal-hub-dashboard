interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  color?: string
  subtitle?: string
}

export default function StatCard({ title, value, icon, color, subtitle }: StatCardProps) {
  return (
    <div className="group relative bg-surface-container border border-outline-variant/20 rounded-lg p-6 
      backdrop-blur-md transition-all duration-300 
      hover:bg-surface-container-high hover:border-outline-variant/40
      hover:shadow-xl hover:shadow-primary/10">
      
      {/* Ambient glow on hover */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/0 to-primary/0 
        group-hover:from-primary/5 group-hover:to-primary/10 
        transition-all duration-500 pointer-events-none" />
      
      <div className="relative flex items-center justify-between">
        <div className="space-y-1 flex-1">
          <p className="text-sm font-medium text-on-surface-variant group-hover:text-on-surface 
            transition-colors duration-200">{title}</p>
          <p className="text-3xl font-semibold text-primary tracking-tight 
            group-hover:text-surface-tint transition-colors duration-200">{value}</p>
          {subtitle && <p className="text-xs text-on-surface-variant group-hover:text-on-surface-variant mt-2">{subtitle}</p>}
        </div>
        <div className="text-primary opacity-20 group-hover:opacity-40 transition-opacity duration-300
          transform group-hover:scale-110 group-hover:-rotate-12">
          {icon}
        </div>
      </div>
    </div>
  )
}
