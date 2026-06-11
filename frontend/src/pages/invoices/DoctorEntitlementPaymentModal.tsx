import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays, ChevronDown, Printer, WalletCards, X } from 'lucide-react'
import type { DoctorEntitlement } from './mockData'

interface DoctorEntitlementPaymentModalProps {
  doctor: DoctorEntitlement | null
  isOpen: boolean
  onClose: () => void
}

const INPUT_CLASS =
  'h-12 w-full rounded-2xl border border-[#D7E2EA] bg-white px-4 text-sm text-[#1F2937] outline-none transition placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10'

const SELECT_CLASS = `${INPUT_CLASS} appearance-none pe-11`

const DOCTOR_NAME_BY_ID: Record<string, { ar: string; en: string }> = {
  'MR-2024-00141': { ar: 'د. سارة الزهراني', en: 'Dr. Sarah Alzahrani' },
  'MR-2024-00142': { ar: 'د. خالد الدوسري', en: 'Dr. Khaled Aldosari' },
  'MR-2024-00143': { ar: 'د. عبدالله القحطاني', en: 'Dr. Abdullah Alqahtani' },
  'MR-2024-00147': { ar: 'د. نوف الشريف', en: 'Dr. Nouf Alsharif' },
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

export default function DoctorEntitlementPaymentModal({
  doctor,
  isOpen,
  onClose,
}: DoctorEntitlementPaymentModalProps) {
  const { i18n } = useTranslation('translation')
  const isRTL = i18n.language === 'ar'

  const copy = isRTL
    ? {
        title: 'صرف مستحقات طبيب',
        banner: 'يرجى التأكد من بيانات التحويل البنكي أو مراجعة الخزنة قبل تأكيد عملية الصرف.',
        doctorName: 'اسم الطبيب',
        remainingBalance: 'الرصيد المستحق (ر.س)',
        payoutAmount: 'المبلغ المراد صرفه',
        date: 'التاريخ',
        time: 'الوقت',
        paymentMethod: 'طريقة الصرف',
        notes: 'ملاحظات الصرف',
        confirm: 'تأكيد وصرف السند',
        cancel: 'الغاء',
        notePlaceholder: 'مثال : تسوية شهر مايو 2025',
        methods: [
          { value: 'bank_check', label: 'شيك بنكي' },
          { value: 'bank_transfer', label: 'تحويل بنكي' },
          { value: 'cash', label: 'نقداً' },
        ],
        times: ['9:00 ص', '10:30 ص', '12:00 م', '2:00 م'],
      }
    : {
        title: 'Doctor Entitlement Payout',
        banner: 'Please verify the bank transfer details or cashier review before confirming the payout.',
        doctorName: 'Doctor Name',
        remainingBalance: 'Outstanding Balance (SAR)',
        payoutAmount: 'Payout Amount',
        date: 'Date',
        time: 'Time',
        paymentMethod: 'Payment Method',
        notes: 'Payout Notes',
        confirm: 'Confirm & Print Voucher',
        cancel: 'Cancel',
        notePlaceholder: 'Example: May 2025 settlement',
        methods: [
          { value: 'bank_check', label: 'Bank Check' },
          { value: 'bank_transfer', label: 'Bank Transfer' },
          { value: 'cash', label: 'Cash' },
        ],
        times: ['9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM'],
      }

  const doctorName = useMemo(() => {
    if (!doctor) return ''
    const mapped = DOCTOR_NAME_BY_ID[doctor.id]
    if (mapped) return isRTL ? mapped.ar : mapped.en
    return doctor.doctor
  }, [doctor, isRTL])

  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState(copy.times[0])
  const [method, setMethod] = useState(copy.methods[0].value)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (!doctor || !isOpen) return
    setAmount(String(doctor.remaining))
    setDate('')
    setTime(copy.times[0])
    setMethod(copy.methods[0].value)
    setNotes(copy.notePlaceholder)
  }, [doctor, isOpen, copy.methods, copy.notePlaceholder, copy.times])

  if (!isOpen || !doctor) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" onClick={onClose} />

      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="relative w-full max-w-[786px] rounded-[26px] border border-[#D7E2EA] bg-white px-8 py-8 shadow-[0_28px_70px_rgba(15,23,42,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute left-7 top-7 flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1F2937] shadow-[0_8px_18px_rgba(15,23,42,0.12)] transition-colors hover:bg-slate-50"
          aria-label={copy.cancel}
        >
          <X size={22} />
        </button>

        <div className="pe-14 text-start">
          <h2 className="text-[1.75rem] font-bold text-[#162033]">{copy.title}</h2>
        </div>

        <div className="mt-7 rounded-[16px] border border-[#B9E0FF] bg-[#EEF7FF] px-5 py-4">
          <div className="flex items-center gap-3 text-[#3490DC]">
            <WalletCards size={22} className="shrink-0" />
            <p className="text-sm">{copy.banner}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.doctorName}</label>
            <input readOnly value={doctorName} className={INPUT_CLASS} />
          </div>

          <div>
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.remainingBalance}</label>
            <div className={`${INPUT_CLASS} flex items-center justify-end font-semibold text-[#F08A24]`}>
              {doctor.remaining.toLocaleString(isRTL ? 'ar-SA' : 'en-US')} {isRTL ? 'ر.س' : 'SAR'}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.payoutAmount}</label>
            <input
              type="text"
              dir="ltr"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.date}</label>
            <DateField value={date} onChange={setDate} />
          </div>

          <div>
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.time}</label>
            <SelectField
              value={time}
              onChange={setTime}
              options={copy.times.map((value) => ({ value, label: value }))}
              dir="ltr"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.paymentMethod}</label>
            <SelectField value={method} onChange={setMethod} options={copy.methods} />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-base font-medium text-[#64748B]">{copy.notes}</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={copy.notePlaceholder}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-[#D7E2EA] px-8 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-slate-50"
          >
            {copy.cancel}
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-2xl bg-brand px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <Printer size={16} />
            {copy.confirm}
          </button>
        </div>
      </div>
    </div>
  )
}
