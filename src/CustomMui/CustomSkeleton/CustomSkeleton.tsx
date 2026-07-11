import { Skeleton, type SkeletonProps } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { useSelector } from 'react-redux'

import { RootState } from '../../store/store'

interface CustomSkeletonProps extends SkeletonProps {
  isDarkMode?: boolean
}

export function CustomSkeleton({
  isDarkMode,
  sx,
  ...rest
}: CustomSkeletonProps) {
  const prefs = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs,
  )
  const dark = isDarkMode ?? prefs.isDarkMode

  const baseColor = dark ? alpha('#ffffff', 0.12) : alpha('#000000', 0.06)
  const shimmerColor = dark ? alpha('#ffffff', 0.2) : alpha('#000000', 0.12)

  const themeSx = {
    bgcolor: baseColor,
    '&::after': {
      background: `linear-gradient(90deg, transparent, ${shimmerColor}, transparent)`,
    },
  }

  const mergedSx = Array.isArray(sx) ? [themeSx, ...sx] : [themeSx, sx]

  return (
    <Skeleton
      className='custom-skeleton'
      sx={mergedSx}
      {...rest}
    />
  )
}
