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
    const res = await fetch('/api/preferences', { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch (error) {
    console.error('Error fetching preferences:', error)
    return []
  }
}

// Expense mutations
export async function updateExpense(id: string, updates: { description?: string; amount?: number; category?: string }) {
  const res = await fetch(`/api/expenses/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  if (!res.ok) throw new Error('Failed to update expense')
  return res.json()
}

export async function deleteExpense(id: string) {
  const res = await fetch(`/api/expenses/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete expense')
}

// Vehicle mutation
export async function updateVehicle(updates: { last_km?: number; next_service_km?: number }) {
  const res = await fetch('/api/vehicle', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  if (!res.ok) throw new Error('Failed to update vehicle')
  return res.json()
}

// Preference mutations
export async function updatePreference(id: string, notification_enabled: boolean) {
  const res = await fetch(`/api/preferences/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notification_enabled }),
  })
  if (!res.ok) throw new Error('Failed to update preference')
  return res.json()
}

export async function deletePreference(id: string) {
  const res = await fetch(`/api/preferences/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete preference')
}

// Match mutations
export async function createMatch(match: {
  sport_type: string
  entity_name: string
  match_time: string
  tournament?: string
  home_team?: string
  away_team?: string
}) {
  const res = await fetch('/api/matches', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(match),
  })
  if (!res.ok) throw new Error('Failed to create match')
  return res.json()
}
