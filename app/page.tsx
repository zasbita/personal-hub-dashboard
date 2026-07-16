'use client'

import { useEffect, useState } from 'react'
import StatCard from '@/components/cards/StatCard'
import RecentExpenses from '@/components/tables/RecentExpenses'
import { getExpenseStats, getVehicleStatus, getUpcomingMatches } from '@/lib/api'
import { TrendingUp, Car, Zap } from 'lucide-react'

export default function Home() {
  const [expenseStats, setExpenseStats] = useState<any>(null)
  const [vehicleStatus, setVehicleStatus] = useState<any>(null)
  const [matchCount, setMatchCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expenses, vehicle, matches] = await Promise.all([
          getExpenseStats(),
          getVehicleStatus(),
          getUpcomingMatches(),
        ])
        setExpenseStats(expenses)
        setVehicleStatus(vehicle)
        setMatchCount(matches?.length || 0)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Welcome back! Here&apos;s your financial and vehicle status.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Expenses (Month)"
          value={expenseStats?.total ? `Rp ${expenseStats.total.toLocaleString('id-ID')}` : 'Loading...'}
          icon={<TrendingUp className="w-6 h-6" />}
          color="bg-blue-50"
        />
        <StatCard
          title="Vehicle Status"
          value={vehicleStatus?.remaining_km ? `${vehicleStatus.remaining_km} KM` : 'Loading...'}
          icon={<Car className="w-6 h-6" />}
          color="bg-green-50"
          subtitle={vehicleStatus?.status}
        />
        <StatCard
          title="Upcoming Matches"
          value={matchCount.toString()}
          icon={<Zap className="w-6 h-6" />}
          color="bg-orange-50"
        />
      </div>

      {/* Recent Expenses */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Recent Expenses</h2>
        </div>
        <RecentExpenses />
      </div>
    </div>
  )
}
