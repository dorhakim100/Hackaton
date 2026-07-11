import type { ReactNode } from 'react'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import ToggleButton from '@mui/material/ToggleButton'
import Badge from '@mui/material/Badge'
import { useSelector } from 'react-redux'

import { RootState } from '../../store/store'

export interface ToggleOption {
  value: string
  label: string
  ariaLabel?: string
  icon?: ReactNode
  badgeIcon?: ReactNode
  getDisabled?: () => boolean
}

interface CustomToggleProps {
  value: string
  options: ToggleOption[]
  onChange: (newValue: string) => void
  exclusive?: boolean
  className?: string
  ariaLabel?: string
  isBadge?: boolean
  isReversedIcon?: boolean
}

export function CustomToggle({
  value,
  options,
  onChange,
  exclusive = true,
  className = '',
  ariaLabel = 'toggle-group',
  isBadge = false,
  isReversedIcon = false,
}: CustomToggleProps) {
  const prefs = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs,
  )

  return (
    <ToggleButtonGroup
      value={value}
      exclusive={exclusive}
      onChange={(_, newValue) => {
        if (newValue !== null) onChange(newValue)
      }}
      aria-label={ariaLabel}
      className={`custom-toggle no-scroll ${className} ${
        prefs.isDarkMode ? 'dark-mode' : ''
      }`}
    >
      {options.map((opt) => (
        <ToggleButton
          key={opt.value}
          value={opt.value}
          aria-label={opt.ariaLabel || opt.value}
          disabled={opt.getDisabled?.() || false}
        >
          {isBadge && opt.badgeIcon && (
            <Badge
              badgeContent={opt.badgeIcon}
              className='toggle-badge'
            />
          )}
          {!isReversedIcon && opt.icon}
          {opt.label}
          {isReversedIcon && opt.icon}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
