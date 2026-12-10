import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.scss'

export type TButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type TButtonSize = 'md' | 'lg'

export type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: TButtonVariant
  size?: TButtonSize
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  ...rest
}: TButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <button type={type} className={classes} {...rest} />
}
