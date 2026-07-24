'use client'

import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
  animation?: 'pulse' | 'wave'
}

export function Skeleton({
  className,
  variant = 'text',
  width = '100%',
  height,
  animation = 'wave',
}: SkeletonProps) {
  const baseStyles = `
    relative overflow-hidden bg-surface-container-high
    ${animation === 'wave' ? 'animate-shimmer' : 'animate-pulse'}
    rounded
  `

  const variantStyles = {
    text: 'h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  }

  return (
    <div
      className={cn(baseStyles, variantStyles[variant], className)}
      style={{ width, height }}
    />
  )
}

export function StatCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="group relative bg-surface-container border border-outline-variant/20 rounded-lg p-6
        backdrop-blur-md transition-all duration-300
        animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="space-y-3">
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="60%" className="h-8" />
        <Skeleton variant="text" width="30%" />
      </div>
    </div>
  )
}

export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-outline-variant/10">
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="text-left px-6 py-3">
                <Skeleton variant="text" width="60%" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b border-outline-variant/10 animate-fade-in" style={{ animationDelay: `${rowIndex * 80}ms` }}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="px-6 py-4">
                  <Skeleton variant="text" width={colIndex === columns - 1 ? '50%' : '70%'} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function CardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="bg-surface-container border border-outline-variant/20 rounded-lg p-6
        backdrop-blur-md transition-all duration-300
        animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="space-y-4">
        <Skeleton variant="text" width="30%" className="h-6" />
        <Skeleton variant="rectangular" width="100%" height="120px" />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="60%" />
      </div>
    </div>
  )
}

export function ListSkeleton({ items = 5 }: { items?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${index * 60}ms` }}>
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header skeleton */}
      <div className="space-y-3">
        <Skeleton variant="text" width="30%" className="h-10" />
        <Skeleton variant="text" width="60%" />
      </div>

      {/* Stats grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {[0, 1, 2].map((i) => (
          <StatCardSkeleton key={i} delay={i * 100} />
        ))}
      </div>

      {/* Table section skeleton */}
      <div className="space-y-4 animate-fade-in" style={{ animationDelay: '300ms' }}>
        <div>
          <Skeleton variant="text" width="25%" className="h-7" />
          <Skeleton variant="text" width="35%" />
        </div>
        <TableSkeleton rows={5} columns={4} />
      </div>
    </div>
  )
}