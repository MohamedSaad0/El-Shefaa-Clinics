import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays, Check, ChevronDown, X } from 'lucide-react'
import type { CampaignGoal, CampaignStatus, Platform } from './mockData'

export interface CampaignFormData {
  name: string
  platform: Platform
  goal: CampaignGoal
  status: CampaignStatus
  startDate: string
  endDate: string
  budget: string
  agreement: string
  objective: string
}

interface AddCampaignModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CampaignFormData) => void
}

const INPUT_CLASS =
  'h-12 w-full rounded-2xl border border-[#D7E2EA] bg-white px-4 text-sm text-[#1F2937] outline-none transition placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10'

const SELECT_CLASS = `${INPUT_CLASS} appearance-none pe-11`

const EMPTY_FORM: CampaignFormData = {
  name: '',
  platform: 'GOOGLE ADS',
  goal: 'conversions',
  status: 'active',
  startDate: '',
  endDate: '',
  budget: '',
  agreement: '',
  objective: '',
}

function FormField({
  label,
  className = '',
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <label className="text-base font-medium text-[#64748B]">{label}</label>
      {children}
    </div>
  )
}

function SelectField({
  value,
  onChange,
  options,
  dir,
}: {
  value: string
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
  dir?: 'rtl' | 'ltr'
}) {
  return (
    <div className="relative">
      <select
        value={value}
        dir={dir}
        onChange={(e) => onChange(e.target.value)}
        className={SELECT_CLASS}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute inset-y-0 end-4 my-auto text-[#1F2937]" />
    </div>
  )
}

function DateField({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="relative">
      <input
        type="text"
        dir="ltr"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="mm/dd/yyyy"
        className={`${INPUT_CLASS} pe-12`}
      />
      <CalendarDays size={18} className="pointer-events-none absolute inset-y-0 end-4 my-auto text-[#1F2937]" />
    </div>
  )
}

export default function AddCampaignModal({ isOpen, onClose, onSubmit }: AddCampaignModalProps) {
  const { t } = useTranslation('translation')
  const [form, setForm] = useState<CampaignFormData>(EMPTY_FORM)

  if (!isOpen) return null

  const platformOptions: Array<{ value: Platform; label: string }> = [
    { value: 'GOOGLE ADS', label: 'Google Ads' },
    { value: 'META', label: 'Meta' },
    { value: 'SNAPCHAT', label: 'Snapchat' },
    { value: 'TIKTOK', label: 'TikTok' },
  ]

  const goalOptions: Array<{ value: CampaignGoal; label: string }> = [
    { value: 'conversions', label: t('campaigns.goals.conversions') },
    { value: 'clicks', label: t('campaigns.goals.clicks') },
  ]

  const statusOptions: Array<{ value: CampaignStatus; label: string }> = [
    { value: 'active', label: t('campaigns.status.active') },
    { value: 'scheduled', label: t('campaigns.status.scheduled') },
    { value: 'expired', label: t('campaigns.status.expired') },
  ]

  function handleChange(field: keyof CampaignFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit(form)
    setForm(EMPTY_FORM)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" onClick={onClose} />

      <div
        className="relative w-full max-w-[786px] rounded-[26px] bg-white px-8 py-9 shadow-[0_30px_70px_rgba(15,23,42,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute left-8 top-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1F2937] shadow-[0_8px_18px_rgba(15,23,42,0.12)] transition-colors hover:bg-slate-50"
          aria-label={t('campaigns.modal.close')}
        >
          <X size={22} />
        </button>

        <div className="pe-16 text-start">
          <h2 className="text-[1.8rem] font-bold text-[#1F2937]">{t('campaigns.modal.title')}</h2>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FormField label={t('campaigns.modal.name')}>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={t('campaigns.modal.placeholders.name')}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label={t('campaigns.modal.platform')}>
              <SelectField
                value={form.platform}
                onChange={(value) => handleChange('platform', value)}
                options={platformOptions}
                dir="ltr"
              />
            </FormField>

            <FormField label={t('campaigns.modal.status')}>
              <SelectField
                value={form.status}
                onChange={(value) => handleChange('status', value)}
                options={statusOptions}
              />
            </FormField>

            <FormField label={t('campaigns.modal.goal')}>
              <SelectField
                value={form.goal}
                onChange={(value) => handleChange('goal', value)}
                options={goalOptions}
              />
            </FormField>

            <FormField label={t('campaigns.modal.startDate')}>
              <DateField value={form.startDate} onChange={(value) => handleChange('startDate', value)} />
            </FormField>

            <FormField label={t('campaigns.modal.endDate')}>
              <DateField value={form.endDate} onChange={(value) => handleChange('endDate', value)} />
            </FormField>

            <FormField label={t('campaigns.modal.budget')}>
              <input
                type="text"
                value={form.budget}
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder={t('campaigns.modal.placeholders.budget')}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label={t('campaigns.modal.agreement')}>
              <input
                type="text"
                value={form.agreement}
                onChange={(e) => handleChange('agreement', e.target.value)}
                placeholder={t('campaigns.modal.placeholders.agreement')}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField label={t('campaigns.modal.objective')} className="md:col-span-2">
              <textarea
                rows={4}
                value={form.objective}
                onChange={(e) => handleChange('objective', e.target.value)}
                placeholder={t('campaigns.modal.placeholders.objective')}
                className="min-h-28 w-full resize-none rounded-2xl border border-[#D7E2EA] bg-white px-4 py-3 text-sm text-[#1F2937] outline-none transition placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10"
              />
            </FormField>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-[#D7E2EA] px-6 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-slate-50"
            >
              {t('campaigns.modal.cancel')}
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-2xl bg-brand px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Check size={16} />
              {t('campaigns.modal.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
