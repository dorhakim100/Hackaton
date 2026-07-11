import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ThemeProvider } from '@mui/material/styles'

import { store } from './store/store'
import { appTheme } from './theme/appTheme'
import { getPrefs } from './services/system/system.service'
import { ThemeModeSync } from './components/ThemeModeSync/ThemeModeSync'
import App from './App'

import './i18n'
import './assets/styles/main.scss'

const initialPrefs = getPrefs()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider
        theme={appTheme}
        defaultMode={initialPrefs.isDarkMode ? 'dark' : 'light'}
        storageManager={null}
      >
        <ThemeModeSync />
        <Router>
          <App />
        </Router>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
