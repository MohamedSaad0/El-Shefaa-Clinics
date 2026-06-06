import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/dashboard/DashboardPage'
import CampaignsPage from './pages/campaigns/CampaignsPage'
import PatientsPage from './pages/patients/PatientsPage'
import AppointmentsPage from './pages/appointments/AppointmentsPage'
import MedicalRecordsPage from './pages/records/MedicalRecordsPage'
import InvoicesPage from './pages/invoices/InvoicesPage'
import ZakatPage from './pages/zakat/ZakatPage'
import InsuranceCompaniesPage from './pages/insurance/InsuranceCompaniesPage'
import ReportsPage from './pages/reports/ReportsPage'
import StaffPage from './pages/staff/StaffPage'
import SettingsPage from './pages/settings/SettingsPage'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route
            index
            element={
              <ErrorBoundary>
                <DashboardPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="campaigns"
            element={
              <ErrorBoundary>
                <CampaignsPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="patients"
            element={
              <ErrorBoundary>
                <PatientsPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="appointments"
            element={
              <ErrorBoundary>
                <AppointmentsPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="records"
            element={
              <ErrorBoundary>
                <MedicalRecordsPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="invoices"
            element={
              <ErrorBoundary>
                <InvoicesPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="zakat"
            element={
              <ErrorBoundary>
                <ZakatPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="insurance"
            element={
              <ErrorBoundary>
                <InsuranceCompaniesPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="reports"
            element={
              <ErrorBoundary>
                <ReportsPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="staff"
            element={
              <ErrorBoundary>
                <StaffPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="settings"
            element={
              <ErrorBoundary>
                <SettingsPage />
              </ErrorBoundary>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
