import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Typography from '@mui/material/Typography'

import { CustomButton } from '../../../CustomMui/CustomButton/CustomButton'
import { CustomToggle } from '../../../CustomMui/CustomToggle/CustomToggle'
import { withSuspense, type FallbackSize } from '../../../lib/withSuspense'
import { SUSPENSE_DEMO_NS } from './locals'

const SIZES: FallbackSize[] = ['s', 'm', 'l', 'xl']

function DemoPanelComponent() {
  const { t } = useTranslation(SUSPENSE_DEMO_NS)

  return (
    <div className='suspense-demo-panel-content'>
      <Typography variant='h6'>{t('panelTitle')}</Typography>
      <p>{t('panelBody')}</p>
    </div>
  )
}

const DemoPanel = withSuspense(DemoPanelComponent)

function SuspenseDemoComponent() {
  const { t } = useTranslation(SUSPENSE_DEMO_NS)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuspense, setIsSuspense] = useState(true)
  const [fallbackSize, setFallbackSize] = useState<FallbackSize>('m')

  function onFlashLoading() {
    setIsLoading(true)
    window.setTimeout(() => setIsLoading(false), 1500)
  }

  return (
    <section className='suspense-demo-container'>
      <Typography variant='h6'>{t('title')}</Typography>
      <p className='playground-hint'>{t('hint')}</p>

      <div className='suspense-demo-controls'>
        <CustomButton
          text={t('showLoading')}
          onClick={() => setIsLoading((prev) => !prev)}
        />
        <CustomButton
          text={t('enableSuspense')}
          onClick={() => setIsSuspense((prev) => !prev)}
        />
        <CustomButton
          text={t('reload')}
          onClick={onFlashLoading}
        />
        <CustomToggle
          value={fallbackSize}
          onChange={(value) => setFallbackSize(value as FallbackSize)}
          ariaLabel={t('size')}
          options={SIZES.map((size) => ({
            value: size,
            label: size.toUpperCase(),
          }))}
        />
      </div>

      <div className='suspense-demo-status'>
        <span>isLoading: {String(isLoading)}</span>
        <span>isSuspense: {String(isSuspense)}</span>
        <span>fallbackSize: {fallbackSize}</span>
      </div>

      {/* Stable chrome outside withSuspense so theme transition stays aligned while loading */}
      <div className='suspense-demo-panel'>
        <DemoPanel
          isLoading={isLoading}
          isSuspense={isSuspense}
          fallbackSize={fallbackSize}
        />
      </div>
    </section>
  )
}

export const SuspenseDemo = withSuspense(SuspenseDemoComponent)
