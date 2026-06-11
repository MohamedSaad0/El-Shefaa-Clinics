import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FileText, Printer } from 'lucide-react'
import { patientAccounts } from './mockData'

type StatementInvoiceRow = {
  id: string
  invoiceNumber: string
  date: string
  serviceDescription: string
  amount: number
  status: 'paid' | 'overdue'
}

type StatementPaymentRow = {
  id: string
  date: string
  amount: number
  paymentMethod: string
  notes: string
}

const ROW_STATUS_STYLES = {
  paid: 'bg-[#E9FFF1] text-[#08A05C]',
  overdue: 'bg-[#FFE7E7] text-[#F04438]',
} as const

function SummaryCard({
  title,
  value,
  accent,
}: {
  title: string
  value: string
  accent: string
}) {
  return (
    <div className="relative overflow-hidden rounded-[18px] border border-[#D7E2EA] bg-white px-7 py-7 shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="absolute inset-y-0 left-0 w-1.5" style={{ backgroundColor: accent }} />
      <p className="text-end text-[2.25rem] font-bold leading-none text-[#162033]">{value}</p>
      <p className="mt-3 text-end text-sm text-[#94A3B8]">{title}</p>
    </div>
  )
}

function SectionCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-[22px] border border-[#D7E2EA] bg-white px-5 py-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
      <h2 className="text-start text-[1.9rem] font-bold text-[#162033]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export default function PatientAccountStatementPage() {
  const { i18n, t } = useTranslation('translation')
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'

  const account = useMemo(() => patientAccounts.find((entry) => entry.id === id), [id])

  const copy = isRTL
    ? {
        patientInfo: 'معلومات المريض',
        fileNumber: 'رقم الملف',
        dueStatus: 'مستحق',
        downloadPdf: 'تحميل pdf',
        printStatement: 'طباعه كشف الحساب',
        totalPaid: 'إجمالي المدفوع',
        totalInvoices: 'إجمالي الفواتير',
        remainingBalance: 'الرصيد المتبقي',
        invoiceHistory: 'سجل الفواتير',
        paymentHistory: 'سجل المدفوعات',
        invoiceTable: {
          invoiceNumber: 'رقم الفاتوره',
          date: 'التاريخ',
          serviceDescription: 'وصف الخدمه',
          amount: 'المبلغ',
          status: 'الحاله',
          actions: 'إجراءات',
        },
        paymentTable: {
          date: 'التاريخ',
          amount: 'المبلغ المصروف',
          paymentMethod: 'طريقة الصرف',
          notes: 'ملاحظات',
        },
        invoiceStatus: {
          paid: 'مدفوع',
          overdue: 'متأخر',
        },
        print: 'طباعه',
        fallbackName: 'محمد العتيبي',
        recordNumber: 'MRN-55829',
      }
    : {
        patientInfo: 'Patient Information',
        fileNumber: 'File Number',
        dueStatus: 'Due',
        downloadPdf: 'Download PDF',
        printStatement: 'Print Statement',
        totalInvoices: 'Total Invoices',
        totalPaid: 'Total Paid',
        remainingBalance: 'Remaining Balance',
        invoiceHistory: 'Invoice History',
        paymentHistory: 'Payment History',
        invoiceTable: {
          invoiceNumber: 'Invoice Number',
          date: 'Date',
          serviceDescription: 'Service Description',
          amount: 'Amount',
          status: 'Status',
          actions: 'Actions',
        },
        paymentTable: {
          date: 'Date',
          amount: 'Amount Paid',
          paymentMethod: 'Payment Method',
          notes: 'Notes',
        },
        invoiceStatus: {
          paid: 'Paid',
          overdue: 'Overdue',
        },
        print: 'Print',
        fallbackName: 'Mohammed Alotaibi',
        recordNumber: 'MRN-55829',
      }

  if (!account) {
    return (
      <div className="p-6">
        <p className="text-gray-700">{t('invoices.claims.notFound') || 'Record not found'}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 rounded-lg bg-brand px-4 py-2 text-white"
        >
          {t('common.back') || 'Back'}
        </button>
      </div>
    )
  }

  const patientName = account.patient || copy.fallbackName
  const statusLabel = account.status === 'due' ? copy.dueStatus : t('invoices.patientAccounts.accountStatus.settled')

  const formatMoney = (value: number) =>
    `${value.toLocaleString(isRTL ? 'ar-SA' : 'en-US')} ${isRTL ? 'ر.س' : 'SAR'}`

  const invoiceRows: StatementInvoiceRow[] = [
    {
      id: '1',
      invoiceNumber: 'INV-2025-0892',
      date: isRTL ? '08/05/2025' : '05/08/2025',
      serviceDescription: isRTL ? 'استشاره طبيه باطنيه' : 'Internal medicine consultation',
      amount: 100,
      status: 'paid',
    },
    {
      id: '2',
      invoiceNumber: 'INV-2025-0134',
      date: isRTL ? '05/05/2025' : '05/05/2025',
      serviceDescription: isRTL ? 'استشاره طبيه - قلب' : 'Cardiology consultation',
      amount: 200,
      status: 'overdue',
    },
  ]

  const paymentRows: StatementPaymentRow[] = [
    {
      id: '1',
      date: isRTL ? '08/05/2025' : '05/08/2025',
      amount: 5000,
      paymentMethod: isRTL ? 'تحويل بنكي (IBAN)' : 'Bank Transfer (IBAN)',
      notes: isRTL ? 'اشعه' : 'Radiology',
    },
    {
      id: '2',
      date: isRTL ? '05/05/2025' : '05/05/2025',
      amount: 10000,
      paymentMethod: isRTL ? 'بطاقه مدى' : 'Mada Card',
      notes: isRTL ? 'دفعه مقدمه لعمليه جراحيه' : 'Advance payment for surgery',
    },
  ]

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="space-y-8">
      <div dir="ltr" className="flex items-start justify-between gap-6">
        <div dir={isRTL ? 'rtl' : 'ltr'} className="flex items-center gap-4">
          <button className="flex h-[52px] items-center gap-2 rounded-2xl border border-[#D7E2EA] bg-white px-8 text-sm font-medium text-[#64748B] transition-colors hover:bg-slate-50">
            <Printer size={17} />
            {copy.printStatement}
          </button>
          <button className="flex h-[52px] items-center gap-2 rounded-2xl bg-brand px-8 text-sm font-medium text-white transition-opacity hover:opacity-90">
            <FileText size={17} />
            {copy.downloadPdf}
          </button>
        </div>

        <div dir={isRTL ? 'rtl' : 'ltr'} className="flex items-start gap-5">

          <div className="flex mt-7 h-16 w-16 items-center justify-center rounded-full bg-[#E6EFEB] text-xl font-bold text-brand">
            MA
          </div>
          
          <div className="text-start">
            <p className="text-[1.35rem] text-[#475569]">{copy.patientInfo}</p>
            <p className="mt-2 text-[2.1rem] font-bold leading-none text-[#162033]">{patientName}</p>
            <p className="mt-3 text-sm text-[#64748B]">
              {copy.fileNumber}: <span dir="ltr">{copy.recordNumber}</span>
            </p>
          </div>

          <div className="mt-2 rounded-full px-4 py-1 text-sm font-semibold text-[#D48A00] bg-[#FFF0C7]">
            {statusLabel}
          </div>
        </div>
      </div>

      <div dir="ltr" className="grid grid-cols-3 gap-6">
        <SummaryCard title={copy.totalInvoices} value={formatMoney(account.totalInvoices)} accent="#0F766E" />
        <SummaryCard title={copy.totalPaid} value={formatMoney(account.totalPaid)} accent="#F08A24" />
        <SummaryCard title={copy.remainingBalance} value={formatMoney(account.remaining)} accent="#0F766E" />
      </div>

      <SectionCard title={copy.invoiceHistory}>
        <div className="overflow-hidden rounded-[18px] border border-[#E4EBF1]">
          <table className="w-full text-sm">
            <thead className="bg-[#F7FAFC]">
              <tr className="text-[#94A3B8]">
                <th className="px-6 py-4 text-center font-medium">{copy.invoiceTable.invoiceNumber}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.invoiceTable.date}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.invoiceTable.serviceDescription}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.invoiceTable.amount}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.invoiceTable.status}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.invoiceTable.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EBF1] bg-white">
              {invoiceRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-6 py-5 text-center font-semibold text-brand">{row.invoiceNumber}</td>
                  <td className="px-6 py-5 text-center text-[#0F766E]">{row.date}</td>
                  <td className="px-6 py-5 text-center font-medium text-[#162033]">{row.serviceDescription}</td>
                  <td className="px-6 py-5 text-center font-semibold text-brand">{formatMoney(row.amount)}</td>
                  <td className="px-6 py-5 text-center">
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${ROW_STATUS_STYLES[row.status]}`}>
                      {copy.invoiceStatus[row.status]}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button className="inline-flex items-center gap-2 rounded-xl border border-[#D7E2EA] px-5 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-slate-50">
                      <Printer size={15} />
                      {copy.print}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title={copy.paymentHistory}>
        <div className="overflow-hidden rounded-[18px] border border-[#E4EBF1]">
          <table className="w-full text-sm">
            <thead className="bg-[#F7FAFC]">
              <tr className="text-[#94A3B8]">
                <th className="px-6 py-4 text-center font-medium">{copy.paymentTable.date}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.paymentTable.paymentMethod}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.paymentTable.amount}</th>
                <th className="px-6 py-4 text-center font-medium">{copy.paymentTable.notes}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EBF1] bg-white">
              {paymentRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-6 py-5 text-center text-[#0F766E]">{row.date}</td>
                  <td className="px-6 py-5 text-center font-semibold text-brand">{formatMoney(row.amount)}</td>
                  <td className="px-6 py-5 text-center font-semibold text-[#162033]">{row.paymentMethod}</td>
                  <td className="px-6 py-5 text-center text-[#64748B]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  )
}
