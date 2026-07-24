'use client'

import { useEffect, useState } from 'react'
import { getUpcomingMatches, getUserPreferences, updatePreference, deletePreference, createMatch } from '@/lib/api'
import { Zap, Bell, BellOff, Trash2, Plus, X, Calendar, Trophy, Users } from 'lucide-react'

interface Preference {
  id: string
  sport_type: string
  entity_name: string
  notification_enabled: boolean
}

interface Match {
  id: string
  sport_type: string
  entity_name: string
  match_time: string
  tournament?: string
  home_team?: string
  away_team?: string
}

export default function SportsPage() {
  const [matches, setMatches] = useState<Match[]>([])
  const [prefs, setPrefs] = useState<Preference[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    sport_type: 'volleyball',
    entity_name: '',
    match_time: '',
    tournament: '',
    home_team: '',
    away_team: '',
  })
  const [submitting, setSubmitting] = useState(false)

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

  const handleCreateMatch = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await createMatch(formData)
      setShowCreateModal(false)
      setFormData({
        sport_type: 'volleyball',
        entity_name: '',
        match_time: '',
        tournament: '',
        home_team: '',
        away_team: '',
      })
      await fetchData()
    } catch (error) {
      console.error('Failed to create match:', error)
      alert('Gagal menambahkan jadwal')
    } finally {
      setSubmitting(false)
    }
  }

  const now = new Date().toISOString().slice(0, 16)

  if (loading) return <div className="p-6 text-center text-on-surface-variant">Loading...</div>

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="flex items-start justify-between gap-4 animate-fadeIn">
        <div className="space-y-3">
          <h1 className="text-5xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.1]">Sports</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Jadwal pertandingan mendatang dan preferensi notifikasi.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-primary-container text-on-primary-container
            rounded hover:bg-primary hover:text-on-primary transition-all duration-200
            hover:shadow-lg hover:shadow-primary/20 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Tambah Jadwal
        </button>
      </div>

      {/* Upcoming Matches */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-on-surface tracking-[-0.02em]">Pertandingan Mendatang</h2>
        <div className="bg-surface-container border border-outline-variant/20 rounded-lg backdrop-blur-md">
          {matches.length === 0 ? (
            <div className="p-6 text-center text-on-surface-variant">Tidak ada pertandingan mendatang</div>
          ) : (
            <div className="divide-y divide-outline-variant/10">
              {matches.map((match) => (
                <div key={match.id} className="p-4 flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <p className="text-on-surface font-medium capitalize">{match.entity_name || match.sport_type}</p>
                    <p className="text-sm text-on-surface-variant">
                      {match.match_time ? new Date(match.match_time).toLocaleString('id-ID') : ''}
                      {match.tournament && ` • ${match.tournament}`}
                      {match.home_team && match.away_team && ` • ${match.home_team} vs ${match.away_team}`}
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
          {prefs.length === 0 ? (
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

      {/* Create Match Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-surface-container border border-outline-variant/30 rounded-xl p-6 backdrop-blur-xl shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-on-surface">Tambah Jadwal Pertandingan</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 rounded hover:bg-surface-container-highest transition-colors"
              >
                <X className="w-5 h-5 text-on-surface-variant" />
              </button>
            </div>
            <form onSubmit={handleCreateMatch} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Jenis Olahraga</label>
                <select
                  value={formData.sport_type}
                  onChange={(e) => setFormData({ ...formData, sport_type: e.target.value })}
                  className="w-full rounded-lg border border-outline-variant/30 bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                >
                  <option value="volleyball">Volley</option>
                  <option value="football">Sepak Bola</option>
                  <option value="basketball">Basket</option>
                  <option value="badminton">Bulu Tangkis</option>
                  <option value="tennis">Tenis</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Nama Tim / Turnamen</label>
                <input
                  type="text"
                  value={formData.entity_name}
                  onChange={(e) => setFormData({ ...formData, entity_name: e.target.value })}
                  placeholder="Contoh: Timnas Putri Indonesia"
                  required
                  className="w-full rounded-lg border border-outline-variant/30 bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Waktu Pertandingan</label>
                <input
                  type="datetime-local"
                  value={formData.match_time}
                  onChange={(e) => setFormData({ ...formData, match_time: e.target.value })}
                  min={now}
                  required
                  className="w-full rounded-lg border border-outline-variant/30 bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Nama Turnamen (opsional)</label>
                <input
                  type="text"
                  value={formData.tournament}
                  onChange={(e) => setFormData({ ...formData, tournament: e.target.value })}
                  placeholder="Contoh: AVC Challenge Cup"
                  className="w-full rounded-lg border border-outline-variant/30 bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Tim Kandang (opsional)</label>
                  <input
                    type="text"
                    value={formData.home_team}
                    onChange={(e) => setFormData({ ...formData, home_team: e.target.value })}
                    placeholder="Home"
                    className="w-full rounded-lg border border-outline-variant/30 bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Tim Tandang (opsional)</label>
                  <input
                    type="text"
                    value={formData.away_team}
                    onChange={(e) => setFormData({ ...formData, away_team: e.target.value })}
                    placeholder="Away"
                    className="w-full rounded-lg border border-outline-variant/30 bg-surface px-4 py-3 text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-3 text-sm font-medium text-on-surface-variant hover:bg-surface-container-highest rounded transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-4 py-3 text-sm font-semibold bg-primary text-on-primary rounded hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scaleIn { animation: scaleIn 200ms ease-out; }
      `}</style>
    </div>
  )
}