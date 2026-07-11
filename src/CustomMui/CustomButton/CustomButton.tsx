import type { MouseEvent, ReactNode } from 'react'
import { Button, IconButton } from '@mui/material'

interface CustomButtonProps {
  text?: string
  className?: string
  isIcon?: boolean
  icon?: ReactNode
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  ariaLabel?: string
  size?: 'small' | 'medium' | 'large'
  fullWidth?: boolean
}

export function CustomButton({
  text,
  className = '',
  isIcon = false,
  icon,
  onClick,
  disabled = false,
  ariaLabel,
  size = 'medium',
  fullWidth = false,
}: CustomButtonProps) {
  if (isIcon) {
    return (
      <IconButton
        className={`custom-button-container icon ${className}`}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel || text}
        size={size}
      >
        {icon}
      </IconButton>
    )
  }

  return (
    <Button
      className={`custom-button-container ${className}`}
      variant='contained'
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || text}
      size={size}
      fullWidth={fullWidth}
    >
      {icon}
      {text}
    </Button>
  )
}
