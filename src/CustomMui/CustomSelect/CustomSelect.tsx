import type { ReactNode } from 'react'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select, { type SelectChangeEvent } from '@mui/material/Select'
import { Tooltip } from '@mui/material'

import { capitalizeFirstLetter } from '../../services/util.service'

interface CustomSelectProps {
  label: string
  values: string[]
  extra?: string
  value: string
  onChange: (value: string) => void
  className?: string
  imgs?: { value: string; src?: string; icon?: ReactNode }[]
  tooltipTitle?: string
  valueLabels?: Record<string, string>
}

export function CustomSelect({
  label,
  values,
  value,
  extra,
  onChange,
  className = '',
  imgs,
  tooltipTitle,
  valueLabels,
}: CustomSelectProps) {
  function onSelectChange(event: SelectChangeEvent) {
    onChange(event.target.value)
  }

  function getImg(optionValue: string) {
    if (!imgs) return null

    const item = imgs.find((img) => img.value === optionValue)
    if (!item) return null

    if (item.src) {
      return (
        <img
          src={item.src}
          alt={optionValue}
          className='custom-select-img'
        />
      )
    }

    if (item.icon) {
      return <div className='custom-select-icon'>{item.icon}</div>
    }

    return null
  }

  const control = (
    <FormControl
      sx={{ m: 1, minWidth: 140 }}
      size='small'
      className={`custom-select ${className}`}
    >
      <InputLabel id={`${label}-select-label`}>{label}</InputLabel>
      <Select
        labelId={`${label}-select-label`}
        id={`${label}-select`}
        value={value}
        className={imgs ? 'with-imgs' : ''}
        label={label}
        onChange={onSelectChange}
        MenuProps={{
          PaperProps: {
            className: `${className} select-paper`.trim(),
          },
        }}
      >
        {values.map((optionValue) => (
          <MenuItem
            key={`${label}-${optionValue}-select`}
            value={optionValue}
          >
            {getImg(optionValue)}
            {valueLabels?.[optionValue] ?? capitalizeFirstLetter(optionValue)}
            {extra ? ` ${extra}` : ''}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )

  if (!tooltipTitle) return control

  return <Tooltip title={tooltipTitle}>{control}</Tooltip>
}
