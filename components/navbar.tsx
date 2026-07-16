'use client'

export default function Navbar() {
  return (
    <nav className="bg-surface-container border-b border-outline-variant px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold text-on-surface">Serene Darwin</h1>
        <span className="text-sm text-on-surface-variant font-mono">Admin Dashboard</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">
          Refresh
        </button>
        <button className="px-4 py-2 text-sm font-medium bg-primary-container text-on-primary-container rounded hover:bg-primary transition-colors">
          Settings
        </button>
      </div>
    </nav>
  )
}
