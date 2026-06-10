import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

const periodDays: Record<string, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
}

export async function GET(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user || (session.user as Record<string, unknown>).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const period = searchParams.get('period') ?? '30d'
    const days = periodDays[period] ?? 30

    const since = new Date()
    since.setDate(since.getDate() - days)

    const orders = await prisma.orders.findMany({
      where: {
        date: { gte: since },
      },
      orderBy: { date: 'asc' },
    })

    const grouped = new Map<string, { revenue: number; orders: number }>()

    for (const order of orders) {
      if (!order.date) continue
      const key = order.date.toLocaleDateString('th-TH', {
        day: '2-digit',
        month: '2-digit',
      })
      const entry = grouped.get(key) ?? { revenue: 0, orders: 0 }
      entry.revenue += order.total_amount?.toNumber() ?? 0
      entry.orders += 1
      grouped.set(key, entry)
    }

    const revenue = Array.from(grouped, ([date, data]) => ({
      date,
      revenue: data.revenue,
      orders: data.orders,
    }))

    return NextResponse.json(revenue)
  } catch (error) {
    console.error('Revenue API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
