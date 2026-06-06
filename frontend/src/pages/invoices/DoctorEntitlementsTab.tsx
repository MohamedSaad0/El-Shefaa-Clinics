import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Printer } from 'lucide-react'
import { doctorEntitlements } from './mockData'

const PERIOD_OPTIONS = [
  { value: 'may', label: 'تقرير شهري (مايو)' },
  { value: 'q2', label: 'الربع الثاني ٢٠٢٥' },
]

export default function DoctorEntitlementsTab() {
  const { t } = useTranslation('translation')
  const [period, setPeriod] = useState('may')

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Period selector styled like a dropdown tab */}
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden text-sm">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-2 text-gray-700 focus:outline-none bg-white appearance-none cursor-pointer"
          >
            {PERIOD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <p className="text-gray-600 font-medium text-sm">
          كشف تسويات الأطباء - الربع الثاني ٢٠٢٥
        </p>
        <div className="flex-1" />
        <button className="flex items-center gap-2 border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Printer size={16} />
          {t('invoices.doctorEntitlements.print')}
        </button>
        <button className="flex items-center gap-2 bg-brand text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-light transition-colors">
          {t('invoices.doctorEntitlements.processAll')}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.doctor')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.specialty')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.serviceCount')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.totalRevenue')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.commissionPct')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.totalEntitlement')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.prepaid')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.remaining')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.doctorEntitlements.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {doctorEntitlements.map((doc) => (
              <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-brand">{doc.id}</td>
                <td className="px-4 py-3 text-green-600 font-medium">{doc.specialty}</td>
                <td className="px-4 py-3 text-gray-700">{doc.serviceCount}</td>
                <td className="px-4 py-3 text-gray-800">{doc.totalRevenue.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-700">{doc.commissionPct}%</td>
                <td className="px-4 py-3 font-bold text-gray-800">{doc.totalEntitlement.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-600">{doc.prepaid.toLocaleString()} ر.س</td>
                <td className={`px-4 py-3 font-bold ${doc.remaining > 0 ? 'text-amber-600' : 'text-gray-400'}`}>
                  {doc.remaining.toLocaleString()} ر.س
                </td>
                <td className="px-4 py-3">
                  <button className="text-xs bg-brand text-white font-medium px-3 py-1.5 rounded-lg hover:bg-brand-light transition-colors whitespace-nowrap">
                    {t('invoices.doctorEntitlements.pay')}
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
