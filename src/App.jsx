import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { FleetProvider } from './context/FleetContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import GaragePage from './pages/GaragePage'
import CarDetailPage from './pages/CarDetailPage'
import TimelinePage from './pages/TimelinePage'

export default function App() {
  return (
    <BrowserRouter>
      <FleetProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/garage" element={<GaragePage />} />
            <Route path="/garage/:slug" element={<CarDetailPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
          </Route>
        </Routes>
      </FleetProvider>
    </BrowserRouter>
  )
}
