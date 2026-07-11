import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Typography from '@mui/material/Typography'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import ViewListIcon from '@mui/icons-material/ViewList'
import GridViewIcon from '@mui/icons-material/GridView'

import { routes } from '../../assets/routes/routes'
import { withSuspense } from '../../lib/withSuspense'
import { CustomButton } from '../../CustomMui/CustomButton/CustomButton'
import { Spinner } from '../../CustomMui/Spinner/Spinner'
import { CustomOptionsMenu } from '../../CustomMui/CustomOptionsMenu/CustomOptionsMenu'
import { CustomAccordion } from '../../CustomMui/CustomAccordion/CustomAccordion'
import { CustomAlertDialog } from '../../CustomMui/CustomAlertDialog/CustomAlertDialog'
import { CustomInput } from '../../CustomMui/CustomInput/CustomInput'
import { CustomLinearProgress } from '../../CustomMui/CustomLinearProgress/CustomLinearProgress'
import { CustomSelect } from '../../CustomMui/CustomSelect/CustomSelect'
import { CustomSkeleton } from '../../CustomMui/CustomSkeleton/CustomSkeleton'
import { CustomStepper } from '../../CustomMui/CustomStepper/CustomStepper'
import { CustomToggle } from '../../CustomMui/CustomToggle/CustomToggle'
import { loadingDone, loadingStart } from '../../store/actions/system.actions'
import { SuspenseDemo } from './SuspenseDemo/SuspenseDemo'
import { PLAYGROUND_NS } from './locals'

type Step = 'details' | 'review' | 'done'

function PlaygroundComponent() {
  const { t } = useTranslation(PLAYGROUND_NS)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [selectValue, setSelectValue] = useState('apple')
  const [toggleValue, setToggleValue] = useState('list')
  const [activeStage, setActiveStage] = useState<Step>('details')
  const [menuMsg, setMenuMsg] = useState('')

  const stages = useMemo(() => ['details', 'review', 'done'] as Step[], [])

  function onSimulateLoading() {
    loadingStart()
    window.setTimeout(() => loadingDone(), 1500)
  }

  return (
    <section className='playground-container'>
      <div className='playground-header'>
        <div>
          <Typography variant='h4'>{t('title')}</Typography>
          <p className='playground-hint'>{t('subtitle')}</p>
        </div>
        <Link
          className='playground-back'
          to={routes.home}
        >
          {t('backHome')}
        </Link>
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionSuspense')}</Typography>
        <SuspenseDemo />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionButton')}</Typography>
        <div className='playground-row'>
          <CustomButton text='Primary' />
          <CustomButton
            text='Disabled'
            disabled
          />
          <CustomButton
            isIcon
            icon={<MoreVertIcon />}
            ariaLabel='icon button'
          />
        </div>
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionSpinner')}</Typography>
        <div className='playground-row'>
          <Spinner size='s' />
          <Spinner size='m' />
          <Spinner size='l' />
          <Spinner size='xl' />
        </div>
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionOptions')}</Typography>
        <div className='playground-row'>
          <CustomOptionsMenu
            tooltipTitle={t('menuTrigger')}
            triggerElement={
              <CustomButton
                isIcon
                icon={<MoreVertIcon />}
                ariaLabel={t('menuTrigger')}
              />
            }
            options={[
              {
                title: t('menuEdit'),
                icon: <EditOutlinedIcon fontSize='small' />,
                onClick: () => setMenuMsg(t('menuEdit')),
              },
              {
                title: t('menuDelete'),
                icon: <DeleteOutlineIcon fontSize='small' />,
                onClick: () => setMenuMsg(t('menuDelete')),
              },
            ]}
          />
          {menuMsg && <span className='playground-hint'>{menuMsg}</span>}
        </div>
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionAccordion')}</Typography>
        <CustomAccordion
          title={t('accordionTitle')}
          cmp={<p>{t('accordionBody')}</p>}
          defaultExpanded
        />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionDialog')}</Typography>
        <div className='playground-row'>
          <CustomButton
            text={t('openDialog')}
            onClick={() => setDialogOpen(true)}
          />
        </div>
        <CustomAlertDialog
          open={dialogOpen}
          title={t('dialogTitle')}
          onClose={() => setDialogOpen(false)}
        >
          <p>{t('dialogBody')}</p>
          <div className='buttons-container flex gap'>
            <CustomButton
              text={t('close')}
              onClick={() => setDialogOpen(false)}
            />
            <CustomButton
              text={t('simulateLoading')}
              onClick={onSimulateLoading}
            />
          </div>
        </CustomAlertDialog>
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionInput')}</Typography>
        <CustomInput
          value={inputValue}
          onChange={setInputValue}
          placeholder={t('inputPlaceholder')}
          isRemoveIcon
          clearLabel={t('clear')}
        />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionProgress')}</Typography>
        <CustomLinearProgress
          header={t('progressHeader')}
          value={72}
          currentValue='72'
          goalValue='100'
          unit='%'
        />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionSelect')}</Typography>
        <CustomSelect
          label={t('selectLabel')}
          values={['apple', 'banana', 'cherry']}
          value={selectValue}
          onChange={setSelectValue}
          valueLabels={{
            apple: 'Apple',
            banana: 'Banana',
            cherry: 'Cherry',
          }}
        />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionSkeleton')}</Typography>
        <CustomSkeleton
          variant='rounded'
          height={48}
        />
        <CustomSkeleton
          variant='text'
          width='60%'
        />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionToggle')}</Typography>
        <CustomToggle
          value={toggleValue}
          onChange={setToggleValue}
          options={[
            {
              value: 'list',
              label: t('toggleA'),
              icon: <ViewListIcon fontSize='small' />,
            },
            {
              value: 'grid',
              label: t('toggleB'),
              icon: <GridViewIcon fontSize='small' />,
            },
          ]}
        />
      </div>

      <div className='playground-section'>
        <Typography variant='h5'>{t('sectionStepper')}</Typography>
        <CustomStepper
          stages={stages}
          activeStage={activeStage}
          onStageChange={(stage) => setActiveStage(stage)}
          title={t('stepTitle')}
          stagesTitles={[t('stepOne'), t('stepTwo'), t('stepThree')]}
          finishText={t('finish')}
          onFinish={() => setActiveStage('details')}
          renderStage={(stage) => (
            <div className='playground-step-body'>
              <Typography>{stage}</Typography>
            </div>
          )}
        />
      </div>
    </section>
  )
}

export const Playground = withSuspense(PlaygroundComponent)
