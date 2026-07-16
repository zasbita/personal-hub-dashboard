import { getSupabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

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
