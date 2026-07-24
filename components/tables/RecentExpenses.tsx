'use client'

import { useEffect, useState } from 'react'
import { getRecentExpenses } from '@/lib/api'
import { TableSkeleton } from '@/components/skeletons'

export interface Expense {
  id: string
  description: string
  amount: number
  category: string | null
  created_at: string
}

export default function RecentExpenses({ 
  limit = 10,
  showSkeleton = true 
}: { 
  limit?: number
  showSkeleton?: boolean
}) {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const data = await getRecentExpenses(limit)
        setExpenses(data || [])
      } catch (error) {
        console.error('Error fetching expenses:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchExpenses()
  }, [limit])

  if (loading) {
    return showSkeleton ? <TableSkeleton rows={5} columns={4} /> : <div className="p-6 text-center text-on-surface-variant">Loading...</div>
  }

  if (expenses.length === 0) {
    return (
      <div className="p-10 text-center animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-lg text-on-surface mb-1">No expenses yet</p>
        <p className="text-on-surface-variant">Start tracking your expenses to see them here</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-outline-variant/10">
            <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Date</th>
            <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Description</th>
            <th className="text-left px-6 py-3 text-sm font-semibold text-on-surface">Category</th>
            <th className="text-right px-6 py-3 text-sm font-semibold text-on-surface">Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense, index) => (
            <tr 
              key={expense.id} 
              className="border-b border-outline-variant/10 hover:bg-surface-container-high 
                transition-all duration-300 ease-out
                animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <td className="px-6 py-4 text-sm text-on-surface-variant group-hover:text-on-surface 
                transition-colors duration-200 whitespace-nowrap">
                {new Date(expense.created_at).toLocaleDateString('id-ID')}
              </td>
              <td className="px-6 py-4 text-sm text-on-surface font-medium">{expense.description}</td>
              <td className="px-6 py-4 text-sm text-on-surface-variant group-hover:text-on-surface 
                transition-colors duration-200">{expense.category || '-'}</td>
              <td className="px-6 py-4 text-sm text-right text-surface-tint font-semibold 
                group-hover:text-primary transition-colors duration-200">
                Rp {Number(expense.amount).toLocaleString('id-ID')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
