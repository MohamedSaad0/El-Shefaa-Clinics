import { useState } from 'react'
import { X, UserPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { PatientFormData, PatientGender, PatientSpecialty } from './mockData'
import { EMPTY_FORM, INSURANCE_COMPANY_OPTIONS, CAMPAIGN_SOURCE_OPTIONS } from './mockData'

interface AddPatientModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: PatientFormData) => void
}

// Reusable label + input wrapper used only inside this file
function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700 text-start">{label}</label>
      {children}
    </div>
  )
}

const INPUT_CLASS =
  'border border-gray-200 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-gray-800'

const SELECT_CLASS =
  'border border-gray-200 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-gray-800 appearance-none cursor-pointer'

export default function AddPatientModal({ isOpen, onClose, onSubmit }: AddPatientModalProps) {
  const { t } = useTranslation('translation')

  // Single state object for all 10 form fields.
  // Using one object instead of 10 separate useStates keeps reset simple:
  // just setForm(EMPTY_FORM). It also makes passing the whole form to an API easy later.
  const [form, setForm] = useState<PatientFormData>(EMPTY_FORM)

  // Renders null when closed — React unmounts the component and destroys state.
  // This means the form resets for free every time it closes, with no useEffect needed.
  if (!isOpen) return null

  function handleChange(field: keyof PatientFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit(form)
    setForm(EMPTY_FORM)
  }

  const GENDER_OPTIONS: { value: PatientGender; label: string }[] = [
    { value: 'male', label: t('patients.gender.male') },
    { value: 'female', label: t('patients.gender.female') },
  ]

  const SPECIALTY_OPTIONS: { value: PatientSpecialty; label: string }[] = [
    { value: 'cardiology', label: t('patients.specialty.cardiology') },
    { value: 'pulmonology', label: t('patients.specialty.pulmonology') },
    { value: 'gastroenterology', label: t('patients.specialty.gastroenterology') },
    { value: 'nephrology', label: t('patients.specialty.nephrology') },
    { value: 'internal', label: t('patients.specialty.internal') },
    { value: 'neurology', label: t('patients.specialty.neurology') },
    { value: 'pediatrics', label: t('patients.specialty.pediatrics') },
  ]

  return (
    // Fixed overlay covers the full viewport. z-50 places it above all page content.
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Semi-transparent backdrop. Clicking it closes the modal. */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal card. stopPropagation prevents backdrop's onClick from firing when clicking inside. */}
      <div
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: title is first in JSX (appears right in RTL), X is last (appears left in RTL) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">{t('patients.modal.title')}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="px-6 py-5">
          <div className="grid grid-cols-2 gap-4">
            {/* Row 1: First Name | Family Name */}
            <FormField label={t('patients.modal.firstName')}>
              <input
                type="text"
                className={INPUT_CLASS}
                value={form.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                placeholder="محمد"
              />
            </FormField>
            <FormField label={t('patients.modal.familyName')}>
              <input
                type="text"
                className={INPUT_CLASS}
                value={form.familyName}
                onChange={(e) => handleChange('familyName', e.target.value)}
                placeholder="العتيبي"
              />
            </FormField>

            {/* Row 2: National ID | Date of Birth */}
            <FormField label={t('patients.modal.nationalId')}>
              <input
                type="text"
                className={INPUT_CLASS}
                value={form.nationalId}
                onChange={(e) => handleChange('nationalId', e.target.value)}
                placeholder="01102387645"
                dir="ltr"
              />
            </FormField>
            <FormField label={t('patients.modal.dateOfBirth')}>
              <input
                type="date"
                className={INPUT_CLASS}
                value={form.dateOfBirth}
                onChange={(e) => handleChange('dateOfBirth', e.target.value)}
              />
            </FormField>

            {/* Row 3: Gender (select) | Phone */}
            <FormField label={t('patients.modal.gender')}>
              <select
                className={SELECT_CLASS}
                value={form.gender}
                onChange={(e) => handleChange('gender', e.target.value as PatientGender)}
              >
                <option value="">{t('patients.modal.selectGender')}</option>
                {GENDER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t('patients.modal.phone')}>
              <input
                type="tel"
                className={INPUT_CLASS}
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="05xxxxxxxx"
                dir="ltr"
              />
            </FormField>

            {/* Row 4: Insurance Company (select) | Insurance Policy Number */}
            <FormField label={t('patients.modal.insuranceCompany')}>
              <select
                className={SELECT_CLASS}
                value={form.insuranceCompany}
                onChange={(e) => handleChange('insuranceCompany', e.target.value)}
              >
                <option value="">{t('patients.modal.selectInsurance')}</option>
                {INSURANCE_COMPANY_OPTIONS.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t('patients.modal.insurancePolicyNumber')}>
              <input
                type="text"
                className={INPUT_CLASS}
                value={form.insurancePolicyNumber}
                onChange={(e) => handleChange('insurancePolicyNumber', e.target.value)}
                placeholder="pol-2024_xxxxxx"
                dir="ltr"
              />
            </FormField>

            {/* Row 5: Required Specialty (select) | Campaign Source (select) */}
            <FormField label={t('patients.modal.specialty')}>
              <select
                className={SELECT_CLASS}
                value={form.specialty}
                onChange={(e) => handleChange('specialty', e.target.value as PatientSpecialty)}
              >
                <option value="">{t('patients.modal.selectSpecialty')}</option>
                {SPECIALTY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t('patients.modal.campaignSource')}>
              <select
                className={SELECT_CLASS}
                value={form.campaignSource}
                onChange={(e) => handleChange('campaignSource', e.target.value)}
              >
                <option value="">{t('patients.modal.selectSource')}</option>
                {CAMPAIGN_SOURCE_OPTIONS.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          {/* Footer buttons */}
          <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="flex items-center gap-2 bg-brand text-white px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <UserPlus size={16} />
              {t('patients.modal.submit')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-sm font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {t('patients.modal.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
