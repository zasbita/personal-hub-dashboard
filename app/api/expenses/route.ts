import { getSupabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

const OWNER_ID = 811031481

export async function GET(request: NextRequest) {
  try {
    // Validate request origin
    const origin = request.headers.get('origin')
    if (origin && !origin.includes('localhost') && !origin.includes(process.env.NEXT_PUBLIC_APP_URL || '')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('expenses')
      .select('id,description,amount,category,created_at')
      .eq('user_id', OWNER_ID)
      .order('created_at', { ascending: false })
      .limit(10)

    if (error) {
      console.error('DB Error:', error.code)
      return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }

    // Redact sensitive info in response
    const safe = data?.map((exp: any) => ({
      ...exp,
      user_id: undefined, // Never expose user_id
    })) || []

    return NextResponse.json(safe, {
      headers: {
        'Cache-Control': 'private, max-age=60',
      },
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
