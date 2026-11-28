import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import ProfilePage from './pages/ProfilePage'
import ScholarshipFinder from './pages/ScholarshipFinder'
import EligibilityChecker from './pages/EligibilityChecker'
import ApplicationTracker from './pages/ApplicationTracker'
import DocumentChecklist from './pages/DocumentChecklist'
import DashboardLayout from './components/DashboardLayout'
import Toast from './components/Toast'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="finder" element={<ScholarshipFinder />} />
          <Route path="eligibility" element={<EligibilityChecker />} />
          <Route path="tracker" element={<ApplicationTracker />} />
          <Route path="documents" element={<DocumentChecklist />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  )
}
