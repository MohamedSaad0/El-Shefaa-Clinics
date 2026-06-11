import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  BadgeCheck,
  ChevronDown,
  FileText,
  Printer,
  Trash2,
} from 'lucide-react'
import { insuranceClaims } from './mockData'
import AddServiceModal, { type ServiceInput } from './AddServiceModal'

type ClaimService = ServiceInput & {
  id: number
}

type ClaimDesignCopy = {
  pageTitle: string
  approvalNumber: string
  approvalDate: string
  patientInfo: string
  fileNumber: string
  claimInfo: string
  provider: string
  serviceDate: string
  coveredServices: string
  financialSummary: string
  totalClaim: string
  insuranceCoverage: string
  patientShare: string
  netAmount: string
  addService: string
  downloadPdf: string
  printClaim: string
  patientAvatar: string
  defaultServiceName: string
  defaultDescription: string
  staticClaimNumber: string
  staticNphiesId: string
  staticInsuranceCompany: string
  staticSendDate: string
  staticProvider: string
  staticServiceDate: string
  staticApprovalNumber: string
  staticApprovalDate: string
  staticPatientName: string
  staticFileNumber: string
}

const STATUS_STYLES = {
  accepted: 'bg-[#ECFFF3] text-[#0B8B53]',
  review: 'bg-[#FFF7D6] text-[#B7791F]',
  rejected: 'bg-[#FFE8E8] text-[#D14343]',
} as const

