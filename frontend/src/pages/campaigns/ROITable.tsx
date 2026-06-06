import { useTranslation } from 'react-i18next'
import { roiData } from './mockData'

export default function ROITable() {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/*
        Header row: title (FIRST in JSX → RIGHT in RTL flex) and subtitle (LAST → LEFT in RTL).
        In the Figma, the Arabic title is on the right and the subtitle is on the left.
      */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
        <h2 className="font-bold text-gray-800 text-start">{t('campaigns.roi.title')}</h2>
        <p className="text-sm text-gray-500 text-start">{t('campaigns.roi.subtitle')}</p>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-500 border-b border-gray-100">
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.roi.campaign')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.roi.platform')}</th>
            <th className="px-6 py-4 text-start font-medium whitespace-nowrap">{t('campaigns.roi.spent')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.roi.conversions')}</th>
            <th className="px-6 py-4 text-start font-medium whitespace-nowrap">{t('campaigns.roi.cpa')}</th>
            <th className="px-6 py-4 text-start font-medium whitespace-nowrap">{t('campaigns.roi.avgLtv')}</th>
            <th className="px-6 py-4 text-start font-medium whitespace-nowrap">{t('campaigns.roi.revenue')}</th>
            <th className="px-6 py-4 text-start font-medium">{t('campaigns.roi.roiLabel')}</th>
          </tr>
        </thead>
        <tbody>
          {roiData.map((row) => (
            <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 font-medium text-gray-800 text-start">{row.name}</td>
              <td className="px-6 py-4 text-gray-600 text-start">{row.platform}</td>
              <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">
                {row.spent.toLocaleString('ar-SA')} ر.س
              </td>
              <td className="px-6 py-4 text-gray-600 text-start">{row.conversions}</td>
              <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">
                {row.cpa === null ? '... ر.س' : `${row.cpa} ر.س`}
              </td>
              <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">٠ ر.س</td>
              <td className="px-6 py-4 text-gray-600 text-start whitespace-nowrap">٠ ر.س</td>
              <td className={`px-6 py-4 text-start font-medium whitespace-nowrap ${row.roi < 0 ? 'text-red-600' : 'text-green-600'}`}>
                {row.roi > 0 ? '+' : ''}{row.roi.toFixed(1)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
