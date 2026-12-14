import clsx from 'clsx'
import styles from './Button.module.scss'
import type { ButtonHTMLAttributes } from 'react'
import type { TButtonSize, TButtonVariant } from './types'

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TButtonVariant
  size?: TButtonSize
  fullWidth?: boolean
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  ...rest
}: IProps) => {
  const classes = clsx(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  )

  return <button type={type} className={classes} {...rest} />
}