function FreshCard({
  title,
  titleClassName = 'text-[#0F766E]',
  children,
}: {
  title: string
  titleClassName?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-[22px] border border-[#D7E2EA] bg-white px-7 py-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
      <div className="flex justify-start">
        <h2 className={`text-[1.85rem] font-bold leading-none ${titleClassName}`}>{title}</h2>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function ClaimInfoCell({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="text-start">
      <p className="text-sm font-medium text-[#64748B]">{label}</p>
      <p className="mt-2 text-[1.1rem] font-semibold text-[#1F2937]">
        {value}
      </p>
    </div>
  )
}

function SummaryLine({
  label,
  value,
  valueClassName = '',
}: {
  label: string
  value: string
  valueClassName?: string
}) {
  return (
    <div className="flex items-start justify-between gap-3 text-[0.97rem]">
      <span className="text-[#E5F2ED]">{label}</span>
      <span className={`font-medium text-white ${valueClassName}`}>{value}</span>
    </div>
  )
}

function formatMoney(value: number, isRTL: boolean) {
  const amount = value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return isRTL ? `${amount} ر.س` : `SAR ${amount}`
}

export default function InsuranceClaimDetailPage() {
  const { t, i18n } = useTranslation('translation')
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'

  const claim = useMemo(() => insuranceClaims.find((entry) => entry.id === id), [id])

  const copy: ClaimDesignCopy = isRTL
    ? {
        pageTitle: 'تفاصيل المطالبه التأمينيه',
        approvalNumber: 'رقم الموافقه',
        approvalDate: 'تاريخ الموافقه',
        patientInfo: 'معلومات المريض',
        fileNumber: 'رقم الملف',
        claimInfo: 'معلومات المطالبه',
        provider: 'مزود الخدمه',
        serviceDate: 'تاريخ الخدمه',
        coveredServices: 'الخدمات المشموله',
        financialSummary: 'الملخص المالي',
        totalClaim: 'إجمالي المطالبه',
        insuranceCoverage: 'تغطية التأمين (80%)',
        patientShare: 'مساهمة المريض (20%)',
        netAmount: 'صافي المبلغ',
        addService: 'إضافة خدمه',
        downloadPdf: 'تحميل pdf',
        printClaim: 'طباعه المطالبه',
        patientAvatar: 'MA',
        defaultServiceName: 'كشف استشاري',
        defaultDescription: 'زيارة متابعة روتينية',
        staticClaimNumber: 'CLM-88742-2025',
        staticNphiesId: 'NPH-4455-889',
        staticInsuranceCompany: 'بكير السعودي',
        staticSendDate: '12 أكتوبر 2024',
        staticProvider: 'مستشفى المواساه - الرياض',
        staticServiceDate: '10 أكتوبر 2024',
        staticApprovalNumber: 'APP-9021-X',
        staticApprovalDate: '14 أكتوبر 2024',
        staticPatientName: 'محمد العتيبي',
        staticFileNumber: 'MRN-55829',
      }
    : {
        pageTitle: 'Insurance Claim Details',
        approvalNumber: 'Approval No.',
        approvalDate: 'Approval Date',
        patientInfo: 'Patient Information',
        fileNumber: 'File Number',
        claimInfo: 'Claim Information',
        provider: 'Provider',
        serviceDate: 'Service Date',
        coveredServices: 'Covered Services',
        financialSummary: 'Financial Summary',
        totalClaim: 'Total Claim',
        insuranceCoverage: 'Insurance Coverage (80%)',
        patientShare: 'Patient Share (20%)',
        netAmount: 'Net Amount',
        addService: 'Add Service',
        downloadPdf: 'Download PDF',
        printClaim: 'Print Claim',
        patientAvatar: 'MA',
        defaultServiceName: 'Consultation',
        defaultDescription: 'Routine follow-up visit',
        staticClaimNumber: 'CLM-88742-2025',
        staticNphiesId: 'NPH-4455-889',
        staticInsuranceCompany: 'Bakir Saudi',
        staticSendDate: '12 October 2024',
        staticProvider: 'Al Mouwasat Hospital - Riyadh',
        staticServiceDate: '10 October 2024',
        staticApprovalNumber: 'APP-9021-X',
        staticApprovalDate: '14 October 2024',
        staticPatientName: 'Mohammed Alotaibi',
        staticFileNumber: 'MRN-55829',
      }

  const [services, setServices] = useState<ClaimService[]>([
    {
      id: 1,
      name: copy.defaultServiceName,
      description: copy.defaultDescription,
      price: 300,
      qty: 1,
    },
  ])
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false)

  if (!claim) {
    return (
      <div className="p-6">
        <p className="text-gray-700">{t('invoices.claims.notFound') || 'Claim not found'}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 rounded-lg bg-brand px-4 py-2 text-white"
        >
          {t('common.back') || 'Back'}
        </button>
      </div>
    )
  }

  const displayedClaimNumber = claim.claimNumber || copy.staticClaimNumber
  const claimStatusLabel = t(`invoices.claims.claimStatus.${claim.status}`)

  const summaryTotal = 1030
  const summaryCoverage = 824
  const summaryPatient = 206
  const summaryNet = 1030

  const handleAddService = (service: ServiceInput) => {
    setServices((current) => [...current, { id: Date.now(), ...service }])
    setIsAddServiceOpen(false)
  }

  const removeService = (serviceId: number) => {
    setServices((current) => current.filter((service) => service.id !== serviceId))
  }

  return (
    <div className="space-y-6">
      <div dir="ltr" className="grid grid-cols-[286px_minmax(0,1fr)] items-start gap-12">
        <section
          dir={isRTL ? 'rtl' : 'ltr'}
          className="rounded-[18px] border border-[#D8E2EA] bg-[#EEF4F2] px-5 py-4 shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
        >
          <div className="grid grid-cols-[1fr_1fr_54px] items-center gap-5">
            <div className="text-start">
              <p className="text-[0.82rem] text-[#6B7280]">{copy.approvalNumber}</p>
              <p dir="ltr" className="mt-2 text-[1.05rem] font-medium text-[#1F2937]">
                {copy.staticApprovalNumber}
              </p>
            </div>
            <div className="text-start">
              <p className="text-[0.82rem] text-[#6B7280]">{copy.approvalDate}</p>
              <p className="mt-2 text-[1.05rem] font-medium text-[#1F2937]">
                {copy.staticApprovalDate}
              </p>
            </div>
            <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-brand text-white">
              <BadgeCheck size={20} />
            </div>
          </div>
        </section>

        <div dir={isRTL ? 'rtl' : 'ltr'} className="flex items-start justify-start gap-4 pt-1">
          <div className={`rounded-full px-4 py-1 text-[0.82rem] font-semibold ${STATUS_STYLES[claim.status]}`}>
            {claimStatusLabel}
          </div>
          <div className="text-end">
            <h1 className="text-[2.15rem] font-bold leading-none text-[#162033]">{copy.pageTitle}</h1>
            <p dir="ltr" className="mt-4 text-[1.15rem] tracking-[0.04em] text-[#64748B]">
              {displayedClaimNumber}
            </p>
          </div>
        </div>
      </div>

      <div dir="ltr" className="grid grid-cols-[310px_minmax(0,1fr)] gap-6">
        <aside dir={isRTL ? 'rtl' : 'ltr'} className="space-y-6">
          <section className="rounded-[22px] border border-[#D7E2EA] bg-white px-6 py-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <h2 className="text-start text-[1.55rem] font-bold text-[#162033]">{copy.patientInfo}</h2>
            <div className="mt-7 flex items-start justify-between gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E6EFEB] text-lg font-bold text-brand">
                {copy.patientAvatar}
              </div>
              <div className="flex-1 text-start">
                <p className="text-[1.65rem] font-bold text-[#162033]">{copy.staticPatientName}</p>
                <p className="mt-2 text-sm text-[#64748B]">
                  {copy.fileNumber}: <span dir="ltr">{copy.staticFileNumber}</span>
                </p>
              </div>

            </div>
          </section>

          <section className="rounded-[22px] bg-brand px-6 py-7 shadow-[0_24px_46px_rgba(15,118,110,0.2)]">
            <h2 className="text-start text-[1.5rem] font-bold text-white">{copy.financialSummary}</h2>
            <div className="mt-8 space-y-4">
              <SummaryLine label={copy.totalClaim} value={formatMoney(summaryTotal, isRTL)} />
              <SummaryLine label={copy.insuranceCoverage} value={formatMoney(summaryCoverage, isRTL)} />
              <SummaryLine label={copy.patientShare} value={formatMoney(summaryPatient, isRTL)} />
              <div className="border-t border-white/20 pt-4">
                <SummaryLine
                  label={copy.netAmount}
                  value={formatMoney(summaryNet, isRTL)}
                  valueClassName="text-[1rem] font-semibold"
                />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-[#D7E2EA] bg-white px-4 text-sm font-medium text-[#475569] transition-colors hover:bg-slate-50">
              <Printer size={17} />
              {copy.printClaim}
            </button>
            <button className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-brand px-4 text-sm font-medium text-white transition-opacity hover:opacity-90">
              <FileText size={17} />
              {copy.downloadPdf}
            </button>
          </div>
        </aside>

        <main dir={isRTL ? 'rtl' : 'ltr'} className="space-y-6">
          <FreshCard title={copy.claimInfo}>
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              <ClaimInfoCell label={t('invoices.claims.claimNumber')} value={copy.staticClaimNumber} />
              <ClaimInfoCell label={t('invoices.claims.nphiesId')} value={copy.staticNphiesId} />
              <ClaimInfoCell label={t('invoices.claims.sendDate')} value={copy.staticSendDate} />
              <ClaimInfoCell label={t('invoices.claims.insuranceCompany')} value={copy.staticInsuranceCompany} />
              <ClaimInfoCell label={copy.provider} value={copy.staticProvider} />
              <ClaimInfoCell label={copy.serviceDate} value={copy.staticServiceDate} />
            </div>
          </FreshCard>

          <FreshCard title={copy.coveredServices} titleClassName="text-[#162033]">
            <div className="mb-6 flex justify-start">
              <button
                onClick={() => setIsAddServiceOpen(true)}
                className="flex h-11 items-center gap-2 rounded-[12px] bg-brand px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <span className="text-base leading-none">+</span>
                {copy.addService}
              </button>
            </div>

            <div className="overflow-hidden rounded-[18px] border border-[#E3EBF0]">
              <table className="w-full text-sm" dir={isRTL ? 'rtl' : 'ltr'}>
                <thead className="bg-[#F2F7F4]">
                  <tr className="text-[#374151]">
                    <th className="px-6 py-4 text-start text-[1.05rem] font-bold">{t('invoices.table.services')}</th>
                    <th className="px-6 py-4 text-start text-[1.05rem] font-bold">{t('invoices.form.modal.description')}</th>
                    <th className="px-6 py-4 text-start text-[1.05rem] font-bold">{t('invoices.table.price')}</th>
                    <th className="px-6 py-4 text-start text-[1.05rem] font-bold">{t('invoices.table.total')}</th>
                    <th className="w-14 px-4 py-4" />
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {services.map((service) => (
                    <tr key={service.id} className="border-t border-[#E4EBF1]">
                      <td className="px-6 py-5 text-start text-[1.05rem] text-[#1F2937]">
                        <div className="flex items-center gap-2">
                          <span>{service.name}</span>
                          <ChevronDown size={18} className="text-[#1F2937]" />
                        </div>
                      </td>
                      <td className="px-6 py-5 text-start text-[1.05rem] text-[#334155]">{service.description}</td>
                      <td className="px-6 py-5 text-start text-[1.05rem] text-[#334155]">
                        {service.price.toLocaleString('en-US')}
                      </td>
                      <td className="px-6 py-5 text-start text-[1.05rem] font-bold text-brand">
                        {formatMoney(service.price * service.qty, isRTL)}
                      </td>
                      <td className="px-4 py-5 text-center">
                        <button
                          onClick={() => removeService(service.id)}
                          className="text-[#EF4444] transition-colors hover:text-[#D92D20]"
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
          </FreshCard>
        </main>
      </div>

      <AddServiceModal
        isOpen={isAddServiceOpen}
        onClose={() => setIsAddServiceOpen(false)}
        onAdd={handleAddService}
        defaultServiceName={copy.defaultServiceName}
        defaultDescription={copy.defaultDescription}
      />
    </div>
  )
}
