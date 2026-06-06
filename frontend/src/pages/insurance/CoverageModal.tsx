import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { X, Info, RotateCcw } from 'lucide-react'
import type { InsuranceCompany, CoverageTab, ServiceCoverage } from './mockData'

interface CoverageModalProps {
  company: InsuranceCompany
  onClose: () => void
}

export default function CoverageModal({ company, onClose }: CoverageModalProps) {
  const { t } = useTranslation('translation')
  const [activeTab, setActiveTab] = useState<CoverageTab>('medical')
  const [services, setServices] = useState({ ...company.services })

  const tabs: { id: CoverageTab; label: string }[] = [
    { id: 'medical', label: t('insuranceCompanies.coverage.tabs.medical') },
    { id: 'medications', label: t('insuranceCompanies.coverage.tabs.medications') },
    { id: 'radiology', label: t('insuranceCompanies.coverage.tabs.radiology') },
  ]

  function updateService(tab: CoverageTab, id: string, field: keyof ServiceCoverage, value: number | boolean) {
    setServices((prev) => ({
      ...prev,
      [tab]: prev[tab].map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    }))
  }

  function resetDeductibles() {
    setServices((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].map((s) => ({ ...s, coinsurancePct: 0 })),
    }))
  }

  function coverAll() {
    setServices((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].map((s) => ({ ...s, coveragePct: 100 })),
    }))
  }

  const currentServices = services[activeTab]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">
            {t('insuranceCompanies.coverage.modalTitle')} - {company.name}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Info banner */}
          <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
            <Info size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-700 leading-relaxed">{t('insuranceCompanies.coverage.infoNote')}</p>
          </div>

          {/* Tab navigation + action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Action buttons */}
            <button
              onClick={resetDeductibles}
              className="flex items-center gap-1.5 text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw size={13} />
              {t('insuranceCompanies.coverage.resetAll')}
            </button>
            <button
              onClick={coverAll}
              className="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t('insuranceCompanies.coverage.coverAll')}
            </button>
            <div className="flex-1" />
            {/* Tabs */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-brand text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services Table */}
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-start text-gray-400 font-medium px-4 py-3">
                    {t('insuranceCompanies.coverage.serviceName')}
                  </th>
                  <th className="text-start text-gray-400 font-medium px-4 py-3">
                    {t('insuranceCompanies.coverage.cpt')}
                  </th>
                  <th className="text-center text-gray-400 font-medium px-4 py-3 w-28">
                    {t('insuranceCompanies.coverage.coveragePct')}
                  </th>
                  <th className="text-center text-gray-400 font-medium px-4 py-3 w-28">
                    {t('insuranceCompanies.coverage.coinsurancePct')}
                  </th>
                  <th className="text-center text-gray-400 font-medium px-4 py-3 w-24">
                    {t('insuranceCompanies.coverage.priorAuth')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {currentServices.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-400 text-sm">
                      لا توجد خدمات
                    </td>
                  </tr>
                ) : (
                  currentServices.map((svc) => (
                    <tr key={svc.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-800">{svc.serviceName}</td>
                      <td className="px-4 py-3 text-gray-500 font-mono">{svc.cpt}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={svc.coveragePct}
                            onChange={(e) =>
                              updateService(activeTab, svc.id, 'coveragePct', Number(e.target.value))
                            }
                            className="w-16 border border-gray-200 rounded px-2 py-1 text-sm text-center focus:outline-none focus:ring-2 focus:ring-brand/30"
                          />
                          <span className="text-gray-400 text-xs">%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={svc.coinsurancePct}
                            onChange={(e) =>
                              updateService(activeTab, svc.id, 'coinsurancePct', Number(e.target.value))
                            }
                            className="w-16 border border-gray-200 rounded px-2 py-1 text-sm text-center focus:outline-none focus:ring-2 focus:ring-brand/30"
                          />
                          <span className="text-gray-400 text-xs">%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={svc.priorAuth}
                          onChange={(e) =>
                            updateService(activeTab, svc.id, 'priorAuth', e.target.checked)
                          }
                          className="w-4 h-4 rounded accent-brand cursor-pointer"
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-3 pt-1">
            <button className="flex items-center gap-2 bg-brand text-white font-medium text-sm px-5 py-2.5 rounded-lg hover:bg-brand-light transition-colors">
              {t('insuranceCompanies.coverage.save')}
            </button>
            <button
              onClick={onClose}
              className="text-sm text-gray-600 px-5 py-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {t('insuranceCompanies.coverage.cancel')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
