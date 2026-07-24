import { getSupabase } from '@/lib/supabase'
import { requireUser } from '@/lib/auth-server'
import { NextRequest, NextResponse } from 'next/server'

const OWNER_ID = 811031481

export async function GET() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('vehicle_service')
      .select('*')
      .eq('user_id', OWNER_ID)
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('DB Error:', error.code)
      return NextResponse.json({ remaining_km: 0, status: 'Error loading data' })
    }

    if (!data) {
      return NextResponse.json({ remaining_km: 0, status: 'No data' })
    }

    const remaining = Math.max(0, data.next_service_km - data.last_km)
    const status = remaining <= 500 ? '⚠️ Service Due Soon' : '✅ Good Condition'

    return NextResponse.json(
      { remaining_km: remaining, last_km: data.last_km, next_service_km: data.next_service_km, status },
      { headers: { 'Cache-Control': 'private, max-age=3600' } }
    )
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ remaining_km: 0, status: 'Error loading data' })
  }
}

export async function PATCH(request: NextRequest) {
  const user = await requireUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const updates: Record<string, unknown> = {}
    if (body.last_km !== undefined) updates.last_km = Number(body.last_km)
    if (body.next_service_km !== undefined) updates.next_service_km = Number(body.next_service_km)

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 })
    }
    for (const [key, val] of Object.entries(updates)) {
      if (typeof val !== 'number' || Number.isNaN(val) || val < 0) {
        return NextResponse.json({ error: `Invalid ${key}` }, { status: 400 })
      }
    }

    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('vehicle_service')
      .update(updates)
      .eq('user_id', OWNER_ID)
      .select('last_km,next_service_km')
      .single()

    if (error) {
      console.error('DB Error:', error.code)
      return NextResponse.json({ error: 'Failed to update vehicle' }, { status: 500 })
    }

    const remaining = Math.max(0, data.next_service_km - data.last_km)
    const status = remaining <= 500 ? '⚠️ Service Due Soon' : '✅ Good Condition'
    return NextResponse.json({ remaining_km: remaining, last_km: data.last_km, next_service_km: data.next_service_km, status })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
