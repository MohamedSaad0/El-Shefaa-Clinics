import { ChevronDown, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export interface ServiceInput {
  name: string
  description: string
  price: number
  qty: number
}

interface AddServiceModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (service: ServiceInput) => void
  defaultServiceName?: string
  defaultDescription?: string
}

const FIELD_CLASS =
  'w-full rounded-2xl border border-[#D7E2EA] bg-white px-4 py-3 text-sm text-[#1F2937] outline-none transition placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10'

export default function AddServiceModal({
  isOpen,
  onClose,
  onAdd,
  defaultServiceName,
  defaultDescription = '',
}: AddServiceModalProps) {
  const { t, i18n } = useTranslation('translation')
  const isRTL = i18n.language === 'ar'

  const serviceOptions = [
    { value: isRTL ? 'كشف استشاري' : 'Consultation', label: t('invoices.form.modal.serviceOption_consult') },
    { value: isRTL ? 'زيارة متابعة' : 'Follow-up Visit', label: t('invoices.form.modal.serviceOption_followup') },
    { value: isRTL ? 'فحص مختبري' : 'Lab Test', label: t('invoices.form.modal.serviceOption_lab') },
  ]

  const [service, setService] = useState<ServiceInput>({
    name: defaultServiceName || serviceOptions[0].value,
    description: defaultDescription,
    price: 0,
    qty: 1,
  })

  if (!isOpen) return null

  const handleChange = (key: keyof ServiceInput, value: string | number) => {
    setService((current) => ({ ...current, [key]: value }))
  }

  const total = service.price * service.qty

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/45" onClick={onClose} />

      <div
        className="relative w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#D7E2EA] bg-white shadow-[0_24px_48px_rgba(15,23,42,0.18)]"
        dir={isRTL ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5">
          <h3 className="text-lg font-bold text-[#1F2937]">{t('invoices.form.modal.title')}</h3>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-gray-400 transition-colors hover:bg-slate-100 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5">
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#64748B]">
                {t('invoices.form.modal.serviceLabel')}
              </label>
              <div className="relative">
                <select
                  value={service.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`${FIELD_CLASS} appearance-none pe-11`}
                >
                  {serviceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute inset-y-0 end-4 my-auto text-[#1F2937]" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#64748B]">
                {t('invoices.form.modal.description')}
              </label>
              <textarea
                rows={3}
                value={service.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className={`${FIELD_CLASS} resize-none`}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#64748B]">
                  {t('invoices.form.modal.price')}
                </label>
                <input
                  type="number"
                  value={service.price}
                  onChange={(e) => handleChange('price', Number(e.target.value))}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#64748B]">
                  {t('invoices.form.modal.qty')}
                </label>
                <input
                  type="number"
                  min={1}
                  value={service.qty}
                  onChange={(e) => handleChange('qty', Math.max(1, Number(e.target.value) || 1))}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#64748B]">
                  {t('invoices.form.modal.total')}
                </label>
                <div className="rounded-2xl border border-[#D7E2EA] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-brand">
                  {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ر.س
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#E2E8F0] px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-2xl border border-[#D7E2EA] px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-slate-50"
          >
            {t('invoices.form.modal.cancel')}
          </button>
          <button
            onClick={() => {
              if (!service.name || !service.description || service.price <= 0) return
              onAdd(service)
            }}
            className="rounded-2xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            {t('invoices.form.modal.add')}
          </button>
        </div>
      </div>
    </div>
  )
}
