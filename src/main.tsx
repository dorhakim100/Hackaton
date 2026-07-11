import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ThemeProvider } from '@mui/material/styles'

import { store } from './store/store'
import { appTheme } from './theme/appTheme'
import { ThemeModeSync } from './components/ThemeModeSync/ThemeModeSync'
import App from './App'

import './i18n'
import './assets/styles/main.scss'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider
        theme={appTheme}
        defaultMode='light'
        modeStorageKey='hackaton-mui-mode'
        disableTransitionOnChange
      >
        <ThemeModeSync />
        <Router>
          <App />
        </Router>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
