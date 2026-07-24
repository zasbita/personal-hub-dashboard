import { findExpenseById, updateExpenseRow, deleteExpenseRow } from '@/lib/sheets'
import { requireUser } from '@/lib/auth-server'
import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const expense = await findExpenseById(params.id)
    if (!expense) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const body = await request.json()
    const newValues = [
      body.date || expense.date,
      body.amount || expense.amount,
      body.description || expense.description,
      body.category || expense.category,
      expense.id // Preserve UUID
    ]

    await updateExpenseRow(expense.row, newValues.map(String))
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Sheets PATCH Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const expense = await findExpenseById(params.id)
    if (!expense) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    await deleteExpenseRow(expense.row)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Sheets DELETE Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
