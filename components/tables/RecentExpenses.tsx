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

  if (loading) return <div className="p-6 text-center">Loading...</div>

  if (expenses.length === 0) {
    return <div className="p-6 text-center text-slate-600">No expenses found</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Date</th>
            <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Description</th>
            <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Category</th>
            <th className="text-right px-6 py-3 text-sm font-semibold text-slate-700">Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="border-b border-slate-100 hover:bg-slate-50">
              <td className="px-6 py-4 text-sm text-slate-600">
                {new Date(expense.created_at).toLocaleDateString('id-ID')}
              </td>
              <td className="px-6 py-4 text-sm text-slate-900 font-medium">{expense.description}</td>
              <td className="px-6 py-4 text-sm text-slate-600">{expense.category || '-'}</td>
              <td className="px-6 py-4 text-sm text-right text-slate-900 font-semibold">
                Rp {Number(expense.amount).toLocaleString('id-ID')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
