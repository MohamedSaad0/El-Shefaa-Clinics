import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Plus } from 'lucide-react'
import { insuranceCompanies } from './mockData'
import type { InsuranceCompany, ContractStatus } from './mockData'
import CoverageModal from './CoverageModal'
import InsuranceContracts from '../campaigns/InsuranceContracts'

const STATUS_STYLES: Record<ContractStatus, string> = {
  active: 'bg-green-100 text-green-700',
  expired: 'bg-red-100 text-red-700',
}

export default function InsuranceCompaniesPage() {
  const { t } = useTranslation('translation')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>('1')
  const [editingCompany, setEditingCompany] = useState<InsuranceCompany | null>(null)

  const filtered = insuranceCompanies.filter(
    (co) => search === '' || co.name.includes(search) || co.nphiesId.includes(search),
  )

  function handleEditContract(company: InsuranceCompany) {
    setEditingCompany(company)
  }

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 bg-brand text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-light transition-colors">
          <Plus size={16} />
          {t('insuranceCompanies.addCompany')}
        </button>
        <div className="flex-1" />
        <div className="relative">
          <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400" />
          <input
            type="text"
            placeholder={t('insuranceCompanies.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg ps-9 pe-3 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-brand/30"
          />
        </div>
      </div>

      {/* Companies Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto_auto_auto] items-center gap-4 px-4 py-3 border-b border-gray-100 text-xs font-medium text-gray-400">
          <span>{t('insuranceCompanies.table.logo')}</span>
          <span>{t('insuranceCompanies.table.name')}</span>
          <span>{t('insuranceCompanies.table.nphiesId')}</span>
          <span>{t('insuranceCompanies.table.contractExpiry')}</span>
          <span>{t('insuranceCompanies.table.defaultCoinsurance')}</span>
          <span>{t('insuranceCompanies.table.status')}</span>
          <span>{t('insuranceCompanies.table.actions')}</span>
        </div>

        {filtered.map((company) => (
          <div key={company.id}>
            {/* Company Row */}
            <div
              className="grid grid-cols-[auto_1fr_auto_auto_auto_auto_auto] items-center gap-4 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => toggleExpand(company.id)}
            >
              {/* Avatar */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ backgroundColor: company.avatarColor }}
              >
                {company.avatarLetter}
              </div>

              {/* Name */}
              <span className="font-medium text-gray-800 text-sm">{company.name}</span>

              {/* NPHIES ID */}
              <span className="text-sm text-gray-500">{company.nphiesId}</span>

              {/* Expiry */}
              <span className="text-sm text-gray-500">{company.contractExpiry}</span>

              {/* Default coinsurance */}
              <span className="text-sm text-gray-700">{company.defaultCoinsurance}%</span>

              {/* Status */}
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[company.status]}`}>
                {t(`insurance.status.${company.status}`)}
              </span>

              {/* Action */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleEditContract(company)
                }}
                className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap"
              >
                {t('insurance.editContract')}
              </button>
            </div>

            {/* Expanded Coverage Table */}
            {expandedId === company.id && company.services.medical.length > 0 && (
              <div className="bg-gray-50 border-b border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-start text-gray-400 font-medium px-8 py-2.5 text-xs">
                        {t('insuranceCompanies.coverage.serviceName')}
                      </th>
                      <th className="text-start text-gray-400 font-medium px-4 py-2.5 text-xs">
                        {t('insuranceCompanies.coverage.cpt')}
                      </th>
                      <th className="text-start text-gray-400 font-medium px-4 py-2.5 text-xs">
                        {t('insuranceCompanies.coverage.coveragePct')}
                      </th>
                      <th className="text-start text-gray-400 font-medium px-4 py-2.5 text-xs">
                        {t('insuranceCompanies.coverage.coinsurancePct')}
                      </th>
                      <th className="text-start text-gray-400 font-medium px-4 py-2.5 text-xs">
                        {t('insuranceCompanies.coverage.priorAuth')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {company.services.medical.map((svc) => (
                      <tr key={svc.id} className="bg-white">
                        <td className="px-8 py-2.5 text-gray-700">{svc.serviceName}</td>
                        <td className="px-4 py-2.5 text-gray-500 font-mono text-xs">{svc.cpt}</td>
                        <td className="px-4 py-2.5 text-gray-700">{svc.coveragePct}%</td>
                        <td className="px-4 py-2.5 text-gray-700">{svc.coinsurancePct}%</td>
                        <td className="px-4 py-2.5">
                          <input
                            type="checkbox"
                            checked={svc.priorAuth}
                            readOnly
                            className="w-4 h-4 rounded accent-brand"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Insurance Contracts */}
      <InsuranceContracts />

      {/* Coverage Modal */}
      {editingCompany && (
        <CoverageModal company={editingCompany} onClose={() => setEditingCompany(null)} />
      )}
    </div>
  )
}
