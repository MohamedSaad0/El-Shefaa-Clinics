import { Search, UserPlus, Eye, CalendarPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Patient, PatientSpecialty, PatientStatus } from './mockData'
import PatientStatusBadge from './PatientStatusBadge'

interface PatientsTableProps {
  patients: Patient[]
  search: string
  onSearchChange: (value: string) => void
  specialtyFilter: PatientSpecialty | 'all'
  onSpecialtyFilterChange: (value: PatientSpecialty | 'all') => void
  statusFilter: PatientStatus | 'all'
  onStatusFilterChange: (value: PatientStatus | 'all') => void
  onAddPatient: () => void
}

const SELECT_CLASS =
  'border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-gray-700'

export default function PatientsTable({
  patients,
  search,
  onSearchChange,
  specialtyFilter,
  onSpecialtyFilterChange,
  statusFilter,
  onStatusFilterChange,
  onAddPatient,
}: PatientsTableProps) {
  const { t } = useTranslation('translation')

  // Controls row JSX order determines RTL display order (first child = rightmost in RTL):
  // status-dropdown → specialty-dropdown → search(flex-1) → add-button
  return (
    <div className="space-y-4">
      {/* Controls row */}
      <div className="flex items-center gap-3">
        <select
          className={SELECT_CLASS}
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as PatientStatus | 'all')}
        >
          <option value="all">{t('patients.table.allStatuses')}</option>
          <option value="active">{t('patients.status.active')}</option>
          <option value="followup">{t('patients.status.followup')}</option>
          <option value="chronic">{t('patients.status.chronic')}</option>
        </select>

        <select
          className={SELECT_CLASS}
          value={specialtyFilter}
          onChange={(e) => onSpecialtyFilterChange(e.target.value as PatientSpecialty | 'all')}
        >
          <option value="all">{t('patients.table.allSpecialties')}</option>
          <option value="cardiology">{t('patients.specialty.cardiology')}</option>
          <option value="pulmonology">{t('patients.specialty.pulmonology')}</option>
          <option value="gastroenterology">{t('patients.specialty.gastroenterology')}</option>
          <option value="nephrology">{t('patients.specialty.nephrology')}</option>
          <option value="internal">{t('patients.specialty.internal')}</option>
          <option value="neurology">{t('patients.specialty.neurology')}</option>
          <option value="pediatrics">{t('patients.specialty.pediatrics')}</option>
        </select>

        {/* Search — flex-1 fills the remaining space between dropdowns and the button */}
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('patients.table.searchPlaceholder')}
            className="border border-gray-200 rounded-lg ps-10 pe-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-green-200 bg-white"
          />
          {/* ps-10 = padding-start (right side in RTL), icon positioned at start */}
          <Search size={16} className="absolute top-2.5 start-3 text-gray-400" />
        </div>

        <button
          onClick={onAddPatient}
          className="flex items-center gap-2 bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <UserPlus size={16} />
          {t('patients.addPatient')}
        </button>
      </div>

      {/* Table card */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800 text-start">{t('patients.table.title')}</h2>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500 text-xs">
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.fileNumber')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.patientName')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.nationalId')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.age')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.gender')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.specialty')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.lastVisit')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.insurance')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.status')}</th>
              <th className="px-6 py-3 text-start font-medium">{t('patients.table.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-6 py-12 text-center text-gray-400 text-sm">
                  {t('patients.table.noPatients')}
                </td>
              </tr>
            ) : (
              patients.map((patient) => (
                <tr
                  key={patient.id}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  {/* File number: mono font makes the code easier to scan */}
                  <td className="px-6 py-4 text-start">
                    <span className="font-mono text-xs text-gray-500">{patient.id}</span>
                  </td>

                  <td className="px-6 py-4 text-start font-medium text-gray-800">
                    {patient.firstName} {patient.familyName}
                  </td>

                  {/* dir="ltr" keeps numeric ID digits flowing left-to-right even in RTL page */}
                  <td className="px-6 py-4 text-start text-gray-600" dir="ltr">
                    {patient.nationalId}
                  </td>

                  <td className="px-6 py-4 text-start text-gray-600">{patient.age}</td>

                  <td className="px-6 py-4 text-start text-gray-600">
                    {t(`patients.gender.${patient.gender}`)}
                  </td>

                  {/* Specialty shown as a colored pill badge */}
                  <td className="px-6 py-4 text-start">
                    <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap">
                      {t(`patients.specialty.${patient.specialty}`)}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-start text-gray-600 whitespace-nowrap">
                    {patient.lastVisit}
                  </td>

                  <td className="px-6 py-4 text-start text-gray-600">{patient.insurance}</td>

                  <td className="px-6 py-4 text-start">
                    <PatientStatusBadge status={patient.status} />
                  </td>

                  <td className="px-6 py-4 text-start">
                    <div className="flex items-center gap-2">
                      <button
                        title="عرض الملف"
                        className="p-1.5 text-gray-400 hover:text-brand transition-colors rounded"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        title="إضافة موعد"
                        className="p-1.5 text-gray-400 hover:text-brand transition-colors rounded"
                      >
                        <CalendarPlus size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
