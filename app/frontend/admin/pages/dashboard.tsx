import { Head } from '@inertiajs/react'
import { Card, Button } from '@/common/shared/ui'
import { AdminLayout } from '@/admin/shared/layouts'

interface DashboardPageProps {
  stats: {
    totalItems: number
    totalCategories: number
    totalUsers: number
  }
}

/**
 * 管理画面ダッシュボード
 */
export default function DashboardPage({ stats }: DashboardPageProps) {
  return (
    <AdminLayout>
      <Head title="Dashboard - Admin" />

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <p className="text-sm text-gray-500">Total Items</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalItems}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Categories</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalCategories}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Users</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <Button variant="primary">Create Item</Button>
          <Button variant="secondary">Export Report</Button>
        </div>
      </Card>
    </AdminLayout>
  )
}
