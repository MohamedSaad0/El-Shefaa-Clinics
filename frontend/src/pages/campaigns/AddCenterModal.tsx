import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, X } from 'lucide-react'

export interface CenterFormData {
  name: string
  code: string
  phone: string
  email: string
  city: string
  address: string
}

interface AddCenterModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CenterFormData) => void
}

const EMPTY_FORM: CenterFormData = {
  name: '',
  code: '',
  phone: '',
  email: '',
  city: '',
  address: '',
}

const INPUT_CLASS =
  'h-12 w-full rounded-[16px] border border-[#D7E2EA] bg-white px-4 text-sm text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10'

function FormField({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-1 flex-col gap-2.5">
      <label className="text-base font-medium text-[#64748B]">{label}</label>
      {children}
    </div>
  )
}

export default function AddCenterModal({ isOpen, onClose, onSubmit }: AddCenterModalProps) {
  const { i18n } = useTranslation('translation')
  const [form, setForm] = useState<CenterFormData>(EMPTY_FORM)

  if (!isOpen) return null

  const isArabic = i18n.language === 'ar'
  const alignmentClass = isArabic ? 'text-right' : 'text-left'
  const copy = isArabic
    ? {
        title: 'اضافة مركز',
        close: 'إغلاق',
        name: 'اسم المركز',
        code: 'كود المركز',
        phone: 'رقم الجوال',
        email: 'البريد الالكتروني',
        city: 'المدينة',
        address: 'العنوان',
        submit: 'اضافة مركز',
        cancel: 'الغاء',
        placeholders: {
          name: 'النخبة',
          code: '123456',
          phone: '01102387645',
          email: 'name@gmail.com',
          city: 'الرياض',
          address: '',
        },
      }
    : {
        title: 'Add Center',
        close: 'Close',
        name: 'Center Name',
        code: 'Center Code',
        phone: 'Phone Number',
        email: 'Email',
        city: 'City',
        address: 'Address',
        submit: 'Add Center',
        cancel: 'Cancel',
        placeholders: {
          name: 'Elite Center',
          code: '123456',
          phone: '01102387645',
          email: 'name@gmail.com',
          city: 'Riyadh',
          address: '',
        },
      }

  function handleChange(field: keyof CenterFormData, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleClose() {
    setForm(EMPTY_FORM)
    onClose()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit(form)
    setForm(EMPTY_FORM)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" onClick={handleClose} />

      <div
        className="relative w-full max-w-[786px] rounded-[26px] bg-white px-8 py-9 shadow-[0_30px_70px_rgba(15,23,42,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute left-8 top-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] shadow-[0_8px_18px_rgba(15,23,42,0.12)] transition-colors hover:bg-slate-50"
          aria-label={copy.close}
        >
          <X size={22} />
        </button>

        <div className={`pe-16 ${alignmentClass}`}>
          <h2 className="text-[1.8rem] font-bold text-[#0F172A]">{copy.title}</h2>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
          <div className="flex flex-col gap-5 md:flex-row">
            <FormField label={copy.name}>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={copy.placeholders.name}
                className={`${INPUT_CLASS} ${alignmentClass}`}
              />
            </FormField>

            <FormField label={copy.code}>
              <input
                type="text"
                value={form.code}
                onChange={(e) => handleChange('code', e.target.value)}
                placeholder={copy.placeholders.code}
                className={`${INPUT_CLASS} text-left`}
              />
            </FormField>
          </div>

          <div className="flex flex-col gap-5 md:flex-row">
            <FormField label={copy.phone}>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder={copy.placeholders.phone}
                className={`${INPUT_CLASS} text-left`}
              />
            </FormField>

            <FormField label={copy.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder={copy.placeholders.email}
                className={`${INPUT_CLASS} text-left`}
              />
            </FormField>
          </div>

          <div className="flex flex-col gap-5 md:flex-row">
            <FormField label={copy.city}>
              <input
                type="text"
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder={copy.placeholders.city}
                className={`${INPUT_CLASS} ${alignmentClass}`}
              />
            </FormField>

            <FormField label={copy.address}>
              <input
                type="text"
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder={copy.placeholders.address}
                className={`${INPUT_CLASS} ${alignmentClass}`}
              />
            </FormField>
          </div>

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-[14px] border border-[#D7E2EA] bg-white px-8 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-slate-50"
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-[14px] bg-[#157A6E] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>{copy.submit}</span>
              <Check size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
