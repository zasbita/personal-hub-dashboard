// lib/sheets.ts
import crypto from 'crypto'
const SHEET_ID = process.env.GOOGLE_SHEET_ID || '17B2ITajDyqo5ekZ4pF0xjU5K_6cVArY6vOk6nwsESMU'
const SHEET_RANGE = 'Sheet1!A:E'

export interface ExpenseRow {
  row: number    // 1-based row index in Sheets
  date: string
  amount: number
  description: string
  category: string
  id: string     // UUID in column E
}

export async function getAccessToken(): Promise<string> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const privateKey = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n')

  if (!email || !privateKey) {
    throw new Error('Missing Google Sheets credentials')
  }

  const b64 = (s: string) => Buffer.from(s).toString('base64url')
  const header = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const now = Math.floor(Date.now() / 1000)
  const claim = b64(JSON.stringify({
    iss: email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  }))

  const input = `${header}.${claim}`
  const signature = crypto.createSign('RSA-SHA256').update(input).sign(privateKey, 'base64url')
  const jwt = `${input}.${signature}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  })
  const data = await res.json() as Record<string, unknown>
  if (!data.access_token) throw new Error('Google auth failed')
  return data.access_token as string
}

async function sheetsFetch(path: string, init?: RequestInit) {
  const token = await getAccessToken()
  const base = 'https://sheets.googleapis.com/v4'
  return fetch(`${base}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...init?.headers },
  })
}

/** Fetch all rows, return parsed expenses with row index + UUID. */
export async function listExpenses(): Promise<ExpenseRow[]> {
  const res = await sheetsFetch(`/spreadsheets/${SHEET_ID}/values/${SHEET_RANGE}`)
  if (!res.ok) throw new Error(`Sheets GET failed: ${res.status}`)
  const data = await res.json() as { values?: string[][] }
  const rows = data.values || []
  return rows.slice(1) // skip header
    .map((r, i) => ({
      row: i + 2,
      date: r[0] || '',
      amount: Number(r[1]) || 0,
      description: r[2] || '',
      category: r[3] || 'General',
      id: r[4] || '',
    }))
    .filter(r => r.id)
}

/** Find a single row by UUID. */
export async function findExpenseById(id: string): Promise<ExpenseRow | null> {
  const all = await listExpenses()
  return all.find(r => r.id === id) || null
}

/** Update a row in Sheets by row index. */
export async function updateExpenseRow(row: number, values: string[]): Promise<void> {
  const range = `Sheet1!A${row}:E${row}`
  const res = await sheetsFetch(
    `/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`,
    { method: 'PUT', body: JSON.stringify({ values: [values] }) },
  )
  if (!res.ok) {
    const err = await res.json()
    throw new Error(`Sheets PUT failed: ${JSON.stringify(err)}`)
  }
}

/** Delete a row by shifting it out (overwrite with empty + deleteDimension). */
export async function deleteExpenseRow(row: number): Promise<void> {
  // Shift rows up to overwrite the deleted row
  const res = await sheetsFetch(`/spreadsheets/${SHEET_ID}:batchUpdate`, {
    method: 'POST',
    body: JSON.stringify({
      requests: [{
        deleteDimension: {
          range: { sheetId: 0, dimension: 'ROWS', startIndex: row - 1, endIndex: row },
        },
      }],
    }),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(`Sheets DELETE failed: ${JSON.stringify(err)}`)
  }
}
