import { createClient } from '@supabase/supabase-js'
import * as cheerio from 'cheerio'
import type { Element } from 'domhandler'

// ============================================
// KONFIGURASI SOURCE - EDIT SESUAI KEBUTUHAN
// ============================================
interface MatchSource {
  name: string
  url: string
  sport_type: string
  timezone: string // 'WIB' = UTC+7
  timeFormat: 'iso' | 'custom'
  selectors: {
    container: string        // selector untuk setiap card/list item pertandingan
    entity_name: string      // nama tim/pertandingan
    match_time: string       // waktu pertandingan
    tournament?: string      // optional: nama turnamen
    home_team?: string       // optional: tim tuan rumah
    away_team?: string       // optional: tim tamu
  }
  customParse?: ($: cheerio.CheerioAPI, el: cheerio.Element) => Partial<ScrapedMatch> | null
}

interface ScrapedMatch {
  sport_type: string
  entity_name: string
  match_time: string // ISO string
  tournament?: string
  home_team?: string
  away_team?: string
  notification_enabled: boolean
}

// ============================================
// TAMBAH SOURCE DI SINI
// Contoh format - ganti dengan URL & selector asli
// ============================================
const SOURCES: MatchSource[] = [
  // CONTOH 1: Website jadwal volley Indonesia
  // {
  //   name: 'Jadwal Volly Indonesia',
  //   url: 'https://voli.detik.com/jadwal', // GANTI DENGAN URL ASLI
  //   sport_type: 'volleyball',
  //   timezone: 'WIB',
  //   timeFormat: 'custom',
  //   selectors: {
  //     container: '.list-content__item',        // GANTI: selector container
  //     entity_name: '.media__title',            // GANTI: selector nama tim
  //     match_time: '.media__date',              // GANTI: selector waktu
  //     tournament: '.media__category',          // optional
  //   }
  // },
  
  // CONTOH 2: Situs Proliga/liga volley resmi
  // {
  //   name: 'Proliga Official',
  //   url: 'https://proliga.co.id/schedule',
  //   sport_type: 'volleyball',
  //   timezone: 'WIB',
  //   timeFormat: 'custom',
  //   selectors: {
  //     container: '.match-card',
  //     entity_name: '.team-name',
  //     match_time: '.match-date',
  //     home_team: '.home-team',
  //     away_team: '.away-team',
  //   }
  // },

  // CONTOH 3: API-Football untuk sepakbola (sudah punya key)
  // {
  //   name: 'API-Football Sepakbola',
  //   url: 'https://v3.football.api-sports.io/fixtures?league=XXX&season=2024&from=2024-07-24&to=2024-07-31',
  //   sport_type: 'football',
  //   timezone: 'WIB',
  //   timeFormat: 'iso',
  //   selectors: {
  //     container: 'response',
  //     entity_name: 'teams.home.name + " vs " + teams.away.name',
  //     match_time: 'fixture.date',
  //     tournament: 'league.name',
  //     home_team: 'teams.home.name',
  //     away_team: 'teams.away.name',
  //   },
  //   customParse: ($, el) => {
  //     // Parse JSON response bukan HTML
  //     return null
  //   }
  // },
]

// ============================================
// HELPER: Parse waktu ke ISO string
// ============================================
const monthMap: Record<string, number> = {
  januari: 0, januari: 0, jan: 0,
  februari: 1, feb: 1,
  maret: 2, mar: 2,
  april: 3, apr: 3,
  mei: 4, may: 4,
  juni: 5, jun: 5,
  juli: 6, jul: 6,
  agustus: 7, agt: 7, aug: 7,
  september: 8, sep: 8,
  oktober: 9, okt: 9, oct: 9,
  november: 10, nov: 10,
  desember: 11, des: 11, dec: 11,
}

