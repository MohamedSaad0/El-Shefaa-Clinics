import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { X, Info, KeyRound } from 'lucide-react'
import { defaultCsrForm } from './mockData'
import type { CsrFormData } from './mockData'

interface CsrModalProps {
  onClose: () => void
}

export default function CsrModal({ onClose }: CsrModalProps) {
  const { t } = useTranslation('translation')
  const [form, setForm] = useState<CsrFormData>(defaultCsrForm)

  function handleChange(field: keyof CsrFormData, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // In a real app, send to API
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">{t('zatca.csr.modalTitle')}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Info banner */}
          <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
            <Info size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-700 leading-relaxed">{t('zatca.csr.infoNote')}</p>
          </div>

          {/* Common Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t('zatca.csr.commonName')}
            </label>
            <input
              type="text"
              value={form.commonName}
              onChange={(e) => handleChange('commonName', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>

          {/* Org Name + OU */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('zatca.csr.orgName')}
              </label>
              <input
                type="text"
                value={form.orgName}
                onChange={(e) => handleChange('orgName', e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('zatca.csr.orgUnit')}
              </label>
              <input
                type="text"
                value={form.orgUnit}
                onChange={(e) => handleChange('orgUnit', e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
          </div>

          {/* Country + Tax Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('zatca.csr.country')}
              </label>
              <input
                type="text"
                value={form.country}
                onChange={(e) => handleChange('country', e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('zatca.csr.taxCategory')}
              </label>
              <select
                value={form.taxCategory}
                onChange={(e) => handleChange('taxCategory', e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 bg-white"
              >
                <option value="healthCare">{t('zatca.csr.healthCare')}</option>
              </select>
            </div>
          </div>

          {/* Invoice Types */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('zatca.csr.invoiceTypes')}
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={form.b2c}
                  onChange={(e) => handleChange('b2c', e.target.checked)}
                  className="w-4 h-4 rounded accent-brand"
                />
                {t('zatca.csr.b2c')}
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={form.b2b}
                  onChange={(e) => handleChange('b2b', e.target.checked)}
                  className="w-4 h-4 rounded accent-brand"
                />
                {t('zatca.csr.b2b')}
              </label>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t('zatca.csr.address')}
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 bg-brand text-white font-medium text-sm px-5 py-2.5 rounded-lg hover:bg-brand-light transition-colors"
            >
              <KeyRound size={15} />
              {t('zatca.csr.generate')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-gray-600 px-5 py-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {t('zatca.csr.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
