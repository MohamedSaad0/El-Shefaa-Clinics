import { useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Appointment, AppointmentStatus } from './mockData'
import AppointmentStatusBadge from './AppointmentStatusBadge'

interface AppointmentsTableProps {
  appointments: Appointment[]
  onAddAppointment: () => void
}

// The "All" tab shows every appointment; other tabs filter by status.
// Cancelled appointments only appear under "All" — no dedicated cancelled tab.
type AppointmentTab = 'all' | 'confirmed' | 'upcoming' | 'waiting'

export default function AppointmentsTable({ appointments, onAddAppointment }: AppointmentsTableProps) {
  const { t } = useTranslation('translation')
  const [activeTab, setActiveTab] = useState<AppointmentTab>('all')

  // Counts computed from the full appointments list, not the filtered view.
  // This shows how many exist in each category regardless of the active tab.
  const tabs: { id: AppointmentTab; labelKey: string; count?: number }[] = [
    { id: 'all',       labelKey: 'appointments.tabs.all' },
    { id: 'confirmed', labelKey: 'appointments.tabs.confirmed', count: appointments.filter((a) => a.status === 'confirmed').length },
    { id: 'upcoming',  labelKey: 'appointments.tabs.upcoming',  count: appointments.filter((a) => a.status === 'upcoming').length },
    { id: 'waiting',   labelKey: 'appointments.tabs.waiting',   count: appointments.filter((a) => a.status === 'waiting').length },
  ]

  const filtered: Appointment[] =
    activeTab === 'all'
      ? appointments
      : appointments.filter((a) => a.status === (activeTab as AppointmentStatus))

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Panel header: title (FIRST = right in RTL) | Add button (LAST = left in RTL) */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-800 text-start">
          {t('appointments.panelTitle')}
        </h2>
        <button
          onClick={onAddAppointment}
          className="flex items-center gap-2 bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <CalendarPlus size={16} />
          {t('appointments.addAppointment')}
        </button>
      </div>

      {/* Tab bar — same pattern as CampaignsPage */}
      <div className="border-b border-gray-200 px-6">
        <div role="tablist" className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-b-2 border-brand text-brand'
                  : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'
              }`}
            >
              {t(tab.labelKey)}
              {/* Count badge — ms-1.5 = margin-start (logical), puts badge to left of label in RTL */}
              {tab.count !== undefined && (
                <span className="ms-1.5 bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded-full font-normal">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-gray-500 text-xs">
            {/* JSX column order = RTL display order (first = rightmost) */}
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.time')}</th>
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.patient')}</th>
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.doctor')}</th>
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.specialty')}</th>
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.visitType')}</th>
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.status')}</th>
            <th className="px-6 py-3 text-start font-medium">{t('appointments.table.detailsBtn')}</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((appt) => (
            <tr
              key={appt.id}
              className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
            >
              {/* dir="ltr" keeps "9:00ص" reading as digits-then-suffix, not suffix-then-digits */}
              <td className="px-6 py-4 text-start text-gray-600 whitespace-nowrap font-mono" dir="ltr">
                {appt.time}
              </td>

              <td className="px-6 py-4 text-start font-medium text-gray-800">
                {appt.patientName}
              </td>

              <td className="px-6 py-4 text-start text-gray-600">
                {appt.doctorName}
              </td>

              <td className="px-6 py-4 text-start">
                <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap">
                  {appt.specialty}
                </span>
              </td>

              <td className="px-6 py-4 text-start text-gray-600">
                {appt.visitType === 'first'
                  ? t('appointments.modal.visitTypeFirst')
                  : t('appointments.modal.visitTypeFollowup')}
              </td>

              <td className="px-6 py-4 text-start">
                <AppointmentStatusBadge status={appt.status} />
              </td>

              <td className="px-6 py-4 text-start">
                <button className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                  {t('appointments.table.detailsBtn')}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
