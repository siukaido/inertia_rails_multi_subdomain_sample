import { type ReactNode } from 'react'
import clsx from 'clsx'
import styles from './card.module.scss'

interface CardProps {
  children: ReactNode
  className?: string
}

/**
 * 共通カードコンポーネント
 * CSS Modules + SCSS でスタイリング
 */
export function Card({ children, className }: CardProps) {
  return (
    <div className={clsx(styles.card, className)}>
      {children}
    </div>
  )
}
