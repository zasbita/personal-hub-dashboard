'use client'

import { useEffect, useState } from 'react'
import { getUpcomingMatches, getUserPreferences, updatePreference, deletePreference } from '@/lib/api'
import { Zap, Bell, BellOff, Trash2 } from 'lucide-react'

interface Preference {
  id: string
  sport_type: string
  entity_name: string
  notification_enabled: boolean
}

export default function SportsPage() {
  const [matches, setMatches] = useState<any[]>([])
  const [prefs, setPrefs] = useState<Preference[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)

  const fetchData = async () => {
    const [m, p] = await Promise.all([getUpcomingMatches(), getUserPreferences()])
    setMatches(m || [])
    setPrefs(p || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const toggleNotification = async (pref: Preference) => {
    setBusyId(pref.id)
    try {
      await updatePreference(pref.id, !pref.notification_enabled)
      await fetchData()
    } catch (error) {
      console.error('Failed to toggle preference:', error)
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Berhenti memantau tim/olahraga ini?')) return
    setBusyId(id)
    try {
      await deletePreference(id)
      await fetchData()
    } catch (error) {
      console.error('Failed to delete preference:', error)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="space-y-3 animate-fadeIn">
        <h1 className="text-5xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.1]">Sports</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Jadwal pertandingan mendatang dan preferensi notifikasi.
        </p>
      </div>

      {/* Upcoming Matches */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-on-surface tracking-[-0.02em]">Pertandingan Mendatang</h2>
        <div className="bg-surface-container border border-outline-variant/20 rounded-lg backdrop-blur-md">
          {loading ? (
            <div className="p-6 text-center text-on-surface-variant">Loading...</div>
          ) : matches.length === 0 ? (
            <div className="p-6 text-center text-on-surface-variant">Tidak ada pertandingan mendatang</div>
          ) : (
            <div className="divide-y divide-outline-variant/10">
              {matches.map((match) => (
                <div key={match.id} className="p-4 flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <p className="text-on-surface font-medium">{match.entity_name || match.sport_type}</p>
                    <p className="text-sm text-on-surface-variant">
                      {match.match_time ? new Date(match.match_time).toLocaleString('id-ID') : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Notification Preferences */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-on-surface tracking-[-0.02em]">Preferensi Notifikasi</h2>
        <div className="bg-surface-container border border-outline-variant/20 rounded-lg backdrop-blur-md">
          {loading ? (
            <div className="p-6 text-center text-on-surface-variant">Loading...</div>
          ) : prefs.length === 0 ? (
            <div className="p-6 text-center text-on-surface-variant">Belum ada preferensi</div>
          ) : (
            <div className="divide-y divide-outline-variant/10">
              {prefs.map((pref) => {
                const isBusy = busyId === pref.id
                return (
                  <div key={pref.id} className="p-4 flex items-center justify-between group">
                    <div>
                      <p className="text-on-surface font-medium capitalize">{pref.sport_type}</p>
                      <p className="text-sm text-on-surface-variant">{pref.entity_name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleNotification(pref)}
                        disabled={isBusy}
                        aria-label={pref.notification_enabled ? 'Matikan notifikasi' : 'Aktifkan notifikasi'}
                        className="p-1.5 rounded hover:bg-surface-container-highest disabled:opacity-50 transition-colors duration-200"
                      >
                        {pref.notification_enabled ? (
                          <Bell className="w-5 h-5 text-primary" />
                        ) : (
                          <BellOff className="w-5 h-5 text-on-surface-variant" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(pref.id)}
                        disabled={isBusy}
                        aria-label="Hapus"
                        className="p-1.5 rounded text-on-surface-variant hover:text-tertiary hover:bg-tertiary/10 disabled:opacity-50 transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
