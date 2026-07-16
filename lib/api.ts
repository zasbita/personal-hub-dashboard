// Get expense statistics
export async function getExpenseStats() {
  try {
    const res = await fetch('/api/stats/expenses', { cache: 'no-store' })
    if (!res.ok) return { total: 0, count: 0 }
    return res.json()
  } catch (error) {
    console.error('Error fetching expense stats:', error)
    return { total: 0, count: 0 }
  }
}

// Get recent expenses
export async function getRecentExpenses(limit = 10) {
  try {
    const res = await fetch(`/api/expenses?limit=${limit}`, { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch (error) {
    console.error('Error fetching expenses:', error)
    return []
  }
}

// Get vehicle status
export async function getVehicleStatus() {
  try {
    const res = await fetch('/api/vehicle', { cache: 'no-store' })
    if (!res.ok) return { remaining_km: 0, status: 'Error loading data' }
    return res.json()
  } catch (error) {
    console.error('Error fetching vehicle status:', error)
    return { remaining_km: 0, status: 'Error loading data' }
  }
}

// Get upcoming matches
export async function getUpcomingMatches() {
  try {
    const res = await fetch('/api/matches', { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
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
