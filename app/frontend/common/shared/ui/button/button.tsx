import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import clsx from 'clsx'
import styles from './button.module.scss'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
}

/**
 * 共通ボタンコンポーネント
 * CSS Modules + SCSS でスタイリング
 */
export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(styles.button, styles[variant], className)}
      {...props}
    >
      {children}
    </button>
  )
}
