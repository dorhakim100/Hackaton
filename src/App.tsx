import { Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'

import { RootState } from './store/store'
import { routes } from './assets/routes/routes'
import { AppHeader } from './components/AppHeader/AppHeader'
import { Home } from './pages/Home/Home'

export default function App() {
  const prefs = useSelector(
    (stateSelector: RootState) => stateSelector.systemModule.prefs,
  )

  const [isSuspense, setIsSuspense] = useState(true)

  useEffect(() => {
    console.log('isSuspense', isSuspense)
    const timeout = setTimeout(() => {
      setIsSuspense(false)
    }, 1500)
    return () => clearTimeout(timeout)
  }, [isSuspense])

  return (
    <div className={`app-container ${prefs.isDarkMode ? 'dark-mode' : ''}`}>
      <AppHeader
        isSuspense={isSuspense}
        setIsSuspense={setIsSuspense}
      />
      <main className='page-container'>
        <Routes>
          <Route
            path={routes.home}
            element={<Home isLoading={isSuspense} />}
          />
        </Routes>
      </main>
    </div>
  )
}
