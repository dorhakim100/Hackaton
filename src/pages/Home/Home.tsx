import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { CustomButton } from '../../CustomMui/CustomButton/CustomButton'
import { withSuspense } from '../../lib/withSuspense'
import { routes } from '../../assets/routes/routes'
import { HOME_NS } from './locals'

function HomeComponent() {
  const { t } = useTranslation(HOME_NS)

  return (
    <section className='home-container'>
      <div className='home-content'>
        <h2>{t('headline')}</h2>
        <p>{t('body')}</p>
        <div className='home-actions'>
          <Link to={routes.playground}>
            <CustomButton text={t('openPlayground')} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export const Home = withSuspense(HomeComponent)
