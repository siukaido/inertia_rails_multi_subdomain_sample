import { Card } from '@/common/shared/ui'
import type { Item } from '../model/types'

interface ItemCardProps {
  item: Item
  onClick?: () => void
}

/**
 * Item カードコンポーネント
 */
export function ItemCard({ item, onClick }: ItemCardProps) {
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
      <div className="mt-3 text-sm text-gray-500">
        <span>{item.category}</span>
      </div>
    </Card>
  )
}
