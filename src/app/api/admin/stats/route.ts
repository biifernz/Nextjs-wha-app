import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user || (session.user as Record<string, unknown>).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    const todayOrdersAgg = await prisma.orders.aggregate({
      _count: { id: true },
      _sum: { total_amount: true },
      where: {
        date: { gte: startOfDay },
      },
    })

    const pendingOrders = await prisma.orders.count({
      where: { status: 'processing' },
    })

    const totalProducts = await prisma.products.count()
    const totalUsers = await prisma.user.count()

    return NextResponse.json({
      todaySales: todayOrdersAgg._sum.total_amount?.toNumber() ?? 0,
      todayOrders: todayOrdersAgg._count.id,
      pendingOrders,
      totalProducts,
      totalUsers,
    })
  } catch (error) {
    console.error('Stats API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
