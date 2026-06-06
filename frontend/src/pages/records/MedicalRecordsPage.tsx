import { useState } from 'react'
import { Edit2, Printer } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ChronicDiseasesPanel from './ChronicDiseasesPanel'
import InsuranceContracts from '../campaigns/InsuranceContracts'
import { patientRecord, TAG_STYLES } from './mockData'

// The medical records page currently shows a single patient's profile.
// In a real app, a route param (/records/:patientId) would load the relevant patient.
type RecordTab = 'conditions' | 'medications' | 'labResults' | 'history'

export default function MedicalRecordsPage() {
  const { t } = useTranslation('translation')
  const [activeTab, setActiveTab] = useState<RecordTab>('conditions')

  const record = patientRecord

  const tabs: { id: RecordTab; labelKey: string }[] = [
    { id: 'conditions',  labelKey: 'records.tabs.conditions' },
    { id: 'medications', labelKey: 'records.tabs.medications' },
    { id: 'labResults',  labelKey: 'records.tabs.labResults' },
    { id: 'history',     labelKey: 'records.tabs.history' },
  ]

  // Patient info grid data — defined as an array so the grid renders from a single map call
  const infoFields = [
    { label: t('records.dateOfBirth'), value: `${record.dateOfBirth} (${record.age} سنة)` },
    { label: t('records.gender'),      value: record.gender },
    { label: t('records.bloodType'),   value: record.bloodType },
    { label: t('records.phone'),       value: record.phone, ltr: true },
    { label: t('records.emergency'),   value: record.emergencyContact },
    { label: t('records.lastVisit'),   value: record.lastVisit },
  ]

  return (
    <div className="space-y-6">
      {/* ── Patient profile card ─────────────────────────────────────────── */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Card header: patient identity (FIRST = right in RTL) | action buttons (LAST = left in RTL) */}
        <div className="flex items-start justify-between px-6 py-6 border-b border-gray-100">
          {/* Patient identity */}
          <div className="flex items-center gap-4">
            {/* Avatar circle uses inline style because Tailwind JIT can't purge dynamic bg-[#hex] classes */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0"
              style={{ backgroundColor: record.avatarBg }}
            >
              {record.initials}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 text-start">{record.fullName}</h2>

              {/* Sub-row: file number | national ID */}
              <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 flex-wrap">
                <span>
                  {t('records.fileNumber')}:{' '}
                  <span className="font-mono text-gray-700">{record.fileNumber}</span>
                </span>
                <span className="text-gray-300">|</span>
                <span>
                  {t('records.nationalId')}:{' '}
                  {/* dir="ltr" keeps numeric ID digits left-to-right even in RTL page */}
                  <span dir="ltr" className="font-mono text-gray-700">{record.nationalId}</span>
                </span>
              </div>

              {/* Tags row */}
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {record.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${TAG_STYLES[tag.color]}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="flex items-center gap-2 text-sm border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
              <Edit2 size={14} />
              {t('records.edit')}
            </button>
            <button className="flex items-center gap-2 text-sm border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
              <Printer size={14} />
              {t('records.print')}
            </button>
          </div>
        </div>

        {/* Patient info grid: 3 columns × 2 rows */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-4 px-6 py-5">
          {infoFields.map((field) => (
            <div key={field.label} className="text-start">
              <p className="text-xs text-gray-400 mb-0.5">{field.label}</p>
              <p
                className="text-sm font-medium text-gray-800"
                dir={field.ltr ? 'ltr' : undefined}
              >
                {field.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tabs ─────────────────────────────────────────────────────────── */}
      <div className="border-b border-gray-200">
        <div role="tablist" className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-b-2 border-brand text-brand'
                  : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab content ──────────────────────────────────────────────────── */}
      {activeTab === 'conditions' && (
        <ChronicDiseasesPanel diseases={record.chronicDiseases} />
      )}
      {activeTab !== 'conditions' && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-400">
          {t('records.comingSoon')}
        </div>
      )}

      {/* ── Insurance contracts ───────────────────────────────────────────── */}
      <InsuranceContracts />
    </div>
  )
}
