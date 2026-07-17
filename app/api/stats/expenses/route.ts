import { getSupabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

const OWNER_ID = 811031481

export async function GET() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('expenses')
      .select('amount')
      .eq('user_id', OWNER_ID)
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString())

    if (error) {
      console.error('DB Error:', error.code)
      return NextResponse.json({ total: 0, count: 0 })
    }

    const total = data?.reduce((sum: number, exp: any) => sum + Number(exp.amount), 0) || 0
    return NextResponse.json({ total, count: data?.length || 0 }, {
      headers: { 'Cache-Control': 'private, max-age=300' },
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ total: 0, count: 0 }, { status: 200 })
  }
}
