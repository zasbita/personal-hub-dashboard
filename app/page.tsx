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
    <div className="space-y-20 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="space-y-3 animate-fadeIn">
        <h1 className="text-5xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.1]">
          Dashboard
        </h1>
        <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Welcome back! Here&apos;s your financial and vehicle status at a glance.
        </p>
      </div>

      {/* Stats Grid */}
      <section className="space-y-6 animate-fadeIn" style={{ animationDelay: '100ms' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total Expenses (Month)"
            value={expenseStats?.total ? `Rp ${expenseStats.total.toLocaleString('id-ID')}` : 'Loading...'}
            icon={<TrendingUp className="w-8 h-8" />}
          />
          <StatCard
            title="Vehicle Status"
            value={vehicleStatus?.remaining_km ? `${vehicleStatus.remaining_km} KM` : 'Loading...'}
            icon={<Car className="w-8 h-8" />}
            subtitle={vehicleStatus?.status}
          />
          <StatCard
            title="Upcoming Matches"
            value={matchCount.toString()}
            icon={<Zap className="w-8 h-8" />}
          />
        </div>
      </section>

      {/* Recent Expenses */}
      <section className="space-y-6 animate-fadeIn" style={{ animationDelay: '200ms' }}>
        <div>
          <h2 className="text-3xl font-semibold text-on-surface tracking-[-0.02em] leading-[1.2]">
            Recent Expenses
          </h2>
          <p className="text-on-surface-variant mt-2">Your latest transactions</p>
        </div>
        
        <div className="bg-surface-container border border-outline-variant/20 rounded-lg 
          backdrop-blur-md transition-all duration-300 
          hover:border-outline-variant/40 hover:shadow-xl hover:shadow-primary/5">
          <div className="p-8 border-b border-outline-variant/10">
            <RecentExpenses />
          </div>
        </div>
      </section>
    </div>
  )
}

/* Add fade-in animation */
const style = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fadeIn {
    animation: fadeIn 500ms ease-out forwards;
    opacity: 0;
  }
`
