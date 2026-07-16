'use client'

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Serene Darwin</h1>
        <span className="text-sm text-slate-600">Admin Dashboard</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">
          Refresh
        </button>
        <button className="px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800">
          Settings
        </button>
      </div>
    </nav>
  )
}
