import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Plus,
  Printer,
  Save,
  Trash2,
} from 'lucide-react'
import AddServiceModal, { type ServiceInput } from './AddServiceModal'

type Service = ServiceInput & {
  id: number
}

const INPUT_CLASS =
  'h-12 w-full rounded-2xl border border-[#D7E2EA] bg-white px-4 text-sm text-[#1F2937] outline-none transition placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:ring-4 focus:ring-[#0F766E]/10'

const SELECT_CLASS = `${INPUT_CLASS} appearance-none pe-11`

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[22px] border border-[#D7E2EA] bg-white px-7 py-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
      <h2 className="text-[1.65rem] font-bold text-[#1F2937]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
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

function SummaryRow({
  label,
  value,
  valueClassName = '',
}: {
  label: string
  value: string
  valueClassName?: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-[#64748B]">{label}</span>
      <span className={`font-medium text-[#1F2937] ${valueClassName}`}>{value}</span>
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

function roundCurrency(value: number) {
  return Math.round(value * 100) / 100
}

export default function AddInvoicePage() {
  const { t, i18n } = useTranslation('translation')
  const isRTL = i18n.language === 'ar'

  const copy = isRTL
    ? {
        summarySubtitle: 'الحساب النهائي للمريض والتأمين',
        finalPatientTotal: 'المجموع النهائي (على المريض)',
        invoiceTypeInsurance: 'تأمين',
        invoiceTypeCash: 'نقدي',
        paymentUnpaid: 'غير مدفوع',
        paymentPaid: 'مدفوع',
        paymentPartial: 'مدفوع جزئياً',
        patientNamePlaceholder: 'ادخل اسم المريض',
        insuranceCoverage: 'مساهمة شركة التأمين',
        coveragePct: 'نسبة التغطية(%)',
        printInvoice: 'طباعة',
        draft: 'حفظ كمسودة',
        serviceDescription: 'زيارة متابعة روتينية',
        serviceName: 'كشف استشاري',
      }
    : {
        summarySubtitle: 'Final patient and insurance balance',
        finalPatientTotal: 'Final total (patient)',
        invoiceTypeInsurance: 'Insurance',
        invoiceTypeCash: 'Cash',
        paymentUnpaid: 'Unpaid',
        paymentPaid: 'Paid',
        paymentPartial: 'Partially paid',
        patientNamePlaceholder: 'Enter patient name',
        insuranceCoverage: 'Insurance contribution',
        coveragePct: 'Coverage (%)',
        printInvoice: 'Print',
        draft: 'Save Draft',
        serviceDescription: 'Routine follow-up visit',
        serviceName: 'Consultation',
      }

  const [invoiceDate, setInvoiceDate] = useState('')
  const [invoiceType, setInvoiceType] = useState('insurance')
  const [invoiceTime, setInvoiceTime] = useState(isRTL ? '9:00 ص' : '9:00 AM')
  const [paymentStatus, setPaymentStatus] = useState('unpaid')
  const [patientName, setPatientName] = useState(isRTL ? 'محمد العتيبي' : 'Mohammed Alotaibi')
  const [doctorName, setDoctorName] = useState(isRTL ? 'محمد العتيبي' : 'Dr. Mohammed Alotaibi')
  const [insuranceCompany, setInsuranceCompany] = useState(isRTL ? 'ميدغلف' : 'Medgulf')
  const [coveragePct, setCoveragePct] = useState(90)
  const [discountAmount, setDiscountAmount] = useState(0)
  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      name: copy.serviceName,
      description: copy.serviceDescription,
      price: 300,
      qty: 1,
    },
  ])
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false)

  const invoiceTypeOptions = [
    { value: 'insurance', label: copy.invoiceTypeInsurance },
    { value: 'cash', label: copy.invoiceTypeCash },
  ]

  const paymentStatusOptions = [
    { value: 'unpaid', label: copy.paymentUnpaid },
    { value: 'paid', label: copy.paymentPaid },
    { value: 'partial', label: copy.paymentPartial },
  ]

  const timeOptions = isRTL
    ? ['9:00 ص', '10:30 ص', '12:00 م', '2:00 م']
    : ['9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM']

  const doctorOptions = isRTL
    ? ['محمد العتيبي', 'عبدالله القحطاني', 'نوف الشريف']
    : ['Dr. Mohammed Alotaibi', 'Dr. Abdullah Alqahtani', 'Dr. Nouf Alsharif']

  const insuranceOptions = isRTL
    ? ['ميدغلف', 'بوبا', 'التعاونية', 'ملاذ']
    : ['Medgulf', 'Bupa', 'Tawuniya', 'Malath']

  const subtotal = roundCurrency(services.reduce((acc, cur) => acc + cur.price * cur.qty, 0))
  const safeDiscount = Math.min(discountAmount, subtotal)
  const netServices = roundCurrency(subtotal - safeDiscount)
  const tax = roundCurrency(netServices * 0.15)
  const normalizedCoverage = Math.max(0, Math.min(coveragePct, 100)) / 100
  const insuranceShare = roundCurrency(netServices * normalizedCoverage)
  const patientBase = roundCurrency(netServices - insuranceShare)
  const patientTotal = roundCurrency(patientBase + tax)

  const formatMoney = (value: number) =>
    value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })

  const displayCurrency = (value: number) => (isRTL ? `${formatMoney(value)} ر.س` : `SAR ${formatMoney(value)}`)

  const removeService = (id: number) => setServices((current) => current.filter((service) => service.id !== id))

  const handleAddService = (service: ServiceInput) => {
    setServices((current) => [...current, { id: Date.now(), ...service }])
    setIsAddServiceOpen(false)
  }

  return (
    <div className="space-y-6">
      <div dir="ltr" className="grid grid-cols-1 gap-6 xl:grid-cols-[290px_minmax(0,1fr)]">
        <aside dir={isRTL ? 'rtl' : 'ltr'} className="xl:sticky xl:top-6 xl:self-start">
          <div className="overflow-hidden rounded-[22px] border border-[#D7E2EA] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="bg-brand px-6 py-7 text-center text-white">
              <h2 className="text-[1.7rem] font-bold">{t('invoices.summary.title')}</h2>
              <p className="mt-2 text-sm text-white/80">{copy.summarySubtitle}</p>
            </div>

            <div className="space-y-4 px-6 py-6">
              <SummaryRow label={t('invoices.summary.subtotal')} value={displayCurrency(subtotal)} />

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-[#64748B]">{t('invoices.summary.discount')}</span>
                <input
                  type="number"
                  min={0}
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                  className="h-10 w-16 rounded-xl border border-[#D7E2EA] bg-[#F8FAFC] px-2 text-center text-sm text-[#1F2937] outline-none focus:border-[#0F766E]"
                />
              </div>

              <SummaryRow label={`${t('invoices.summary.tax')} (15%)`} value={displayCurrency(tax)} />
              <SummaryRow
                label={`${copy.insuranceCoverage} (${Math.round(normalizedCoverage * 100)}%)`}
                value={displayCurrency(insuranceShare)}
                valueClassName="text-brand font-bold"
              />

              <div className="border-t border-dashed border-[#D7E2EA] pt-5">
                <p className="text-center text-sm text-[#475569]">{copy.finalPatientTotal}</p>
                <p className="mt-2 text-center text-[2rem] font-extrabold leading-none text-brand">
                  {displayCurrency(patientTotal)}
                </p>
              </div>
            </div>

            <div className="bg-[#F4FAF8] px-6 py-6">
              <button className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand text-sm font-semibold text-white transition-opacity hover:opacity-90">
                <CheckCircle2 size={18} />
                {t('invoices.actions.issueInvoice')}
              </button>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#D7E2EA] bg-white text-sm font-medium text-[#475569] transition-colors hover:bg-slate-50">
                  <Save size={16} />
                  {copy.draft}
                </button>
                <button className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#D7E2EA] bg-white text-sm font-medium text-[#475569] transition-colors hover:bg-slate-50">
                  <Printer size={16} />
                  {copy.printInvoice}
                </button>
              </div>

              <button className="mt-6 block w-full text-center text-base font-medium text-[#EF4444]">
                {t('invoices.actions.cancel')}
              </button>
            </div>
          </div>
        </aside>

        <main dir={isRTL ? 'rtl' : 'ltr'} className="space-y-6">
          <SectionCard title={t('invoices.form.invoiceInfo')}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField label={t('invoices.form.number')}>
                <input
                  readOnly
                  value="INV-2025-0892"
                  dir="ltr"
                  className={`${INPUT_CLASS} font-semibold text-brand`}
                />
              </FormField>

              <FormField label={t('invoices.form.date')}>
                <div className="relative">
                  <input
                    type="text"
                    dir="ltr"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    placeholder="mm/dd/yyyy"
                    className={`${INPUT_CLASS} pe-12`}
                  />
                  <CalendarDays size={18} className="pointer-events-none absolute inset-y-0 end-4 my-auto text-[#1F2937]" />
                </div>
              </FormField>

              <FormField label={t('invoices.form.type')}>
                <SelectField value={invoiceType} onChange={setInvoiceType} options={invoiceTypeOptions} />
              </FormField>

              <FormField label={t('invoices.form.time')}>
                <SelectField
                  value={invoiceTime}
                  onChange={setInvoiceTime}
                  options={timeOptions.map((value) => ({ value, label: value }))}
                  dir="ltr"
                />
              </FormField>

              <FormField label={t('invoices.form.paymentStatus')} className="md:col-span-2">
                <SelectField
                  value={paymentStatus}
                  onChange={setPaymentStatus}
                  options={paymentStatusOptions}
                />
              </FormField>
            </div>
          </SectionCard>

          <SectionCard title={t('invoices.form.patientInfo')}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField label={t('invoices.form.patientName')} className="md:col-span-2">
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={copy.patientNamePlaceholder}
                  className={INPUT_CLASS}
                />
              </FormField>

              <FormField label={t('invoices.form.doctor')} className="md:col-span-2">
                <SelectField
                  value={doctorName}
                  onChange={setDoctorName}
                  options={doctorOptions.map((value) => ({ value, label: value }))}
                />
              </FormField>

              <FormField label={t('invoices.form.insurance')}>
                <SelectField
                  value={insuranceCompany}
                  onChange={setInsuranceCompany}
                  options={insuranceOptions.map((value) => ({ value, label: value }))}
                />
              </FormField>

              <FormField label={copy.coveragePct}>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={coveragePct}
                  onChange={(e) => setCoveragePct(Number(e.target.value) || 0)}
                  className={INPUT_CLASS}
                />
              </FormField>
            </div>
          </SectionCard>

          <SectionCard title={t('invoices.form.servicesTitle')}>
            <div className="mb-5 flex justify-start">
              <button
                onClick={() => setIsAddServiceOpen(true)}
                className="flex h-11 items-center gap-2 rounded-2xl bg-brand px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <Plus size={16} />
                {t('invoices.form.addService')}
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-sm" dir={isRTL ? 'rtl' : 'ltr'}>
                  <thead className="bg-[#EEF5F2] text-[#334155]">
                    <tr>
                      <th className="px-6 py-4 text-start text-base font-bold">{t('invoices.table.services')}</th>
                      <th className="px-6 py-4 text-start text-base font-bold">{t('invoices.form.modal.description')}</th>
                      <th className="px-6 py-4 text-start text-base font-bold">{t('invoices.table.price')}</th>
                      <th className="px-6 py-4 text-start text-base font-bold">{t('invoices.table.total')}</th>
                      <th className="w-14 px-4 py-4" />
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E2E8F0] bg-white">
                    {services.map((service) => (
                      <tr key={service.id}>
                        <td className="px-6 py-5 text-start text-base text-[#1F2937]">{service.name}</td>
                        <td className="px-6 py-5 text-start text-base text-[#334155]">{service.description}</td>
                        <td className="px-6 py-5 text-start text-base text-[#334155]">{formatMoney(service.price)}</td>
                        <td className="px-6 py-5 text-start text-base font-bold text-brand">
                          {displayCurrency(service.price * service.qty)}
                        </td>
                        <td className="px-4 py-5 text-center">
                          <button
                            onClick={() => removeService(service.id)}
                            className="text-[#EF4444] transition-colors hover:text-[#DC2626]"
                            aria-label="Remove service"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </SectionCard>
        </main>
      </div>

      <AddServiceModal
        isOpen={isAddServiceOpen}
        onClose={() => setIsAddServiceOpen(false)}
        onAdd={handleAddService}
        defaultServiceName={copy.serviceName}
        defaultDescription={copy.serviceDescription}
      />
    </div>
  )
}
