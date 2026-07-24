'use client'

import { useAuth } from '@/lib/auth-context'
import { LogOut, Mail, User } from 'lucide-react'

export default function SettingsPage() {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    window.location.href = '/login'
  }

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="space-y-3 animate-fadeIn">
        <h1 className="text-5xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.1]">Settings</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Informasi akun.
        </p>
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-lg backdrop-blur-md p-6 space-y-4 max-w-md">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-primary shrink-0" />
          <div>
            <p className="text-sm text-on-surface-variant">Email</p>
            <p className="text-on-surface font-medium">{user?.email || '-'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <User className="w-5 h-5 text-primary shrink-0" />
          <div>
            <p className="text-sm text-on-surface-variant">User ID</p>
            <p className="text-on-surface font-medium font-mono text-sm">{user?.id || '-'}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 mt-4 px-4 py-3 text-sm font-semibold
            bg-error-container text-on-error-container rounded-lg
            hover:bg-error hover:text-on-error transition-all duration-200 active:scale-95"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  )
}
