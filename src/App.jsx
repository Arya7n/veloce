import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import GaragePage from './pages/GaragePage'
import CarDetailPage from './pages/CarDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/garage" element={<GaragePage />} />
        <Route path="/garage/:slug" element={<CarDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}
