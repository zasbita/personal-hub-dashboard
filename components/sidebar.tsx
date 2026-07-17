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
    <aside className="w-64 bg-surface-container-low border-r border-outline-variant/10 backdrop-blur-sm 
      flex flex-col transition-all duration-300">
      <div className="p-6 border-b border-outline-variant/10">
        <h2 className="text-xl font-semibold text-primary tracking-tight">PH</h2>
      </div>
      <nav className="space-y-2 px-4 py-4 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium 
                transition-all duration-200 group cursor-pointer
                ${isActive
                  ? 'bg-primary-container text-on-primary-container shadow-md shadow-primary/20'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50'
                }`}
            >
              <Icon className={`w-5 h-5 transition-all duration-200 
                ${isActive ? 'text-on-primary-container' : 'text-on-surface-variant group-hover:text-primary'}`} />
              <span className={`transition-all duration-200 ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
