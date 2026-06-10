import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { DashboardClient } from './dashboard-client'

export default async function AdminDashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user || (session.user as Record<string, unknown>).role !== 'admin') {
    redirect('/login')
  }

  return <DashboardClient />
}
