import { useTranslation } from 'react-i18next'
import { leads } from './mockData'

export default function LeadsTable() {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Title FIRST → RIGHT in RTL. Subtitle LAST → LEFT in RTL. */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
        <h2 className="font-bold text-gray-800 text-start">{t('campaigns.leads.title')}</h2>
        <p className="text-sm text-gray-500 text-start">{t('campaigns.leads.subtitle')}</p>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-500 border-b border-gray-100">
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.leads.name')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.leads.phone')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.leads.specialty')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.leads.source')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.leads.date')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.leads.actions')}</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 font-medium text-gray-800 text-start">{lead.name}</td>
              {/* dir="ltr" keeps the phone number digits in left-to-right order regardless of page direction */}
              <td className="px-6 py-4 text-gray-600 text-start" dir="ltr">{lead.phone}</td>
              <td className="px-6 py-4 text-start">
                <span className="bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  {lead.specialty}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-600 text-start">{lead.source}</td>
              <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">{lead.date}</td>
              <td className="px-6 py-4 text-start">
                <button
                  className="text-xs text-white px-3 py-1.5 rounded-lg transition-colors hover:opacity-90 whitespace-nowrap bg-brand"
                >
                  {t('campaigns.leads.convertToPatient')}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
