'use client'

import { useEffect, useState } from 'react'
import { StatCard, staggerDelay } from '@/components/cards/StatCard'
import { getVehicleStatus, updateVehicle } from '@/lib/api'
import { Car, Gauge, Wrench, Pencil, Check, X } from 'lucide-react'

interface Vehicle {
  remaining_km: number
  last_km?: number
  next_service_km?: number
  status: string
}

export default function VehiclePage() {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ last_km: '', next_service_km: '' })
  const [busy, setBusy] = useState(false)

  const fetchData = async () => {
    const data = await getVehicleStatus()
    setVehicle(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const startEdit = () => {
    setDraft({ last_km: String(vehicle?.last_km ?? ''), next_service_km: String(vehicle?.next_service_km ?? '') })
    setEditing(true)
  }

  const save = async () => {
    setBusy(true)
    try {
      await updateVehicle({ last_km: Number(draft.last_km), next_service_km: Number(draft.next_service_km) })
      setEditing(false)
      await fetchData()
    } catch (error) {
      console.error('Failed to update vehicle:', error)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="flex items-start justify-between animate-fadeIn">
        <div className="space-y-3">
          <h1 className="text-5xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.1]">Vehicle</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Status servis kendaraan.
          </p>
        </div>
        {!loading && !editing && (
          <button
            onClick={startEdit}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-primary-container text-on-primary-container
              rounded hover:bg-primary hover:text-on-primary transition-all duration-200 active:scale-95"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        )}
      </div>

      {loading ? (
        <div className="p-6 text-center text-on-surface-variant">Loading...</div>
      ) : editing ? (
        <div className="bg-surface-container border border-outline-variant/20 rounded-lg backdrop-blur-md p-6 space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-2">KM Terakhir</label>
            <input
              type="number"
              value={draft.last_km}
              onChange={(e) => setDraft({ ...draft, last_km: e.target.value })}
              className="w-full rounded border border-outline-variant/30 bg-surface px-3 py-2 text-on-surface focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-2">Servis Berikutnya (KM)</label>
            <input
              type="number"
              value={draft.next_service_km}
              onChange={(e) => setDraft({ ...draft, next_service_km: e.target.value })}
              className="w-full rounded border border-outline-variant/30 bg-surface px-3 py-2 text-on-surface focus:border-primary focus:outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={save}
              disabled={busy}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-primary text-on-primary rounded hover:bg-primary/90 disabled:opacity-50 transition-all duration-200"
            >
              <Check className="w-4 h-4" />
              Simpan
            </button>
            <button
              onClick={() => setEditing(false)}
              disabled={busy}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-highest rounded disabled:opacity-50 transition-all duration-200"
            >
              <X className="w-4 h-4" />
              Batal
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <StatCard
            title="Sisa KM Sebelum Servis"
            value={`${vehicle?.remaining_km ?? 0} KM`}
            icon={<Gauge className="w-6 h-6 md:w-8 md:h-8" />}
            subtitle={vehicle?.status}
          />
          <StatCard
            title="KM Terakhir"
            value={vehicle?.last_km ? `${vehicle.last_km.toLocaleString('id-ID')} KM` : '-'}
            icon={<Car className="w-6 h-6 md:w-8 md:h-8" />}
          />
          <StatCard
            title="Servis Berikutnya"
            value={vehicle?.next_service_km ? `${vehicle.next_service_km.toLocaleString('id-ID')} KM` : '-'}
            icon={<Wrench className="w-6 h-6 md:w-8 md:h-8" />}
          />
        </div>
      )}
    </div>
  )
}
