'use client'

import { useEffect, useState } from 'react'
import { StatCard, staggerDelay } from '@/components/cards/StatCard'
import { getRecentExpenses, getExpenseStats, updateExpense, deleteExpense } from '@/lib/api'
import { TrendingUp, Receipt, Pencil, Trash2, Check, X } from 'lucide-react'

interface Expense {
  id: string
  description: string
  amount: number
  category: string | null
  date: string
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [stats, setStats] = useState<{ total: number; count: number } | null>(null)
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState({ description: '', amount: '', category: '' })
  const [busyId, setBusyId] = useState<string | null>(null)

  const fetchData = async () => {
    const [list, stat] = await Promise.all([getRecentExpenses(50), getExpenseStats()])
    setExpenses(list || [])
    setStats(stat)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const startEdit = (exp: Expense) => {
    setEditingId(exp.id)
    setDraft({ description: exp.description, amount: String(exp.amount), category: exp.category || '' })
  }

  const cancelEdit = () => setEditingId(null)

  const saveEdit = async (id: string) => {
    setBusyId(id)
    try {
      await updateExpense(id, {
        description: draft.description,
        amount: Number(draft.amount),
        category: draft.category,
      })
      setEditingId(null)
      await fetchData()
    } catch (error) {
      console.error('Failed to save expense:', error)
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus pengeluaran ini?')) return
    setBusyId(id)
    try {
      await deleteExpense(id)
      await fetchData()
    } catch (error) {
      console.error('Failed to delete expense:', error)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="space-y-3 animate-fadeIn">
        <h1 className="text-5xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.1]">Expenses</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Riwayat pengeluaran bulan ini.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        <StatCard
          title="Total Bulan Ini"
          value={stats ? `Rp ${stats.total.toLocaleString('id-ID')}` : 'Rp 0'}
          icon={<TrendingUp className="w-6 h-6 md:w-8 md:h-8" />}
        />
        <StatCard
          title="Jumlah Transaksi"
          value={stats ? stats.count.toString() : '0'}
          icon={<Receipt className="w-6 h-6 md:w-8 md:h-8" />}
        />
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-lg backdrop-blur-md">
        {loading ? (
          <div className="p-6 text-center text-on-surface-variant">Loading...</div>
        ) : expenses.length === 0 ? (
          <div className="p-6 text-center text-on-surface-variant">Belum ada data pengeluaran</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-outline-variant/10">
                  <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Tanggal</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Deskripsi</th>
                  <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Kategori</th>
                  <th className="text-right px-6 py-3 text-sm font-semibold text-on-surface">Jumlah</th>
                  <th className="text-right px-6 py-3 text-sm font-semibold text-on-surface">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => {
                  const isEditing = editingId === exp.id
                  const isBusy = busyId === exp.id
                  return (
                    <tr key={exp.id} className="border-b border-outline-variant/10 hover:bg-surface-container-high transition-all duration-200 group">
                      <td className="px-6 py-4 text-sm text-on-surface-variant group-hover:text-on-surface transition-colors duration-200 whitespace-nowrap">
                        {new Date(exp.date).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-6 py-4 text-sm text-on-surface font-medium">
                        {isEditing ? (
                          <input
                            value={draft.description}
                            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                            className="w-full rounded border border-outline-variant/30 bg-surface px-2 py-1 text-on-surface focus:border-primary focus:outline-none"
                          />
                        ) : (
                          exp.description
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-on-surface-variant group-hover:text-on-surface transition-colors duration-200">
                        {isEditing ? (
                          <input
                            value={draft.category}
                            onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                            className="w-full rounded border border-outline-variant/30 bg-surface px-2 py-1 text-on-surface focus:border-primary focus:outline-none"
                          />
                        ) : (
                          exp.category || '-'
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-right text-surface-tint font-semibold group-hover:text-primary transition-colors duration-200">
                        {isEditing ? (
                          <input
                            type="number"
                            value={draft.amount}
                            onChange={(e) => setDraft({ ...draft, amount: e.target.value })}
                            className="w-28 rounded border border-outline-variant/30 bg-surface px-2 py-1 text-right text-on-surface focus:border-primary focus:outline-none"
                          />
                        ) : (
                          `Rp ${Number(exp.amount).toLocaleString('id-ID')}`
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => saveEdit(exp.id)}
                                disabled={isBusy}
                                aria-label="Simpan"
                                className="p-1.5 rounded text-primary hover:bg-primary/10 disabled:opacity-50 transition-colors duration-200"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={cancelEdit}
                                disabled={isBusy}
                                aria-label="Batal"
                                className="p-1.5 rounded text-on-surface-variant hover:bg-surface-container-highest disabled:opacity-50 transition-colors duration-200"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startEdit(exp)}
                                aria-label="Edit"
                                className="p-1.5 rounded text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors duration-200"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(exp.id)}
                                disabled={isBusy}
                                aria-label="Hapus"
                                className="p-1.5 rounded text-on-surface-variant hover:text-tertiary hover:bg-tertiary/10 disabled:opacity-50 transition-colors duration-200"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
