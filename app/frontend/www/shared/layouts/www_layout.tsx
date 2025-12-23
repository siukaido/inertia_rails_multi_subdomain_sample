import { Link } from '@inertiajs/react'
import { type ReactNode } from 'react'

interface WwwLayoutProps {
  children: ReactNode
}

/**
 * www サブドメイン用レイアウト
 */
export function WwwLayout({ children }: WwwLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-[var(--color-primary)]">
            Sample App
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              About
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 Sample App</p>
        </div>
      </footer>
    </div>
  )
}
