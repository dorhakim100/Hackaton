import { useRef, type ReactNode } from 'react'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import { IconButton, Tooltip } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useSelector } from 'react-redux'

import type { RootState } from '../../store/store'

interface CustomInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  startIconFn?: () => ReactNode
  endIconFn?: () => ReactNode
  autoFocus?: boolean
  size?: 'small' | 'medium'
  className?: string
  isRemoveIcon?: boolean
  clearLabel?: string
  onBlur?: () => void
}

export function CustomInput({
  value,
  onChange,
  placeholder,
  startIconFn,
  endIconFn,
  autoFocus = false,
  size = 'medium',
  className = '',
  isRemoveIcon,
  clearLabel = 'Clear',
  onBlur,
}: CustomInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const prefs = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs,
  )

  return (
    <TextField
      onBlur={onBlur}
      fullWidth
      size={size}
      inputRef={inputRef}
      autoFocus={autoFocus}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`custom-input ${className} ${
        prefs.isDarkMode ? 'dark-mode' : ''
      }`}
      InputProps={{
        startAdornment: startIconFn ? (
          <InputAdornment position='start'>{startIconFn()}</InputAdornment>
        ) : undefined,
        endAdornment: endIconFn ? (
          <InputAdornment position='end'>{endIconFn()}</InputAdornment>
        ) : isRemoveIcon ? (
          <Tooltip title={clearLabel}>
            <InputAdornment position='end'>
              <IconButton
                aria-label={clearLabel}
                onClick={() => onChange('')}
              >
                <CloseIcon />
              </IconButton>
            </InputAdornment>
          </Tooltip>
        ) : undefined,
      }}
    />
  )
}
