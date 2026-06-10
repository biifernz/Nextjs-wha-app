import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user || (session.user as Record<string, unknown>).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') ?? '5', 10) || 5, 1), 50)

    const orders = await prisma.orders.findMany({
      take: limit,
      orderBy: { date: 'desc' },
      include: {
        customers: { select: { name: true } },
        order_items: { select: { id: true } },
      },
    })

    const result = orders.map((order) => ({
      id: order.id,
      customerName: order.customers?.name ?? null,
      totalAmount: order.total_amount?.toNumber() ?? 0,
      status: order.status ?? 'processing',
      date: order.date?.toISOString() ?? new Date().toISOString(),
      items: order.order_items.length,
    }))

    return NextResponse.json({ orders: result, total: result.length })
  } catch (error) {
    console.error('Orders API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
