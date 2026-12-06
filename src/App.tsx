import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'

import Contact from './pages/Contact'
import Landing from './pages/Landing'
import { Privacy, Terms } from './pages/Legal'

function RouteTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'PropSell — Turn WhatsApp groups into matched deals',
      '/privacy': 'Privacy Policy · PropSell',
      '/terms': 'Terms of Service · PropSell',
      '/contact': 'Contact · PropSell',
    }
    document.title = titles[pathname] ?? 'PropSell'
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteTitle />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
