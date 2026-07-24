'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Zap, Car, Target, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { href: '/', icon: BarChart3, label: 'Overview' },
  { href: '/expenses', icon: Zap, label: 'Expenses' },
  { href: '/vehicle', icon: Car, label: 'Vehicle' },
  { href: '/sports', icon: Target, label: 'Sports' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

const iconVariants = {
  initial: { scale: 1, rotate: 0 },
  hover: { scale: 1.15, rotate: 3 },
  active: { scale: 1.1, rotate: 0 },
}

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-surface-container-low border-r border-outline-variant/10 backdrop-blur-sm
      flex flex-col transition-all duration-500 ease-out">
      <div className="p-6 border-b border-outline-variant/10">
        <h2 className="text-xl font-semibold text-primary tracking-tight">PH</h2>
      </div>
      <nav className="space-y-2 px-4 py-4 flex-1">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <AnimatePresence key={item.href} mode="wait">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
                    transition-all duration-300 ease-out group cursor-pointer
                    relative overflow-hidden
                    ${
                      isActive
                        ? 'bg-primary-container text-on-primary-container shadow-md shadow-primary/20'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50'
                    }
                  `}
                >
                  {/* Active indicator bar */}
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: '100%', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r"
                      />
                    )}
                  </AnimatePresence>

                  {/* Icon with spring animation */}
                  <motion.div
                    whileHover={!isActive ? { scale: 1.15, rotate: 3 } : { scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    className={`
                      w-5 h-5 transition-all duration-300
                      ${isActive ? 'text-on-primary-container' : 'text-on-surface-variant group-hover:text-primary'}
                    `}
                  >
                    <Icon />
                  </motion.div>

                  {/* Label with smooth transition */}
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                    className={`transition-all duration-300 ${isActive ? 'font-semibold' : ''}`}
                  >
                    {item.label}
                  </motion.span>
                </Link>
              </motion.div>
            </AnimatePresence>
          )
        })}
      </nav>
    </aside>
  )
}
