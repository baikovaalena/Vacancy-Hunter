import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { queryClient } from './queryClient'

interface IProps {
  children: ReactNode
}

export const QueryProvider = ({ children }: IProps) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
