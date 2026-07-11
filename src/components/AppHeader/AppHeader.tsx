import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { RootState } from '../../store/store'
import { setPrefs } from '../../store/actions/system.actions'
import { CustomButton } from '../../CustomMui/CustomButton/CustomButton'
import i18n, { type AppLang } from '../../i18n'
import { withSuspense } from '../../lib/withSuspense'
import { routes } from '../../assets/routes/routes'
import { APP_HEADER_NS } from './locals'

function AppHeaderComponent() {
  const { t } = useTranslation(APP_HEADER_NS)
  const prefs = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs,
  )

  function onToggleDarkMode() {
    setPrefs({ ...prefs, isDarkMode: !prefs.isDarkMode })
  }

  function onToggleLanguage() {
    const next: AppLang = i18n.language === 'heb' ? 'eng' : 'heb'
    void i18n.changeLanguage(next)
  }

  const isHeb = i18n.language === 'heb'

  return (
    <header className='app-header-container'>
      <div className='app-header-content'>
        <h1 className='app-title'>{t('title')}</h1>
        <div className='app-header-actions'>
          <Link
            className='app-header-link'
            to={routes.playground}
          >
            {t('playground')}
          </Link>
          <CustomButton
            text={isHeb ? t('langEng') : t('langHeb')}
            onClick={onToggleLanguage}
            ariaLabel={t('language')}
          />
          <CustomButton
            text={prefs.isDarkMode ? t('light') : t('dark')}
            onClick={onToggleDarkMode}
            ariaLabel={t('toggleDarkMode')}
          />
        </div>
      </div>
    </header>
  )
}

export const AppHeader = withSuspense(AppHeaderComponent)