function parseToISO(dateStr: string, format: string, timezone: string): string | null {
  try {
    const tzOffset = timezone === 'WIB' ? 7 : 0 // WIB = UTC+7
    
    if (format === 'iso') {
      // Sudah ISO format
      const date = new Date(dateStr)
      return isNaN(date.getTime()) ? null : date.toISOString()
    }
    
    // Custom parse untuk format Indonesia umum
    // Contoh: "Sabtu, 27 Juli 2024 19:00 WIB" atau "27 Juli 2024, 19:00"
    let cleaned = dateStr
      .replace(/\b(senin|selasa|rabu|kamis|jumat|sabtu|minggu)\b,?\s*/gi, '') // hapus hari
      .replace(/\s*WIB\s*$/i, '') // hapus WIB
      .trim()
    
    // Format: "27 Juli 2024 19:00" atau "27 Juli 2024, 19:00"
    const match = cleaned.match(/(\d{1,2})\s+(\w+)\s+(\d{4})[,\s]+(\d{1,2}):(\d{2})/)
    if (match) {
      const [, day, monthStr, year, hour, minute] = match
      const month = monthMap[monthStr.toLowerCase()]
      if (month === undefined) return null
      
      const date = new Date(Date.UTC(
        parseInt(year),
        month,
        parseInt(day),
        parseInt(hour) - tzOffset, // convert ke UTC
        parseInt(minute)
      ))
      return date.toISOString()
    }
    
    // Format lain: "2024-07-27 19:00"
    const match2 = cleaned.match(/(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})/)
    if (match2) {
      const [, year, month, day, hour, minute] = match2
      const date = new Date(Date.UTC(
        parseInt(year),
        parseInt(month) - 1,
        parseInt(day),
        parseInt(hour) - tzOffset,
        parseInt(minute)
      ))
      return date.toISOString()
    }
    
    console.warn(`[Parse] Format tidak dikenali: "${dateStr}"`)
    return null
  } catch (e) {
    console.warn(`[Parse] Error parsing "${dateStr}": ${e}`)
    return null
  }
}

function generateMatchKey(match: ScrapedMatch): string {
  return `${match.sport_type}|${match.entity_name}|${match.match_time}`
}

// ============================================
// SCRAPER PER SOURCE
// ============================================
async function scrapeSource(source: MatchSource): Promise<ScrapedMatch[]> {
  console.log(`[Scrape] Memulai: ${source.name} (${source.url})`)
  
  try {
    const response = await fetch(source.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      timeout: 15000,
    })
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    
    const contentType = response.headers.get('content-type') || ''
    const isJson = contentType.includes('application/json')
    const body = await response.text()
    
    const matches: ScrapedMatch[] = []
    
    if (isJson) {
      // Handle JSON API (contoh API-Football)
      try {
        const data = JSON.parse(body)
        // Custom parsing untuk JSON - override di source.customParse
        if (source.customParse) {
          // Untuk JSON, customParse terima data JSON bukan cheerio
          console.warn('[Scrape] JSON parsing butuh customParse khusus')
        }
      } catch (e) {
        console.warn('[Scrape] JSON parse error:', e)
      }
    } else {
      // Handle HTML dengan cheerio
      const $ = cheerio.load(body)
      
      $(source.selectors.container).each((_, el) => {
        try {
          // Custom parse function
          if (source.customParse) {
            const custom = source.customParse($, el)
            if (custom) {
              matches.push({
                ...custom,
                sport_type: source.sport_type,
                notification_enabled: true,
              } as ScrapedMatch)
              return
            }
          }
          
          // Standard selectors
          const entityName = $(el).find(source.selectors.entity_name).first().text().trim()
          const matchTimeStr = $(el).find(source.selectors.match_time).first().text().trim()
          
          if (!entityName || !matchTimeStr) {
            console.warn('[Scrape] Skip: data tidak lengkap')
            return
          }
          
          const tournament = source.selectors.tournament
            ? $(el).find(source.selectors.tournament).first().text().trim() || undefined
            : undefined
          const homeTeam = source.selectors.home_team
            ? $(el).find(source.selectors.home_team).first().text().trim() || undefined
            : undefined
          const awayTeam = source.selectors.away_team
            ? $(el).find(source.selectors.away_team).first().text().trim() || undefined
            : undefined
          
          const matchTime = parseToISO(matchTimeStr, source.timeFormat, source.timezone)
          if (!matchTime) {
            console.warn(`[Scrape] Skip: gagal parse waktu "${matchTimeStr}"`)
            return
          }
          
          // Hanya ambil pertandingan masa depan
          if (new Date(matchTime) < new Date()) {
            return
          }
          
          matches.push({
            sport_type: source.sport_type,
            entity_name: entityName,
            match_time: matchTime,
            tournament,
            home_team: homeTeam,
            away_team: awayTeam,
            notification_enabled: true,
          })
        } catch (e) {
          console.warn(`[Scrape] Error parse element: ${e}`)
        }
      })
    }
    
    console.log(`[Scrape] Selesai: ${source.name} - ${matches.length} pertandingan`)
    return matches
    
  } catch (error) {
    console.error(`[Scrape] Error ${source.name}: ${error}`)
    return []
  }
}

