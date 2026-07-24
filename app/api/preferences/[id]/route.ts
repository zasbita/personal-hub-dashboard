import { getSupabase } from '@/lib/supabase'
import { requireUser } from '@/lib/auth-server'
import { NextRequest, NextResponse } from 'next/server'

const OWNER_ID = 811031481

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    if (typeof body.notification_enabled !== 'boolean') {
      return NextResponse.json({ error: 'Invalid notification_enabled' }, { status: 400 })
    }

    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('user_preferences')
      .update({ notification_enabled: body.notification_enabled })
      .eq('id', params.id)
      .eq('user_id', OWNER_ID)
      .select('*')
      .single()

    if (error) {
      console.error('DB Error:', error.code)
      return NextResponse.json({ error: 'Failed to update preference' }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const supabase = getSupabase()
    const { error } = await supabase
      .from('user_preferences')
      .delete()
      .eq('id', params.id)
      .eq('user_id', OWNER_ID)

    if (error) {
      console.error('DB Error:', error.code)
      return NextResponse.json({ error: 'Failed to delete preference' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
