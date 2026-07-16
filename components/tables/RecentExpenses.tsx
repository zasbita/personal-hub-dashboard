'use client'

import { useEffect, useState } from 'react'
import { getRecentExpenses } from '@/lib/api'

export default function RecentExpenses() {
  const [expenses, setExpenses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const data = await getRecentExpenses()
        setExpenses(data || [])
      } catch (error) {
        console.error('Error fetching expenses:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchExpenses()
  }, [])

  if (loading) return <div className="p-6 text-center text-on-surface-variant">Loading...</div>

  if (expenses.length === 0) {
    return <div className="p-6 text-center text-on-surface-variant">No expenses found</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-outline-variant">
            <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Date</th>
            <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Description</th>
            <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Category</th>
            <th className="text-right px-6 py-3 text-sm font-semibold text-on-surface">Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="border-b border-outline-variant hover:bg-surface-container-high transition-colors">
              <td className="px-6 py-4 text-sm text-on-surface-variant">
                {new Date(expense.created_at).toLocaleDateString('id-ID')}
              </td>
              <td className="px-6 py-4 text-sm text-on-surface font-medium">{expense.description}</td>
              <td className="px-6 py-4 text-sm text-on-surface-variant">{expense.category || '-'}</td>
              <td className="px-6 py-4 text-sm text-right text-primary font-semibold">
                Rp {Number(expense.amount).toLocaleString('id-ID')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
