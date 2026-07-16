import { getSupabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

const OWNER_ID = 811031481

export async function GET() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('match_schedule')
      .select('*')
      .gte('match_time', new Date().toISOString())
      .order('match_time', { ascending: true })
      .limit(10)

    if (error) {
      console.error('DB Error:', error.code)
      return NextResponse.json([])
    }

    return NextResponse.json(data || [], {
      headers: { 'Cache-Control': 'private, max-age=300' },
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json([])
  }
}
