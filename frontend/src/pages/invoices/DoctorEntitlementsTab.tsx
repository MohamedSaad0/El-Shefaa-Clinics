import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Printer } from 'lucide-react'
import { doctorEntitlements, type DoctorEntitlement } from './mockData'
import DoctorEntitlementPaymentModal from './DoctorEntitlementPaymentModal'

const PERIOD_OPTIONS = [
  { value: 'may', label: 'تقرير شهري (مايو)' },
  { value: 'q2', label: 'الربع الثاني ٢٠٢٥' },
]

export default function DoctorEntitlementsTab() {
  const { t, i18n } = useTranslation('translation')
  const [period, setPeriod] = useState('may')
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorEntitlement | null>(null)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)

  const isRTL = i18n.language === 'ar'

  function openPaymentModal(doctor: DoctorEntitlement) {
    setSelectedDoctor(doctor)
    setIsPaymentModalOpen(true)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center overflow-hidden rounded-lg border border-gray-200 text-sm">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="cursor-pointer appearance-none bg-white px-3 py-2 text-gray-700 focus:outline-none"
          >
            {PERIOD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm font-medium text-gray-600">
          {isRTL ? 'كشف تسويات الأطباء - الربع الثاني ٢٠٢٥' : 'Doctor settlement statement - Q2 2025'}
        </p>

        <div className="flex-1" />

        <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50">
          <Printer size={16} />
          {t('invoices.doctorEntitlements.print')}
        </button>

        <button className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-light">
          {t('invoices.doctorEntitlements.processAll')}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.doctor')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.specialty')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.serviceCount')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.totalRevenue')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.commissionPct')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.totalEntitlement')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.prepaid')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.remaining')}</th>
              <th className="px-4 py-3 text-start font-medium text-gray-400">{t('invoices.doctorEntitlements.actions')}</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {doctorEntitlements.map((doc) => (
              <tr key={doc.id} className="transition-colors hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-brand">{doc.id}</td>
                <td className="px-4 py-3 font-medium text-green-600">{doc.specialty}</td>
                <td className="px-4 py-3 text-gray-700">{doc.serviceCount}</td>
                <td className="px-4 py-3 text-gray-800">{doc.totalRevenue.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-700">{doc.commissionPct}%</td>
                <td className="px-4 py-3 font-bold text-gray-800">{doc.totalEntitlement.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-600">{doc.prepaid.toLocaleString()} ر.س</td>
                <td className={`px-4 py-3 font-bold ${doc.remaining > 0 ? 'text-amber-600' : 'text-gray-400'}`}>
                  {doc.remaining.toLocaleString()} ر.س
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => openPaymentModal(doc)}
                    className="whitespace-nowrap rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-light"
                  >
                    {t('invoices.doctorEntitlements.pay')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DoctorEntitlementPaymentModal
        doctor={selectedDoctor}
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />
    </div>
  )
}
