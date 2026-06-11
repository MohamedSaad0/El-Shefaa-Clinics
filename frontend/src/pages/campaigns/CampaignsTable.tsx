import { useTranslation } from 'react-i18next'
import type { Campaign } from './mockData'
import StatusBadge from './StatusBadge'

interface CampaignsTableProps {
  rows: Campaign[]
}

export default function CampaignsTable({ rows }: CampaignsTableProps) {
  const { t, i18n } = useTranslation('translation')

  const isArabic = i18n.language === 'ar'
  const numberLocale = isArabic ? 'ar-SA' : 'en-US'
  const emptyMessage = isArabic ? 'لا توجد حملات لهذا المركز' : 'No campaigns for this center'
  const currencySuffix = isArabic ? 'ر.س' : 'SAR'

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#D9E5EC] bg-white shadow-[0_14px_35px_rgba(15,23,42,0.06)]">
      <div className="px-8 py-6">
        <h2 className="text-right text-[1.95rem] font-bold text-[#0F172A]">
          {t('campaigns.table.title')}
        </h2>
      </div>

      <div className="overflow-x-auto px-6 pb-8">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-b border-[#D9E5EC] bg-[#F8FBFC] text-[#8FA1B7]">
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.campaign')}</th>
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.platform')}</th>
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.goal')}</th>
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.status')}</th>
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.budget')}</th>
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.spent')}</th>
              <th className="px-5 py-4 text-right font-medium">{t('campaigns.table.actions')}</th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-[#94A3B8]">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((campaign) => (
                <tr
                  key={campaign.id}
                  className="border-b border-[#E6EEF3] text-[#0F172A] transition-colors last:border-b-0 hover:bg-[#FBFDFE]"
                >
                  <td className="px-5 py-6 text-right font-semibold">{campaign.name}</td>
                  <td className="px-5 py-6 text-right text-[#334155]">{campaign.platform}</td>
                  <td className="px-5 py-6 text-right text-[#334155]">
                    {t(`campaigns.goals.${campaign.goal}`)}
                  </td>
                  <td className="px-5 py-6 text-right">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <td className="px-5 py-6 text-right text-[#334155]">
                    {campaign.budget.toLocaleString(numberLocale)} {currencySuffix}
                  </td>
                  <td className="px-5 py-6 text-right text-[#334155]">
                    {campaign.spent.toLocaleString(numberLocale)} {currencySuffix}
                  </td>
                  <td className="px-5 py-6 text-right">
                    <button className="rounded-full border border-[#D7E2EA] bg-white px-5 py-2 text-xs font-medium text-[#64748B] transition-colors hover:bg-slate-50">
                      {t('campaigns.table.statistics')}
                    </button>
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
