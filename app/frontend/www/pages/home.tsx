import { Head } from '@inertiajs/react'
import { Button } from '@/common/shared/ui'
import { ItemCard, type Item } from '@/common/entities/item'
import { WwwLayout } from '@/www/shared/layouts'

interface HomePageProps {
  items: Item[]
}

/**
 * www トップページ
 */
export default function HomePage({ items }: HomePageProps) {
  return (
    <WwwLayout>
      <Head title="Home - Sample App" />

      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Sample App
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Inertia Rails + React + FSD Architecture Demo
        </p>
        <Button variant="primary">Get Started</Button>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </WwwLayout>
  )
}
