import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import { Provider } from 'react-redux'
import { CssVarsProvider } from '@mui/material/styles'

import { store } from './store/store'
import App from './App'

import './i18n'
import './assets/styles/main.scss'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <Router>
        <CssVarsProvider>
          <App />
        </CssVarsProvider>
      </Router>
    </Provider>
  </StrictMode>,
)
