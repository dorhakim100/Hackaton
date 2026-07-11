import { useId, useMemo, type ReactNode, type SyntheticEvent } from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Typography from '@mui/material/Typography'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

export interface CustomAccordionProps {
  title: ReactNode
  cmp: ReactNode
  className?: string
  defaultExpanded?: boolean
  expanded?: boolean
  onChange?: (event: SyntheticEvent, isExpanded: boolean) => void
  disableGutters?: boolean
  square?: boolean
  icon?: ReactNode
}

export function CustomAccordion({
  title,
  cmp,
  className = '',
  defaultExpanded,
  expanded,
  onChange,
  disableGutters,
  square,
  icon,
}: CustomAccordionProps) {
  const summaryId = useId()

  const isControlled =
    typeof expanded === 'boolean' && typeof onChange === 'function'

  const accordionProps = useMemo(() => {
    if (isControlled) {
      return {
        expanded: expanded as boolean,
        onChange: onChange as (
          event: SyntheticEvent,
          isExpanded: boolean,
        ) => void,
      }
    }
    if (defaultExpanded !== undefined) {
      return { defaultExpanded }
    }
    return {}
  }, [isControlled, expanded, onChange, defaultExpanded])

  return (
    <div className={`custom-accordion ${className}`}>
      <Accordion
        disableGutters={disableGutters}
        square={square}
        {...accordionProps}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${summaryId}-content`}
          id={`${summaryId}-header`}
        >
          {icon && <span className='accordion-icon'>{icon}</span>}
          {typeof title === 'string' ? (
            <Typography className='bold-header'>{title}</Typography>
          ) : (
            title
          )}
        </AccordionSummary>
        <AccordionDetails>
          <div className='accordion-content'>{cmp}</div>
        </AccordionDetails>
      </Accordion>
    </div>
  )
}
