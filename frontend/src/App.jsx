import { Navigate, Route, Routes } from 'react-router-dom'
import AnalyticsViewPage from './pages/AnalyticsViewPage.jsx'
import BlogIndexPage from './pages/BlogIndexPage.jsx'
import DashboardAppPage from './pages/DashboardAppPage.jsx'
import DashboardOverviewPage from './pages/DashboardOverviewPage.jsx'
import HowItWorksPage from './pages/HowItWorksPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import PricingPage from './pages/PricingPage.jsx'
import SdkGuidePage from './pages/SdkGuidePage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/dashboard" element={<DashboardOverviewPage />} />
      <Route path="/dashboard-app" element={<DashboardAppPage />} />
      <Route path="/analytics" element={<AnalyticsViewPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/blog" element={<BlogIndexPage />} />
      <Route path="/sdk-guide" element={<SdkGuidePage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/docs" element={<Navigate to="/how-it-works" replace />} />
      <Route path="/support" element={<Navigate to="/404" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
