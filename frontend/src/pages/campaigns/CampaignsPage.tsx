import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Search } from 'lucide-react'
import KpiCard from './KpiCard'
import PlatformChart from './PlatformChart'
import CampaignsTable from './CampaignsTable'
import ROITable from './ROITable'
import LeadsTable from './LeadsTable'
import InsuranceContracts from './InsuranceContracts'
import AddCampaignModal, { type CampaignFormData } from './AddCampaignModal'
import AddCenterModal, { type CenterFormData } from './AddCenterModal'
import { campaigns, centers, kpiData, type Campaign, type Center } from './mockData'

type Tab = 'overview' | 'roi' | 'leads'

export default function CampaignsPage() {
  const { t, i18n } = useTranslation('translation')
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [search, setSearch] = useState('')
  const [rows, setRows] = useState<Campaign[]>(campaigns)
  const [centerRows, setCenterRows] = useState<Center[]>(centers)
  const [selectedCenterId, setSelectedCenterId] = useState('4')
  const [isAddCampaignOpen, setIsAddCampaignOpen] = useState(false)
  const [isAddCenterOpen, setIsAddCenterOpen] = useState(false)

  const isArabic = i18n.language === 'ar'
  const pageCopy = isArabic
    ? {
        centersTitle: 'المراكز',
        addCenter: 'اضافة مركز',
        centerDefaultName: 'اسم المركز',
      }
    : {
        centersTitle: 'Centers',
        addCenter: 'Add Center',
        centerDefaultName: 'Center Name',
      }

  const tabs: { id: Tab; labelKey: string }[] = [
    { id: 'overview', labelKey: 'campaigns.tabs.overview' },
    { id: 'roi', labelKey: 'campaigns.tabs.roi' },
    { id: 'leads', labelKey: 'campaigns.tabs.leads' },
  ]

  const filteredCampaigns = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return rows.filter((campaign) => {
      const matchesCenter = campaign.centerId === selectedCenterId
      const matchesSearch =
        normalizedSearch.length === 0 ||
        campaign.name.toLowerCase().includes(normalizedSearch) ||
        campaign.platform.toLowerCase().includes(normalizedSearch)

      return matchesCenter && matchesSearch
    })
  }, [rows, search, selectedCenterId])

  function handleAddCampaign(form: CampaignFormData) {
    const parsedBudget = Number(form.budget.replace(/[^\d.]/g, '')) || 0
    const parsedAgreement = Number(form.agreement.replace(/[^\d.]/g, '')) || 0

    setRows((current) => [
      {
        id: Date.now().toString(),
        centerId: selectedCenterId,
        name: form.name || t('campaigns.modal.placeholders.name'),
        platform: form.platform,
        goal: form.goal,
        status: form.status,
        budget: parsedBudget,
        spent: parsedAgreement,
      },
      ...current,
    ])

    setIsAddCampaignOpen(false)
  }

  function handleAddCenter(form: CenterFormData) {
    const id = Date.now().toString()
    const nextCenter: Center = {
      id,
      name: form.name || `${pageCopy.centerDefaultName} (${centerRows.length + 1})`,
      code: form.code || `CTR-${centerRows.length + 1201}`,
      phone: form.phone,
      email: form.email,
      city: form.city,
      address: form.address,
    }

    setCenterRows((current) => [...current, nextCenter])
    setSelectedCenterId(id)
    setIsAddCenterOpen(false)
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.id} data={kpi} />
        ))}
      </div>

      <div className="rounded-[20px] border border-[#D9E5EC] bg-white px-2 py-1 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
        <div role="tablist" className="grid gap-2 md:grid-cols-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-[14px] px-5 py-3 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'border border-[#D9E5EC] bg-white text-[#157A6E] shadow-[0_4px_12px_rgba(15,23,42,0.04)]'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="rounded-[28px] border border-[#D9E5EC] bg-white px-6 py-8 shadow-[0_14px_35px_rgba(15,23,42,0.06)] md:px-10">
            <PlatformChart />
          </div>

          <div className="space-y-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:max-w-[380px]">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('campaigns.table.searchPlaceholder')}
                  className="h-12 w-full rounded-[16px] border border-[#D7E2EA] bg-white px-12 text-right text-sm text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#157A6E] focus:ring-4 focus:ring-[#157A6E]/10"
                />
                <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              </div>

              <button
                onClick={() => setIsAddCampaignOpen(true)}
                className="flex h-12 items-center justify-center gap-2 self-start rounded-[16px] bg-[#157A6E] px-6 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(21,122,110,0.18)] transition-opacity hover:opacity-90"
              >
                <span>{t('campaigns.table.newCampaign')}</span>
                <Plus size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-right text-[2rem] font-bold text-[#0F172A]">
                  {pageCopy.centersTitle}
                </h2>
              </div>

              <button
                onClick={() => setIsAddCenterOpen(true)}
                className="flex h-11 items-center justify-center gap-2 self-start rounded-[14px] border border-[#D7E2EA] bg-white px-6 text-sm font-semibold text-[#475569] transition-colors hover:bg-slate-50"
              >
                <span>{pageCopy.addCenter}</span>
                <Plus size={16} />
              </button>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="flex min-w-max gap-3">
                {centerRows.map((center) => {
                  const isActive = center.id === selectedCenterId

                  return (
                    <button
                      key={center.id}
                      onClick={() => setSelectedCenterId(center.id)}
                      className={`min-w-[190px] rounded-[16px] px-5 py-3 text-sm font-semibold transition-all ${
                        isActive
                          ? 'border border-[#D9E5EC] bg-white text-[#157A6E] shadow-[0_8px_18px_rgba(15,23,42,0.05)]'
                          : 'bg-transparent text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      {center.name}
                    </button>
                  )
                })}
              </div>
            </div>

            <CampaignsTable rows={filteredCampaigns} />
          </div>
        </div>
      )}

      {activeTab === 'roi' && <ROITable />}

      {activeTab === 'leads' && <LeadsTable />}

      <InsuranceContracts />

      <AddCampaignModal
        isOpen={isAddCampaignOpen}
        onClose={() => setIsAddCampaignOpen(false)}
        onSubmit={handleAddCampaign}
      />

      <AddCenterModal
        isOpen={isAddCenterOpen}
        onClose={() => setIsAddCenterOpen(false)}
        onSubmit={handleAddCenter}
      />
    </div>
  )
}
