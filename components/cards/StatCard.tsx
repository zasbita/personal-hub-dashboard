'use client'

import { forwardRef, useRef, useEffect, useState } from 'react'

interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  color?: string
  subtitle?: string
  delay?: number
}

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ title, value, icon, color, subtitle, delay = 0 }, ref) => {
    const [isVisible, setIsVisible] = useState(false)
    const cardRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const timer = setTimeout(() => setIsVisible(true), delay)
      return () => clearTimeout(timer)
    }, [delay])

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setIsVisible(true)
        },
        { threshold: 0.1, rootMargin: '50px' }
      )
      if (cardRef.current) observer.observe(cardRef.current)
      return () => observer.disconnect()
    }, [])

    const glowStyle = {
      background: `radial-gradient(ellipse at var(--mouse-x, 50%) var(--mouse-y, 50%), ${color || '#4edea3'}15, transparent 70%)`,
    }

    return (
      <div
        ref={cardRef}
        className={`
          group relative bg-surface-container border border-outline-variant/20 rounded-lg p-6
          backdrop-blur-md transition-all duration-500
          hover:bg-surface-container-high hover:border-outline-variant/40
          hover:shadow-xl hover:shadow-primary/10
          active:scale-[0.98]
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
        `}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
          e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.removeProperty('--mouse-x')
          e.currentTarget.style.removeProperty('--mouse-y')
        }}
      >
        {/* Magnetic ambient glow */}
        <div
          className="absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-500
            group-hover:opacity-100 opacity-0"
          style={glowStyle}
        />

        {/* Entrance shine sweep */}
        <div
          className={`
            absolute inset-0 rounded-lg overflow-hidden pointer-events-none
            bg-gradient-to-r from-transparent via-white/5 to-transparent
            ${isVisible ? 'animate-shine' : 'opacity-0'}
          `}
        />

        <div className="relative flex items-center justify-between">
          <div className="space-y-1 flex-1">
            <p className={`
              text-sm font-medium text-on-surface-variant group-hover:text-on-surface
              transition-colors duration-300
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
              transition-all duration-500 delay-100
            `}>
              {title}
            </p>
            <p className={`
              text-3xl font-semibold text-primary tracking-tight
              group-hover:text-surface-tint transition-colors duration-300
              ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'}
              transition-all duration-500 delay-200
            `}>
              {value}
            </p>
            {subtitle && (
              <p className={`
                text-xs text-on-surface-variant group-hover:text-on-surface-variant mt-2
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                transition-all duration-500 delay-300
              `}>
                {subtitle}
              </p>
            )}
          </div>
          <div className={`
            text-primary opacity-20 group-hover:opacity-40 transition-all duration-500
            transform group-hover:scale-110 group-hover:-rotate-12
            ${isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-6'}
            transition-all duration-700 delay-300 ease-out
          `}>
            {icon}
          </div>
        </div>
      </div>
    )
  }
)

StatCard.displayName = 'StatCard'

// Helper for stagger delays
export function staggerDelay(index: number, base = 100) {
  return index * base
}