import type { SVGProps } from 'react'

export interface IIconProps extends SVGProps<SVGSVGElement> {
  size?: number
}

/** Базовая обёртка для stroke-иконок 24×24. Цвет берётся из currentColor. */
export function Icon({ size = 20, children, ...rest }: IIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  )
}
