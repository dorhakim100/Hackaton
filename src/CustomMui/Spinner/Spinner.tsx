import { CircularProgress } from '@mui/material'

export type SpinnerSize = 's' | 'm' | 'l' | 'xl'

const SIZE_PX: Record<SpinnerSize, number> = {
  s: 20,
  m: 32,
  l: 48,
  xl: 64,
}

interface SpinnerProps {
  size?: SpinnerSize
  className?: string
}

export function Spinner({ size = 'm', className = '' }: SpinnerProps) {
  return (
    <div className={`spinner-container ${className}`}>
      <CircularProgress
        size={SIZE_PX[size]}
        thickness={4}
      />
    </div>
  )
}
