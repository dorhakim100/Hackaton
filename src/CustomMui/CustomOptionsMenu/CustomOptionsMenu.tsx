import { useState, type MouseEvent, type ReactNode } from 'react'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { Tooltip } from '@mui/material'
import { styled, alpha } from '@mui/material/styles'
import type { MenuProps } from '@mui/material/Menu'
import { useSelector } from 'react-redux'

import { DropdownOption } from '../../types/DropdownOption'
import { RootState } from '../../store/store'

interface CustomOptionsMenuProps {
  options: DropdownOption[]
  triggerElement: ReactNode
  className?: string
  tooltipTitle?: string
}

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'right',
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiPaper-root': {
    outline: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color: 'rgb(55, 65, 81)',
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0',
    },
    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
        ...theme.applyStyles('dark', {
          color: 'inherit',
        }),
      },
      '&:active': {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity,
        ),
      },
    },
    ...theme.applyStyles('dark', {
      color: theme.palette.grey[300],
    }),
  },
}))

export function CustomOptionsMenu({
  options,
  triggerElement,
  className = '',
  tooltipTitle,
}: CustomOptionsMenuProps) {
  const prefs = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs,
  )
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)

  function onOpen(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation()
    event.preventDefault()
    if (open) return
    setAnchorEl(event.currentTarget)
  }

  function onClose() {
    setAnchorEl(null)
  }

  const trigger = (
    <div
      className='options-menu-trigger'
      onClick={onOpen}
    >
      {triggerElement}
    </div>
  )

  return (
    <div className={`custom-options-menu-container ${className}`}>
      {tooltipTitle ? (
        <Tooltip title={tooltipTitle}>{trigger}</Tooltip>
      ) : (
        trigger
      )}
      <StyledMenu
        className={`${prefs.isDarkMode ? 'dark-mode' : ''} options-menu`}
        id='options-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={onClose}
        slotProps={{
          paper: {
            className: `${prefs.isDarkMode ? 'dark-mode' : ''} options-menu-paper`,
          },
          list: {
            'aria-labelledby': 'options-menu-trigger',
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option.title}
            className={`${prefs.isDarkMode ? 'dark-mode' : ''} option-menu-item`}
            onClick={(ev) => {
              ev.stopPropagation()
              option.onClick()
              onClose()
            }}
          >
            <span className='option-menu-item-title'>{option.title}</span>
            {option.icon && (
              <span className='option-menu-item-icon'>{option.icon}</span>
            )}
          </MenuItem>
        ))}
      </StyledMenu>
    </div>
  )
}
