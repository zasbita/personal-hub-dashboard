import { listExpenses } from '@/lib/sheets'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const expenses = await listExpenses()
    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    const thisMonth = expenses.filter(e => new Date(e.date) >= monthStart)
    const total = thisMonth.reduce((sum, e) => sum + e.amount, 0)

    return NextResponse.json({ total, count: thisMonth.length }, {
      headers: { 'Cache-Control': 'private, max-age=60' },
    })
  } catch (error) {
    console.error('Sheets API Error:', error)
    return NextResponse.json({ total: 0, count: 0 }, { status: 200 })
  }
}
