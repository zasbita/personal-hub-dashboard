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
    <aside className="w-64 bg-slate-900 text-white">
      <div className="p-6">
        <h2 className="text-xl font-bold">SD</h2>
      </div>
      <nav className="space-y-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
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
