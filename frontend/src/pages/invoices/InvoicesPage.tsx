import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import InsuranceContracts from '../campaigns/InsuranceContracts'
import InvoicesTab from './InvoicesTab'
import InsuranceClaimsTab from './InsuranceClaimsTab'
import PatientAccountsTab from './PatientAccountsTab'
import DoctorEntitlementsTab from './DoctorEntitlementsTab'
import ExpenseRecordsTab from './ExpenseRecordsTab'

type TabId = 'invoices' | 'claims' | 'patientAccounts' | 'doctorEntitlements' | 'expenses'

interface KpiCardData {
  value: string
  label: string
  accentColor: string
}

const KPI_CARDS: KpiCardData[] = [
  { value: '٣٢,٤٠٠ ر.س', label: 'invoices.kpi.totalInvoices', accentColor: '#0D9488' },
  { value: '٢٨,١٠٠ ر.س', label: 'invoices.kpi.collected', accentColor: '#22C55E' },
  { value: '٤,٣٠٠ ر.س', label: 'invoices.kpi.pending', accentColor: '#F59E0B' },
  { value: '١١٥ مطالبة', label: 'invoices.kpi.claims', accentColor: '#3B82F6' },
]

export default function InvoicesPage() {
  const { t } = useTranslation('translation')
  const [activeTab, setActiveTab] = useState<TabId>('invoices')

  const tabs: { id: TabId; label: string }[] = [
    { id: 'invoices', label: t('invoices.tabs.invoices') },
    { id: 'claims', label: t('invoices.tabs.claims') },
    { id: 'patientAccounts', label: t('invoices.tabs.patientAccounts') },
    { id: 'doctorEntitlements', label: t('invoices.tabs.doctorEntitlements') },
    { id: 'expenses', label: t('invoices.tabs.expenses') },
  ]

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {KPI_CARDS.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-5 shadow-sm border-l-4"
            style={{ borderColor: card.accentColor }}
          >
            <p className="text-2xl font-bold text-gray-800 text-start leading-none">{card.value}</p>
            <p className="text-sm text-gray-500 mt-2 text-start">{t(card.label)}</p>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-brand text-brand'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'invoices' && <InvoicesTab />}
      {activeTab === 'claims' && <InsuranceClaimsTab />}
      {activeTab === 'patientAccounts' && <PatientAccountsTab />}
      {activeTab === 'doctorEntitlements' && <DoctorEntitlementsTab />}
      {activeTab === 'expenses' && <ExpenseRecordsTab />}

      {/* Insurance Contracts — shown on all tabs */}
      <InsuranceContracts />
    </div>
  )
}
