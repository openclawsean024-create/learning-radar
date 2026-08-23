import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import SessionsPage from './pages/SessionsPage'
import FeedbackPage from './pages/FeedbackPage'
import ConsultPage from './pages/ConsultPage'
import NotificationsPage from './pages/NotificationsPage'
import './lib/bootstrap'
export default function App() {
  return <Layout>
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/sessions" element={<SessionsPage />} />
      <Route path="/feedback" element={<FeedbackPage />} />
      <Route path="/consult" element={<ConsultPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
    </Routes>
  </Layout>
}
