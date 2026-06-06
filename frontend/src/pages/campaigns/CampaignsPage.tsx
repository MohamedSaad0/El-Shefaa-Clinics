import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import KpiCard from './KpiCard'
import PlatformChart from './PlatformChart'
import CampaignsTable from './CampaignsTable'
import ROITable from './ROITable'
import LeadsTable from './LeadsTable'
import InsuranceContracts from './InsuranceContracts'
import { kpiData } from './mockData'

// The three tab identifiers — typed so TypeScript ensures we never pass an invalid value
type Tab = 'overview' | 'roi' | 'leads'

export default function CampaignsPage() {
  const { t } = useTranslation('translation')

  // activeTab controls which content panel is shown
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  const tabs: { id: Tab; labelKey: string }[] = [
    { id: 'overview', labelKey: 'campaigns.tabs.overview' },
    { id: 'roi', labelKey: 'campaigns.tabs.roi' },
    { id: 'leads', labelKey: 'campaigns.tabs.leads' },
  ]

  return (
    <div className="space-y-6">

      {/* ── KPI Cards ─────────────────────────────────────────────────── */}
      {/* flex with gap renders them in a row; each card takes equal width via flex-1 */}
      <div className="flex gap-3">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.id} data={kpi} />
        ))}
      </div>

      {/* ── Tab Navigation ────────────────────────────────────────────── */}
      {/*
        The tab bar uses a bottom-border trick:
        - The bar itself has `border-b` (gray line)
        - The active tab gets `border-b-2 border-[color]` which sits on top,
          visually "selecting" that tab.
      */}
      <div className="border-b border-gray-200">
        <div role="tablist" className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-medium transition-colors  rounded-xl flex-1 ${
                activeTab === tab.id
                  ? 'border-brand text-brand bg-white text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab Content ───────────────────────────────────────────────── */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Bar chart in a white card */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <PlatformChart />
          </div>
          <CampaignsTable />
        </div>
      )}

      {activeTab === 'roi' && <ROITable />}

      {activeTab === 'leads' && <LeadsTable />}

      {/* ── Insurance Contracts (always visible below tabs) ───────────── */}
      <InsuranceContracts />
    </div>
  )
}
