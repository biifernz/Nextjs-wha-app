import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { DashboardClient } from './dashboard-client'

async function AdminDashboardContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user || (session.user as Record<string, unknown>).role !== 'admin') {
    redirect('/login')
  }

  return <DashboardClient />
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminDashboardContent />
    </Suspense>
  )
}
