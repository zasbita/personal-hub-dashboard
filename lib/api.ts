import { getSupabase } from './supabase'

const OWNER_ID = 811031481 // Your Telegram user ID

// Get expense statistics
export async function getExpenseStats() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('expenses')
      .select('amount')
      .eq('user_id', OWNER_ID)
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString())

    if (error) throw error

    const total = data?.reduce((sum: number, exp: any) => sum + Number(exp.amount), 0) || 0
    return { total, count: data?.length || 0 }
  } catch (error) {
    console.error('Error fetching expense stats:', error)
    return { total: 0, count: 0 }
  }
}

// Get recent expenses
export async function getRecentExpenses(limit = 10) {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', OWNER_ID)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching expenses:', error)
    return []
  }
}

// Get vehicle status
export async function getVehicleStatus() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('vehicle_service')
      .select('*')
      .eq('user_id', OWNER_ID)
      .single()

    if (error && error.code !== 'PGRST116') throw error

    if (!data) {
      return { remaining_km: 0, status: 'No data' }
    }

    const remaining = Math.max(0, data.next_service_km - data.last_km)
    const status = remaining <= 500 ? '⚠️ Service Due Soon' : '✅ Good Condition'

    return {
      remaining_km: remaining,
      last_km: data.last_km,
      next_service_km: data.next_service_km,
      status,
    }
  } catch (error) {
    console.error('Error fetching vehicle status:', error)
    return { remaining_km: 0, status: 'Error loading data' }
  }
}

// Get upcoming matches
export async function getUpcomingMatches() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('match_schedule')
      .select('*')
      .gte('match_time', new Date().toISOString())
      .order('match_time', { ascending: true })
      .limit(10)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching matches:', error)
    return []
  }
}

// Get user preferences
export async function getUserPreferences() {
  try {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', OWNER_ID)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching preferences:', error)
    return []
  }
}
