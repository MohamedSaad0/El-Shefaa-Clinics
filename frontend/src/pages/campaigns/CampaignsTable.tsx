import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Plus } from 'lucide-react'
import { campaigns } from './mockData'
import StatusBadge from './StatusBadge'

export default function CampaignsTable() {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')

  const filtered = campaigns.filter(
    (c) =>
      c.name.includes(search) ||
      c.platform.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div>
      {/*
        In RTL flex, the FIRST child appears on the RIGHT and LAST on the LEFT.
        Search (first) → RIGHT side.  New Campaign button (last) → LEFT side.
        This matches the Figma where search is on the right and button is on the left.
      */}
      
      <div className="flex items-center mb-4 gap-3">
        <div className="relative flex-1 ">
          {/* end-3 = physical left in RTL, which is where the icon sits in the Figma */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('campaigns.table.searchPlaceholder')}
            className="border border-gray-200 rounded-lg pe-9 ps-15 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-green-200 bg-white"
          />
          <Search size={16} className="absolute top-2.5 start-10 text-gray-400" />
        </div>

        <button className="flex items-center gap-2 text-sm text-white px-4 py-2 rounded-lg bg-brand whitespace-nowrap">
          <Plus size={14} />
          {t('campaigns.table.newCampaign')}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 text-start">{t('campaigns.table.title')}</h2>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 border-b border-gray-100">
              {/*
                text-start = text-align: start.
                In RTL this resolves to right-aligned (natural for Arabic).
                In LTR this resolves to left-aligned (natural for English).
              */}
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.campaign')}</th>
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.platform')}</th>
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.goal')}</th>
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.status')}</th>
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.budget')}</th>
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.spent')}</th>
              <th className="px-6 py-4 text-start font-medium">{t('campaigns.table.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-800 text-start">{c.name}</td>
                <td className="px-6 py-4 text-gray-600 text-start">{c.platform}</td>
                <td className="px-6 py-4 text-gray-600 text-start">
                  {t(`campaigns.goals.${c.goal}`)}
                </td>
                <td className="px-6 py-4 text-start">
                  <StatusBadge status={c.status} />
                </td>
                {/* whitespace-nowrap prevents budget/spent from breaking mid-number */}
                <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">
                  {c.budget.toLocaleString('ar-SA')} ر.س
                </td>
                <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">
                  {c.spent.toLocaleString('ar-SA')} ر.س
                </td>
                <td className="px-6 py-4 text-start">
                  <button className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">
                    {t('campaigns.table.statistics')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
