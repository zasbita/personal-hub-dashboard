import { listExpenses } from '@/lib/sheets'
import { requireUser } from '@/lib/auth-server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const url = new URL(request.url)
    const limit = Math.min(parseInt(url.searchParams.get('limit') || '50'), 100)
    const expenses = await listExpenses()
    // Sort descending by date
    const sorted = expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    return NextResponse.json(sorted.slice(0, limit))
  } catch (error) {
    console.error('Sheets API Error:', error)
    return NextResponse.json({ error: 'Failed to fetch expenses' }, { status: 500 })
  }
}
