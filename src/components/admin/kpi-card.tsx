'use client'

import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface KpiCardProps {
  icon: ReactNode
  label: string
  value: string | number
  variant?: 'default' | 'success' | 'warning' | 'info'
}

const variantStyles: Record<string, string> = {
  default: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  info: 'bg-info/10 text-info',
}

function KpiCard({ icon, label, value, variant = 'default' }: KpiCardProps) {
  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-4 py-4">
        <div className={cn('flex size-12 shrink-0 items-center justify-center rounded-lg', variantStyles[variant])}>
          {icon}
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-xs text-muted-foreground">{label}</span>
          <span className="font-heading text-2xl font-medium">{value}</span>
        </div>
      </CardContent>
    </Card>
  )
}

function KpiCardSkeleton() {
  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-4 py-4">
        <div className="size-12 shrink-0 animate-pulse rounded-lg bg-muted" />
        <div className="flex min-w-0 flex-col gap-2">
          <div className="h-3 w-16 animate-pulse rounded bg-muted" />
          <div className="h-7 w-24 animate-pulse rounded bg-muted" />
        </div>
      </CardContent>
    </Card>
  )
}

export { KpiCard, KpiCardSkeleton }
