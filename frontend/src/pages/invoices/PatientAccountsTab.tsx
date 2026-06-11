import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, BarChart2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { patientAccounts } from './mockData'
import type { AccountStatus } from './mockData'

const ACCOUNT_STATUS_STYLES: Record<AccountStatus, string> = {
  due: 'bg-amber-100 text-amber-700',
  settled: 'bg-green-100 text-green-700',
}

export default function PatientAccountsTab() {
  const { t } = useTranslation('translation')
  const [search, setSearch] = useState('')
  const [balanceFilter, setBalanceFilter] = useState('all')
  const navigate = useNavigate()

  const filtered = patientAccounts.filter((acc) => {
    const matchesSearch = search === '' || acc.patient.includes(search)
    const matchesBalance =
      balanceFilter === 'all' ||
      (balanceFilter === 'due' && acc.status === 'due') ||
      (balanceFilter === 'settled' && acc.status === 'settled')
    return matchesSearch && matchesBalance
  })

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <button className="flex items-center gap-2 border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <BarChart2 size={16} />
          {t('invoices.patientAccounts.report')}
        </button>
        <div className="flex-1" />
        <select
          value={balanceFilter}
          onChange={(e) => setBalanceFilter(e.target.value)}
          className="border border-gray-200 text-sm text-gray-600 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          <option value="all">{t('invoices.patientAccounts.allBalances')}</option>
          <option value="due">{t('invoices.patientAccounts.accountStatus.due')}</option>
          <option value="settled">{t('invoices.patientAccounts.accountStatus.settled')}</option>
        </select>
        <div className="relative">
          <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400" />
          <input
            type="text"
            placeholder={t('invoices.patientAccounts.searchPlaceholder')}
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
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.patient')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.totalInvoices')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.totalPaid')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.remaining')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.lastPayment')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.status')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.patientAccounts.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((acc) => (
              <tr key={acc.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-800">{acc.patient}</td>
                <td className="px-4 py-3 text-gray-700">{acc.totalInvoices.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-700">{acc.totalPaid.toLocaleString()} ر.س</td>
                <td className={`px-4 py-3 font-bold ${acc.remaining > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {acc.remaining.toLocaleString()} ر.س
                </td>
                <td className="px-4 py-3 text-gray-500">{acc.lastPayment}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${ACCOUNT_STATUS_STYLES[acc.status]}`}>
                    {t(`invoices.patientAccounts.accountStatus.${acc.status}`)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => navigate(`/invoices/accounts/${acc.id}`)}
                    className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {t('invoices.patientAccounts.statement')}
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
