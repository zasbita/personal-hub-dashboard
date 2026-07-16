'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Zap, Car, Target, Settings } from 'lucide-react'

const navItems = [
  { href: '/', icon: BarChart3, label: 'Overview' },
  { href: '/expenses', icon: Zap, label: 'Expenses' },
  { href: '/vehicle', icon: Car, label: 'Vehicle' },
  { href: '/sports', icon: Target, label: 'Sports' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-surface-container-low border-r border-outline-variant">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-primary">SD</h2>
      </div>
      <nav className="space-y-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
