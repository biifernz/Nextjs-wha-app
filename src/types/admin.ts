export interface AdminStats {
  todaySales: number
  todayOrders: number
  pendingOrders: number
  totalProducts: number
  totalUsers: number
}

export interface RevenuePoint {
  date: string
  revenue: number
  orders: number
}

export interface AdminOrderItem {
  id: number
  customerName: string | null
  totalAmount: number
  status: string
  date: string
  items: number
}

export type Period = '7d' | '30d' | '90d'
