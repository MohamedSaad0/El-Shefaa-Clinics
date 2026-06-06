import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Wifi, RefreshCw } from 'lucide-react'
import { zatcaInvoices, csrCertificate } from './mockData'
import CsrModal from './CsrModal'
import InsuranceContracts from '../campaigns/InsuranceContracts'

interface ZatcaKpiCard {
  value: string
  label: string
  accentColor: string
  isStatus?: boolean
}

const KPI_CARDS: ZatcaKpiCard[] = [
  { value: 'متصل', label: 'zatca.kpi.connectionLabel', accentColor: '#0D9488', isStatus: true },
  { value: '١,٢٤٨', label: 'zatca.kpi.totalSent', accentColor: '#3B82F6' },
  { value: '٠', label: 'zatca.kpi.rejected', accentColor: '#22C55E' },
  { value: '٢', label: 'zatca.kpi.alerts', accentColor: '#F59E0B' },
]

export default function ZakatPage() {
  const { t } = useTranslation('translation')
  const [showCsrModal, setShowCsrModal] = useState(false)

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
            {card.isStatus ? (
              <div className="flex items-center gap-2 mb-1">
                <Wifi size={18} style={{ color: card.accentColor }} />
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
            ) : (
              <p className="text-2xl font-bold text-gray-800 text-start leading-none">{card.value}</p>
            )}
            <p className="text-sm text-gray-500 mt-1 text-start">{t(card.label)}</p>
          </div>
        ))}
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('zatca.table.invoiceNumber')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('zatca.table.time')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('zatca.table.type')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('zatca.table.uuid')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('zatca.table.status')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {zatcaInvoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-brand">{inv.invoiceNumber}</td>
                <td className="px-4 py-3 text-gray-500">{inv.time}</td>
                <td className="px-4 py-3 text-gray-700">{t(`zatca.invoiceType.${inv.type}`)}</td>
                <td className="px-4 py-3 text-gray-400 font-mono text-xs">{inv.uuid}</td>
                <td className="px-4 py-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                    {t('zatca.invoiceStatus.accepted')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CSR Certificate Section */}
      <div className="bg-white rounded-xl shadow-sm px-6 py-5 space-y-4">
        <h3 className="font-bold text-gray-800 text-start">{t('zatca.csr.sectionTitle')}</h3>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-gray-400 mb-1">{t('zatca.csr.solutionId')}</p>
            <p className="text-sm font-medium text-brand">{csrCertificate.solutionId}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">{t('zatca.csr.expiryDate')}</p>
            <p className="text-sm font-medium text-gray-800">
              {csrCertificate.expiryDate}
              <span className="ms-2 text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                {csrCertificate.expiryLabel}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">{t('zatca.csr.environment')}</p>
            <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-teal-100 text-teal-700">
              {t('zatca.csr.production')}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowCsrModal(true)}
          className="flex items-center gap-2 w-full justify-center border border-gray-200 text-gray-600 text-sm px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors mt-2"
        >
          <RefreshCw size={15} />
          {t('zatca.csr.update')}
        </button>
      </div>

      {/* Insurance Contracts */}
      <InsuranceContracts />

      {/* CSR Modal */}
      {showCsrModal && <CsrModal onClose={() => setShowCsrModal(false)} />}
    </div>
  )
}
