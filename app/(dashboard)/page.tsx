'use client'

import { useEffect, useState } from 'react'
import { StatCard, staggerDelay } from '@/components/cards/StatCard'
import RecentExpenses from '@/components/tables/RecentExpenses'
import { getExpenseStats, getVehicleStatus, getUpcomingMatches } from '@/lib/api'
import { TrendingUp, Car, Zap } from 'lucide-react'
import { DashboardSkeleton } from '@/components/skeletons'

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

  if (loading) return <DashboardSkeleton />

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

      {/* Stats Grid - Responsive: 1 col mobile, 2 tablet, 3 desktop */}
      <section className="space-y-6 animate-fadeIn" style={{ animationDelay: '100ms' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <StatCard
            title="Total Expenses (Month)"
            value={expenseStats ? `Rp ${expenseStats.total.toLocaleString('id-ID')}` : 'Rp 0'}
            icon={<TrendingUp className="w-6 h-6 md:w-8 md:h-8" />}
            delay={0}
          />
          <StatCard
            title="Vehicle Status"
            value={vehicleStatus ? `${vehicleStatus.remaining_km} KM` : '0 KM'}
            icon={<Car className="w-6 h-6 md:w-8 md:h-8" />}
            subtitle={vehicleStatus?.status || 'No data'}
            delay={100}
          />
          <StatCard
            title="Upcoming Matches"
            value={matchCount.toString()}
            icon={<Zap className="w-6 h-6 md:w-8 md:h-8" />}
            delay={200}
          />
        </div>
      </section>

      {/* Recent Expenses - Responsive padding */}
      <section className="space-y-6 animate-fadeIn" style={{ animationDelay: '200ms' }}>
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-on-surface tracking-[-0.02em]">
            Recent Expenses
          </h2>
          <p className="text-on-surface-variant mt-1 text-sm md:text-base">Your latest transactions</p>
        </div>
        <div className="bg-surface-container border border-outline-variant/20 rounded-lg
          backdrop-blur-md transition-all duration-300">
          <div className="p-4 md:p-8 border-b border-outline-variant/10">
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
