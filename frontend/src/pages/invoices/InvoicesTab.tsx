import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Download, UserPlus, Printer } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { invoices } from './mockData'
import type { InvoiceStatus } from './mockData'

const STATUS_STYLES: Record<InvoiceStatus, string> = {
  paid: 'bg-green-100 text-green-700',
  partial: 'bg-amber-100 text-amber-700',
  suspended: 'bg-orange-100 text-orange-700',
  unpaid: 'bg-red-100 text-red-700',
}

export default function InvoicesTab() {
  const { t } = useTranslation('translation')
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filtered = invoices.filter((inv) => {
    const matchesSearch =
      search === '' ||
      inv.patientName.includes(search) ||
      inv.invoiceNumber.includes(search)
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={() => navigate('/invoices/new')}
          className="flex items-center gap-2 bg-brand text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-light transition-colors"
        >
          <UserPlus size={16} />
          {t('invoices.table.newInvoice')}
        </button>
        <button className="flex items-center gap-2 border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Download size={16} />
          {t('invoices.table.exportExcel')}
        </button>
        <div className="flex-1" />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-200 text-sm text-gray-600 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          <option value="all">{t('invoices.table.allStatuses')}</option>
          <option value="paid">{t('invoices.invoiceStatus.paid')}</option>
          <option value="partial">{t('invoices.invoiceStatus.partial')}</option>
          <option value="suspended">{t('invoices.invoiceStatus.suspended')}</option>
          <option value="unpaid">{t('invoices.invoiceStatus.unpaid')}</option>
        </select>
        <div className="relative">
          <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400" />
          <input
            type="text"
            placeholder={t('invoices.table.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg ps-9 pe-3 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-brand/30"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.invoiceNumber')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.patientName')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.date')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.services')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.amount')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.taxPct')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.total')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.insurance')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.status')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.table.zatca')}</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((inv) => (
              <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-brand">{inv.invoiceNumber}</td>
                <td className="px-4 py-3 text-gray-800">{inv.patientName}</td>
                <td className="px-4 py-3 text-gray-500">{inv.date}</td>
                <td className="px-4 py-3 text-gray-600">{inv.services}</td>
                <td className="px-4 py-3 text-gray-800">{inv.amount.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-800">{inv.tax} ر.س</td>
                <td className="px-4 py-3 font-medium text-gray-800">{inv.total.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-600">{inv.insurance}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[inv.status]}`}>
                    {t(`invoices.invoiceStatus.${inv.status}`)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                    {t(`invoices.zatcaStatus.${inv.zatcaStatus}`)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title={t('records.print')}
                  >
                    <Printer size={16} />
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
