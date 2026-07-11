import type { ReactNode } from 'react'
import DialogTitle from '@mui/material/DialogTitle'
import Dialog from '@mui/material/Dialog'
import { LinearProgress } from '@mui/material'
import { useSelector } from 'react-redux'

import { RootState } from '../../store/store'

export interface CustomAlertDialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  className?: string
  showLoadingBar?: boolean
}

export function CustomAlertDialog({
  onClose,
  open,
  children,
  title,
  className = '',
  showLoadingBar,
}: CustomAlertDialogProps) {
  const isLoading = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.isLoading,
  )
  const shouldShowLoading =
    showLoadingBar !== undefined ? showLoadingBar : isLoading

  return (
    <Dialog
      onClose={onClose}
      open={open}
      PaperProps={{
        className: `custom-alert-dialog-paper ${className}`,
      }}
      sx={{
        '& .MuiPaper-root': {
          padding: '1rem',
          display: 'grid',
          gridTemplateRows: 'auto 1fr auto',
        },
        '& h2': {
          padding: '1rem 0',
          fontSize: '1.5rem',
          fontWeight: 600,
        },
      }}
    >
      <DialogTitle>{title}</DialogTitle>
      <div className='dialog-content'>{children}</div>
      {shouldShowLoading && (
        <div className='loading-bar-container'>
          <LinearProgress />
        </div>
      )}
    </Dialog>
  )
}
