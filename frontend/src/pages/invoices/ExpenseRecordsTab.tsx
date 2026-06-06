import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Download, Printer } from 'lucide-react'
import { expenseRecords } from './mockData'

export default function ExpenseRecordsTab() {
  const { t } = useTranslation('translation')
  const [search, setSearch] = useState('')

  const filtered = expenseRecords.filter(
    (rec) => search === '' || rec.doctor.includes(search) || rec.notes.includes(search),
  )

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <button className="flex items-center gap-2 border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Download size={16} />
          {t('invoices.expenses.export')}
        </button>
        <div className="flex-1" />
        <div className="relative">
          <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400" />
          <input
            type="text"
            placeholder={t('invoices.expenses.searchPlaceholder')}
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
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.expenses.date')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.expenses.doctor')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.expenses.amount')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.expenses.paymentMethod')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.expenses.notes')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.expenses.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((rec) => (
              <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-500">{rec.date}</td>
                <td className="px-4 py-3 font-medium text-gray-800">{rec.doctor}</td>
                <td className="px-4 py-3 font-bold text-green-600">{rec.amount.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 font-medium text-gray-700">{rec.paymentMethod}</td>
                <td className="px-4 py-3 text-gray-500">{rec.notes}</td>
                <td className="px-4 py-3">
                  <button className="flex items-center gap-1.5 text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <Printer size={13} />
                    {t('invoices.expenses.printVoucher')}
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
