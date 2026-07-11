import { LinearProgress, Typography } from '@mui/material'

interface CustomLinearProgressProps {
  value: number
  color?: string
  currentValue?: string
  goalValue?: string
  header?: string
  unit?: string
}

export function CustomLinearProgress({
  value,
  color = 'var(--primary-color)',
  currentValue,
  goalValue,
  header,
  unit = '',
}: CustomLinearProgressProps) {
  const clamped = value > 100 ? 100 : value < 0 ? 0 : value

  return (
    <div className='linear-progress-container'>
      {header && (
        <div className='header-container'>
          <Typography
            variant='body1'
            className='bold-header'
          >
            {header}
          </Typography>
        </div>
      )}

      {currentValue !== undefined && goalValue !== undefined && (
        <div className='values-container'>
          <span>{currentValue}</span>
          <span>/</span>
          <span>
            {goalValue}
            {unit}
          </span>
        </div>
      )}

      <LinearProgress
        variant='determinate'
        className='custom-linear-progress'
        value={clamped}
        sx={{
          height: 8,
          borderRadius: 4,
          backgroundColor: 'lightgray',
          '& .MuiLinearProgress-bar': {
            backgroundColor: color,
          },
        }}
      />
    </div>
  )
}
