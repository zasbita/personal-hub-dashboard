'use client'

import { useAuth } from '@/lib/auth-context'
import { LogOut } from 'lucide-react'

export default function Navbar() {
  const { logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    window.location.href = '/login'
  }

  return (
    <nav className="bg-surface-container/50 border-b border-outline-variant/10 px-6 py-4 backdrop-blur-xl
      flex items-center justify-between sticky top-0 z-40 transition-all duration-300">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold text-on-surface tracking-tight">Personal Hub</h1>
        <span className="text-xs text-on-surface-variant font-mono opacity-60 group-hover:opacity-100 
          transition-opacity duration-200">Dashboard</span>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface 
          hover:bg-surface-container rounded transition-all duration-200
          hover:shadow-md hover:shadow-primary/5">
          Refresh
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-primary-container text-on-primary-container 
          rounded hover:bg-primary hover:text-on-primary transition-all duration-200
          hover:shadow-lg hover:shadow-primary/20 active:scale-95"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </nav>
  )
}
