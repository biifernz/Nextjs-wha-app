'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RiBox3Line, RiExchangeFundsLine, RiLoaderLine, RiRefreshLine, RiShoppingBagLine, RiUserLine } from '@remixicon/react'
import { KpiCard, KpiCardSkeleton } from '@/components/admin/kpi-card'
import { PeriodSelector } from '@/components/admin/period-selector'
import { RecentOrdersTable } from '@/components/admin/recent-orders-table'
import { Button } from '@/components/ui/button'
import type { AdminOrderItem, AdminStats, Period, RevenuePoint } from '@/types/admin'

const RevenueChart = dynamic(
  () => import('@/components/admin/revenue-chart').then((m) => m.RevenueChart),
  { ssr: false },
)

function DashboardClient() {
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [statsLoading, setStatsLoading] = useState(true)
  const [statsError, setStatsError] = useState<string | null>(null)

  const [revenue, setRevenue] = useState<RevenuePoint[]>([])
  const [revenueLoading, setRevenueLoading] = useState(true)

  const [period, setPeriod] = useState<Period>('30d')

  const [orders, setOrders] = useState<AdminOrderItem[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [ordersError, setOrdersError] = useState<string | null>(null)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const loadStats = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/stats')
      if (!res.ok) throw new Error(`ผิดพลาด: ${res.status}`)
      setStats(await res.json())
      setStatsError(null)
    } catch (e) {
      setStatsError(e instanceof Error ? e.message : 'ไม่สามารถโหลดสถิติได้')
    } finally {
      setStatsLoading(false)
    }
  }, [])

  const loadOrders = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/orders?limit=5')
      if (!res.ok) throw new Error(`ผิดพลาด: ${res.status}`)
      const data = await res.json()
      setOrders(data.orders ?? data)
      setOrdersError(null)
    } catch (e) {
      setOrdersError(e instanceof Error ? e.message : 'ไม่สามารถโหลดออเดอร์ได้')
    } finally {
      setOrdersLoading(false)
    }
  }, [])

  const loadRevenue = useCallback(async (p: Period) => {
    try {
      const res = await fetch(`/api/admin/revenue?period=${p}`)
      if (!res.ok) throw new Error(`ผิดพลาด: ${res.status}`)
      setRevenue(await res.json())
    } catch {
      setRevenue([])
    } finally {
      setRevenueLoading(false)
    }
  }, [])

  useEffect(() => {
    ;(async () => { await loadStats() })()
    ;(async () => { await loadOrders() })()
  }, [loadStats, loadOrders])

  useEffect(() => {
    ;(async () => { await loadRevenue(period) })()
  }, [period, loadRevenue])

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      loadStats()
      loadOrders()
    }, 30000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [loadStats, loadOrders])

  const handleRefresh = () => {
    setStatsLoading(true)
    setStatsError(null)
    loadStats()
    setOrdersLoading(true)
    setOrdersError(null)
    loadOrders()
  }

  const kpis = [
    {
      icon: <RiExchangeFundsLine className="size-5" />,
      label: 'ยอดขายวันนี้',
      value: stats ? new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(stats.todaySales) : '—',
      variant: 'default' as const,
    },
    {
      icon: <RiShoppingBagLine className="size-5" />,
      label: 'ออเดอร์วันนี้',
      value: stats?.todayOrders ?? '—',
      variant: 'success' as const,
    },
    {
      icon: <RiLoaderLine className="size-5" />,
      label: 'ออเดอร์รอดำเนินการ',
      value: stats?.pendingOrders ?? '—',
      variant: 'warning' as const,
    },
    {
      icon: <RiBox3Line className="size-5" />,
      label: 'สินค้าทั้งหมด',
      value: stats?.totalProducts ?? '—',
      variant: 'info' as const,
    },
    {
      icon: <RiUserLine className="size-5" />,
      label: 'ผู้ใช้ทั้งหมด',
      value: stats?.totalUsers ?? '—',
      variant: 'default' as const,
    },
  ]

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-medium">แดชบอร์ด</h1>
          <p className="text-sm text-muted-foreground">ภาพรวมร้านค้า</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleRefresh}>
          <RiRefreshLine className="size-4" />
          รีเฟรช
        </Button>
      </div>

      <section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {statsLoading && !stats
            ? Array.from({ length: 5 }).map((_, i) => <KpiCardSkeleton key={i} />)
            : statsError ? (
              <div className="col-span-full flex flex-col items-center gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-8 text-center">
                <p className="text-sm text-destructive">{statsError}</p>
                <Button variant="outline" size="sm" onClick={() => { setStatsLoading(true); setStatsError(null); loadStats() }}>ลองอีกครั้ง</Button>
              </div>
            ) : (
              kpis.map((kpi) => <KpiCard key={kpi.label} {...kpi} />)
            )}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart data={revenue} loading={revenueLoading} />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-medium">รอบระยะเวลา</h2>
            <PeriodSelector value={period} onChange={setPeriod} />
          </div>

          <CardStat
            label="รวมรายได้ช่วงนี้"
            value={revenue.reduce((sum, p) => sum + p.revenue, 0)}
            loading={revenueLoading}
          />
          <CardStat
            label="รวมออเดอร์ช่วงนี้"
            value={revenue.reduce((sum, p) => sum + p.orders, 0)}
            loading={revenueLoading}
          />
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-base font-medium">ออเดอร์ล่าสุด</h2>
        </div>
        <RecentOrdersTable
          orders={orders}
          loading={ordersLoading}
          error={ordersError}
          onRetry={() => { setOrdersLoading(true); setOrdersError(null); loadOrders() }}
        />
      </section>
    </div>
  )
}

function CardStat({ label, value, loading }: { label: string; value: number; loading: boolean }) {
  const formatted = new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0,
  }).format(value)

  return (
    <div className="rounded-md border p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      {loading ? (
        <div className="mt-1 h-7 w-28 animate-pulse rounded bg-muted" />
      ) : (
        <p className="font-heading text-xl font-medium">{formatted}</p>
      )}
    </div>
  )
}

export { DashboardClient }
