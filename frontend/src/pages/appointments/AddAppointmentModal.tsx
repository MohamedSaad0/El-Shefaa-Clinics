import { useState } from 'react'
import { X, CalendarCheck, Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { AppointmentFormData, VisitType, ReminderType } from './mockData'
import { EMPTY_FORM, DOCTOR_OPTIONS, TIME_OPTIONS, SPECIALTY_OPTIONS_AR } from './mockData'

interface AddAppointmentModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AppointmentFormData) => void
}

// File-local label + field wrapper — keeps the form JSX concise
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

export default function AddAppointmentModal({ isOpen, onClose, onSubmit }: AddAppointmentModalProps) {
  const { t } = useTranslation('translation')

  // Single state object for all form fields.
  // Renders null when closed so React unmounts and resets the state automatically — no useEffect needed.
  const [form, setForm] = useState<AppointmentFormData>(EMPTY_FORM)

  if (!isOpen) return null

  function handleChange(field: keyof AppointmentFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit(form)
    setForm(EMPTY_FORM)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal card — stopPropagation prevents backdrop click from firing */}
      <div
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: title (FIRST = right in RTL), X (LAST = left in RTL) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">{t('appointments.modal.title')}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5">
          <div className="grid grid-cols-2 gap-4">
            {/* Row 1: Patient search — spans both columns */}
            <div className="col-span-2">
              <FormField label={t('appointments.modal.patient')}>
                <div className="relative">
                  <input
                    type="text"
                    className={INPUT_CLASS + ' ps-10'}
                    value={form.patientSearch}
                    onChange={(e) => handleChange('patientSearch', e.target.value)}
                    placeholder={t('appointments.modal.patientPlaceholder')}
                  />
                  <Search size={16} className="absolute top-2.5 start-3 text-gray-400" />
                </div>
              </FormField>
            </div>

            {/* Row 2: Specialty | Doctor */}
            <FormField label={t('appointments.modal.specialty')}>
              <select
                className={SELECT_CLASS}
                value={form.specialty}
                onChange={(e) => handleChange('specialty', e.target.value)}
              >
                <option value="">{t('appointments.modal.selectSpecialty')}</option>
                {SPECIALTY_OPTIONS_AR.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </FormField>

            <FormField label={t('appointments.modal.doctor')}>
              <select
                className={SELECT_CLASS}
                value={form.doctor}
                onChange={(e) => handleChange('doctor', e.target.value)}
              >
                <option value="">{t('appointments.modal.selectDoctor')}</option>
                {DOCTOR_OPTIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </FormField>

            {/* Row 3: Date | Time */}
            <FormField label={t('appointments.modal.date')}>
              <input
                type="date"
                className={INPUT_CLASS}
                value={form.date}
                onChange={(e) => handleChange('date', e.target.value)}
              />
            </FormField>

            <FormField label={t('appointments.modal.time')}>
              {/* dir="ltr" keeps time strings like "9:00ص" readable (digits left-to-right) */}
              <select
                className={SELECT_CLASS}
                dir="ltr"
                value={form.time}
                onChange={(e) => handleChange('time', e.target.value)}
              >
                <option value="">{t('appointments.modal.selectTime')}</option>
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </FormField>

            {/* Row 4: Visit type | Reminder */}
            <FormField label={t('appointments.modal.visitType')}>
              <select
                className={SELECT_CLASS}
                value={form.visitType}
                onChange={(e) => handleChange('visitType', e.target.value as VisitType)}
              >
                <option value="">{t('appointments.modal.selectVisitType')}</option>
                <option value="first">{t('appointments.modal.visitTypeFirst')}</option>
                <option value="followup">{t('appointments.modal.visitTypeFollowup')}</option>
              </select>
            </FormField>

            <FormField label={t('appointments.modal.reminder')}>
              <select
                className={SELECT_CLASS}
                value={form.reminder}
                onChange={(e) => handleChange('reminder', e.target.value as ReminderType)}
              >
                <option value="">{t('appointments.modal.selectReminder')}</option>
                <option value="whatsapp_sms">{t('appointments.modal.reminderWhatsappSms')}</option>
                <option value="sms_only">{t('appointments.modal.reminderSmsOnly')}</option>
                <option value="none">{t('appointments.modal.reminderNone')}</option>
              </select>
            </FormField>

            {/* Row 5: Notes — spans both columns */}
            <div className="col-span-2">
              <FormField label={t('appointments.modal.notes')}>
                <textarea
                  rows={4}
                  className={INPUT_CLASS + ' resize-none'}
                  value={form.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder={t('appointments.modal.notesPlaceholder')}
                />
              </FormField>
            </div>
          </div>

          {/* Footer buttons */}
          <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="flex items-center gap-2 bg-brand text-white px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <CalendarCheck size={16} />
              {t('appointments.modal.submit')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-sm font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {t('appointments.modal.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
