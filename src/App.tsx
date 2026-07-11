import { Route, Routes } from 'react-router-dom'

import { routes } from './assets/routes/routes'
import { AppHeader } from './components/AppHeader/AppHeader'
import { Home } from './pages/Home/Home'
import { Playground } from './pages/Playground/Playground'

export default function App() {
  return (
    <div className='app-container'>
      <AppHeader />
      <main className='page-container'>
        <Routes>
          <Route
            path={routes.home}
            element={<Home />}
          />
          <Route
            path={routes.playground}
            element={<Playground />}
          />
        </Routes>
      </main>
    </div>
  )
}
