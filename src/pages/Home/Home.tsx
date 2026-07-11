import { useTranslation } from 'react-i18next'

import { CustomButton } from '../../CustomMui/CustomButton/CustomButton'
import { withSuspense } from '../../lib/withSuspense'
import { HOME_NS } from './locals'

function HomeComponent() {
  const { t } = useTranslation(HOME_NS)

  function onGetStarted() {
    console.log('ready for hackathon day')
  }

  return (
    <section className='home-container'>
      <div className='home-content'>
        <h2>{t('headline')}</h2>
        <p>{t('body')}</p>
        <CustomButton
          text={t('getStarted')}
          onClick={onGetStarted}
        />
      </div>
    </section>
  )
}

export const Home = withSuspense(HomeComponent)
