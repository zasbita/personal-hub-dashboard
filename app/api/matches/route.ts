import { getSupabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'
import { requireUser } from '@/lib/auth-server'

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

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { sport_type, entity_name, match_time, tournament, home_team, away_team } = body

    if (!sport_type || !entity_name || !match_time) {
      return NextResponse.json(
        { error: 'sport_type, entity_name, match_time required' },
        { status: 400 }
      )
    }

    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('match_schedule')
      .insert({
        sport_type,
        entity_name,
        match_time: new Date(match_time).toISOString(),
        tournament: tournament || null,
        home_team: home_team || null,
        away_team: away_team || null,
        created_by: user.id,
      })
      .select()
      .single()

    if (error) {
      console.error('Insert Error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}