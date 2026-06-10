'use client'

import { Button } from '@/components/ui/button'
import type { Period } from '@/types/admin'

interface PeriodSelectorProps {
  value: Period
  onChange: (period: Period) => void
}

const periods: { value: Period; label: string }[] = [
  { value: '7d', label: '7 วัน' },
  { value: '30d', label: '30 วัน' },
  { value: '90d', label: '90 วัน' },
]

function PeriodSelector({ value, onChange }: PeriodSelectorProps) {
  return (
    <div className="flex gap-1 rounded-md bg-muted p-1">
      {periods.map(({ value: period, label }) => (
        <Button
          key={period}
          variant={value === period ? 'default' : 'ghost'}
          size="xs"
          onClick={() => onChange(period)}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}

export { PeriodSelector }
