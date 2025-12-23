import { Link } from '@inertiajs/react'
import { type ReactNode } from 'react'

interface AdminLayoutProps {
  children: ReactNode
}

/**
 * admin サブドメイン用レイアウト
 */
export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white">
        <div className="p-4">
          <h1 className="text-xl font-bold text-[var(--color-primary)]">
            Admin Panel
          </h1>
        </div>
        <nav className="mt-4">
          <Link
            href="/"
            className="block px-4 py-3 hover:bg-gray-800 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/items"
            className="block px-4 py-3 hover:bg-gray-800 transition-colors"
          >
            Items
          </Link>
          <Link
            href="/categories"
            className="block px-4 py-3 hover:bg-gray-800 transition-colors"
          >
            Categories
          </Link>
          <Link
            href="/users"
            className="block px-4 py-3 hover:bg-gray-800 transition-colors"
          >
            Users
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm px-6 py-4">
          <div className="flex items-center justify-end">
            <span className="text-gray-600">Admin User</span>
          </div>
        </header>

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
