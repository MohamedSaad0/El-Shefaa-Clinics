import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { insuranceClaims } from './mockData'
import type { ClaimStatus } from './mockData'

const CLAIM_STATUS_STYLES: Record<ClaimStatus, string> = {
  accepted: 'bg-green-100 text-green-700',
  review: 'bg-amber-100 text-amber-700',
  rejected: 'bg-red-100 text-red-700',
}

export default function InsuranceClaimsTab() {
  const { t } = useTranslation('translation')
  const [search, setSearch] = useState('')
  const [companyFilter, setCompanyFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = insuranceClaims.filter((claim) => {
    const matchesSearch =
      search === '' ||
      claim.patient.includes(search) ||
      claim.claimNumber.includes(search)
    const matchesCompany =
      companyFilter === 'all' || claim.insuranceCompany === companyFilter
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter
    return matchesSearch && matchesCompany && matchesStatus
  })

  const companies = [...new Set(insuranceClaims.map((c) => c.insuranceCompany))]
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <select
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
          className="border border-gray-200 text-sm text-gray-600 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          <option value="all">{t('invoices.claims.allCompanies')}</option>
          {companies.map((co) => (
            <option key={co} value={co}>{co}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-200 text-sm text-gray-600 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          <option value="all">{t('invoices.claims.allStatuses')}</option>
          <option value="accepted">{t('invoices.claims.claimStatus.accepted')}</option>
          <option value="review">{t('invoices.claims.claimStatus.review')}</option>
          <option value="rejected">{t('invoices.claims.claimStatus.rejected')}</option>
        </select>
        <div className="flex-1" />
        <div className="relative">
          <Search size={15} className="absolute top-1/2 -translate-y-1/2 start-3 text-gray-400" />
          <input
            type="text"
            placeholder={t('invoices.claims.searchPlaceholder')}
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
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.claimNumber')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.patient')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.insuranceCompany')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.sendDate')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.amount')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.nphiesId')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.status')}</th>
              <th className="text-start text-gray-400 font-medium px-4 py-3">{t('invoices.claims.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((claim) => (
              <tr key={claim.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-brand">{claim.claimNumber}</td>
                <td className="px-4 py-3 text-gray-800">{claim.patient}</td>
                <td className="px-4 py-3 text-gray-600">{claim.insuranceCompany}</td>
                <td className="px-4 py-3 text-gray-500">{claim.sendDate}</td>
                <td className="px-4 py-3 text-gray-800">{claim.amount.toLocaleString()} ر.س</td>
                <td className="px-4 py-3 text-gray-500 font-mono text-xs">{claim.nphiesId}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${CLAIM_STATUS_STYLES[claim.status]}`}>
                    {t(`invoices.claims.claimStatus.${claim.status}`)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {claim.status === 'rejected' ? (
                      <button className="text-xs bg-amber-100 text-amber-700 font-medium px-3 py-1.5 rounded-lg hover:bg-amber-200 transition-colors">
                        {t('invoices.claims.resubmit')}
                      </button>
                    ) : (
                      <button
                        onClick={() => navigate(`/invoices/claims/${claim.id}`)}
                        className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        {t('invoices.claims.details')}
                      </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
