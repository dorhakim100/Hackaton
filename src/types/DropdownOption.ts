import type { ReactNode } from 'react'

export interface DropdownOption {
  title: string
  icon?: ReactNode
  onClick: () => void
}