// ============================================
// SUPABASE UPSERT
// ============================================
async function upsertMatches(matches: ScrapedMatch[]) {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!supabaseUrl || !serviceKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  }
  
  const supabase = createClient(supabaseUrl, serviceKey)
  
  // Dedupe by unique key
  const unique = new Map<string, ScrapedMatch>()
  for (const m of matches) {
    const key = generateMatchKey(m)
    if (!unique.has(key) || new Date(m.match_time) < new Date(unique.get(key)!.match_time)) {
      unique.set(key, m)
    }
  }
  
  const toUpsert = Array.from(unique.values())
  console.log(`[Upsert] Total unique matches: ${toUpsert.length}`)
  
  if (toUpsert.length === 0) return { inserted: 0, updated: 0 }
  
  // Upsert ke Supabase
  const { data, error } = await supabase
    .from('match_schedule')
    .upsert(toUpsert, { 
      onConflict: 'sport_type,entity_name,match_time',
      ignoreDuplicates: false 
    })
    .select()
  
  if (error) {
    console.error('[Upsert] Error:', error)
    throw error
  }
  
  console.log(`[Upsert] Berhasil: ${data?.length || 0} rows`)
  return { inserted: data?.length || 0 }
}

// ============================================
// CLEANUP OLD MATCHES
// ============================================
async function cleanupOldMatches() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!supabaseUrl || !serviceKey) return
  
  const supabase = createClient(supabaseUrl, serviceKey)
  
  // Hapus pertandingan yang sudah lewat > 7 hari
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - 7)
  
  const { error } = await supabase
    .from('match_schedule')
    .delete()
    .lt('match_time', cutoff.toISOString())
  
  if (error) {
    console.warn('[Cleanup] Warning:', error.message)
  } else {
    console.log('[Cleanup] Old matches removed')
  }
}

// ============================================
// MAIN
// ============================================
async function main() {
  console.log('=== SCRAPER JADWAL PERTANDINGAN ===')
  console.log(`Waktu: ${new Date().toISOString()}`)
  console.log(`Sources terkonfigurasi: ${SOURCES.length}`)
  console.log('')
  
  // Validasi config
  const validSources = SOURCES.filter(s => s.url && s.url !== 'https://example.com/jadwal-volley')
  if (validSources.length === 0) {
    console.error('❌ TIDAK ADA SOURCE YANG VALID!')
    console.log('Edit file ini dan isi SOURCES dengan URL & selector yang benar.')
    console.log('Lihat komentar di atas untuk formatnya.')
    process.exit(1)
  }
  
  console.log(`Sources aktif: ${validSources.map(s => s.name).join(', ')}`)
  console.log('')
  
  // Scrape semua source
  const allMatches: ScrapedMatch[] = []
  for (const source of validSources) {
    const matches = await scrapeSource(source)
    allMatches.push(...matches)
  }
  
  console.log(`\nTotal matches found: ${allMatches.length}`)
  
  if (allMatches.length > 0) {
    // Upsert ke Supabase
    await upsertMatches(allMatches)
    
    // Cleanup lama
    await cleanupOldMatches()
  } else {
    console.log('Tidak ada pertandingan baru untuk disimpan')
  }
  
  console.log('\n=== SELESAI ===')
}

main().catch(e => {
  console.error('FATAL:', e)
  process.exit(1)
})