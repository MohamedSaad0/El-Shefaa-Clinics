import { Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Sidebar from './Sidebar'
import Header from './Header'

// Maps URL paths to page title translation keys
const PAGE_TITLES: Record<string, string> = {
  '/':             'dashboard.title',
  '/campaigns':    'campaigns.title',
  '/patients':     'patients.title',
  '/appointments': 'appointments.title',
  '/records':      'records.title',
  '/invoices':     'invoices.title',
  '/invoices/new': 'invoices.addTitle',
  '/zakat':        'zatca.title',
  '/insurance':    'insuranceCompanies.title',
  '/reports':      'reports.title',
  '/staff':        'staff.title',
  '/settings':     'settings.title',
}

export default function AppLayout() {
  const { t, i18n } = useTranslation('translation')
  const location = useLocation()

  const titleKey =
    PAGE_TITLES[location.pathname] ??
    (location.pathname.startsWith('/invoices/claims/') ? 'invoices.title' : 'nav.dashboard')

  const pageTitle = location.pathname.startsWith('/invoices/accounts/')
    ? (i18n.language === 'ar' ? 'كشف حساب المريض' : 'Patient Account Statement')
    : t(titleKey)

  return (
    // flex-row-reverse makes the sidebar appear on the right in RTL.
    // In LTR mode (English), the sidebar will be on the left — which is fine for a clinic app.
    // We rely on the dir="rtl"/"ltr" on <html> to drive all text alignment automatically.
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />

      {/* Main content area fills the remaining space */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={pageTitle} />

        {/*
          main handles scroll behavior — flex-1 makes it fill the remaining column height,
          overflow-y-auto lets the content scroll when it's taller than the viewport.
          The inner div is the one that owns the padding, because padding on a flex child
          that also controls overflow can behave unexpectedly in some browsers.
        */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
