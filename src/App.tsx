import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'

import Layout from './components/Layout'
import Company from './pages/Company'
import Home from './pages/Home'
import Learn from './pages/Learn'
import { Privacy, Terms } from './pages/Legal'
import Platform from './pages/Platform'
import Pricing from './pages/Pricing'
import Product from './pages/Product'
import Signin from './pages/Signin'
import Support from './pages/Support'

const TITLES: Record<string, string> = {
  '/': 'Propsell · Turn WhatsApp groups into matched deals',
  '/product': 'Product · Propsell',
  '/learn': 'Learn · Propsell',
  '/platform': 'Platform · Propsell',
  '/pricing': 'Pricing · Propsell',
  '/support': 'Support · Propsell',
  '/company': 'Company · Propsell',
  '/privacy': 'Privacy Policy · Propsell',
  '/terms': 'Terms of Service · Propsell',
  '/signin': 'Sign in · Propsell',
}

function RouteTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Propsell'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteTitle />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/support" element={<Support />} />
          <Route path="/company" element={<Company />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/contact" element={<Navigate to="/support" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
