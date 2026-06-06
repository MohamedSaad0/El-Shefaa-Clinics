// ---------------------------------------------------------------------------
// Mock data for the Invoices & Insurance page (الفواتير والتأمين)
// ---------------------------------------------------------------------------

export type InvoiceStatus = 'paid' | 'partial' | 'suspended' | 'unpaid'
export type ZatcaStatus = 'sent' | 'pending'
export type ClaimStatus = 'accepted' | 'review' | 'rejected'
export type AccountStatus = 'due' | 'settled'

export interface Invoice {
  id: string
  invoiceNumber: string
  patientName: string
  date: string
  services: string
  amount: number
  tax: number
  total: number
  insurance: string
  status: InvoiceStatus
  zatcaStatus: ZatcaStatus
}

export interface InsuranceClaim {
  id: string
  claimNumber: string
  patient: string
  insuranceCompany: string
  sendDate: string
  amount: number
  nphiesId: string
  status: ClaimStatus
}

export interface PatientAccount {
  id: string
  patient: string
  totalInvoices: number
  totalPaid: number
  remaining: number
  lastPayment: string
  status: AccountStatus
}

export interface DoctorEntitlement {
  id: string
  doctor: string
  specialty: string
  serviceCount: number
  totalRevenue: number
  commissionPct: number
  totalEntitlement: number
  prepaid: number
  remaining: number
}

export interface ExpenseRecord {
  id: string
  date: string
  doctor: string
  amount: number
  paymentMethod: string
  notes: string
}

// ── Invoices ───────────────────────────────────────────────────────────────

export const invoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2025-0892',
    patientName: 'محمد العتيبي',
    date: '٧/٠٥/٢٥',
    services: 'استشارة + تحاليل',
    amount: 400,
    tax: 24,
    total: 424,
    insurance: 'بكير ٨٪',
    status: 'paid',
    zatcaStatus: 'sent',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2025-0894',
    patientName: 'ليلى السعيد',
    date: '٨/٠٥/٢٥',
    services: 'استشارة + علاج',
    amount: 425,
    tax: 75,
    total: 500,
    insurance: 'ميدغلف ٩٪',
    status: 'paid',
    zatcaStatus: 'sent',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2025-0895',
    patientName: 'عبدالله الشهراني',
    date: '٩/٠٥/٢٥',
    services: 'تخطيط قلب + متابعة',
    amount: 200,
    tax: 40,
    total: 240,
    insurance: 'بدون',
    status: 'partial',
    zatcaStatus: 'sent',
  },
  {
    id: '4',
    invoiceNumber: 'INV-2025-0896',
    patientName: 'نورا الأحمدي',
    date: '١/٠٥/٢٥',
    services: 'متابعة حمل',
    amount: 415,
    tax: 60,
    total: 475,
    insurance: 'بدون',
    status: 'paid',
    zatcaStatus: 'sent',
  },
  {
    id: '5',
    invoiceNumber: 'INV-2025-0897',
    patientName: 'سلمان الجهني',
    date: '١١/٠٥/٢٥',
    services: 'استشارة',
    amount: 215,
    tax: 55,
    total: 330,
    insurance: 'توكيل ٧٥٪',
    status: 'suspended',
    zatcaStatus: 'sent',
  },
]

// ── Insurance Claims ────────────────────────────────────────────────────────

export const insuranceClaims: InsuranceClaim[] = [
  {
    id: '1',
    claimNumber: 'CLM-2025-0341',
    patient: 'محمد العتيبي',
    insuranceCompany: 'بكير السعودي',
    sendDate: '٦/٠٥/٢٥',
    amount: 320,
    nphiesId: 'NPH-88421-KSA',
    status: 'accepted',
  },
  {
    id: '2',
    claimNumber: 'CLM-2025-0340',
    patient: 'نورة الشمري',
    insuranceCompany: 'ميدغلف',
    sendDate: '٥/٠٥/٢٥',
    amount: 720,
    nphiesId: 'NPH-88419-KSA',
    status: 'review',
  },
  {
    id: '3',
    claimNumber: 'CLM-2025-0338',
    patient: 'ريم الحربي',
    insuranceCompany: 'توكيل',
    sendDate: '٣/٠٥/٢٥',
    amount: 262.5,
    nphiesId: 'NPH-88401-KSA',
    status: 'rejected',
  },
]

// ── Patient Accounts ────────────────────────────────────────────────────────

export const patientAccounts: PatientAccount[] = [
  {
    id: '1',
    patient: 'محمد سالم العتيبي',
    totalInvoices: 4200,
    totalPaid: 3500,
    remaining: 700,
    lastPayment: '٦/٠٥/٢٥',
    status: 'due',
  },
  {
    id: '2',
    patient: 'نورة فهد الشمري',
    totalInvoices: 1200,
    totalPaid: 1200,
    remaining: 0,
    lastPayment: '٥/٠٥/٢٥',
    status: 'settled',
  },
  {
    id: '3',
    patient: 'أحمد علي القحطاني',
    totalInvoices: 2800,
    totalPaid: 1500,
    remaining: 1300,
    lastPayment: '٤/٠٥/٢٥',
    status: 'due',
  },
  {
    id: '4',
    patient: 'فاطمة عبدالله السبيعي',
    totalInvoices: 950,
    totalPaid: 950,
    remaining: 0,
    lastPayment: '٣/٠٥/٢٥',
    status: 'settled',
  },
]

// ── Doctor Entitlements ────────────────────────────────────────────────────

export const doctorEntitlements: DoctorEntitlement[] = [
  {
    id: 'MR-2024-00141',
    doctor: 'MR-2024-00141',
    specialty: 'قلب',
    serviceCount: 64,
    totalRevenue: 32000,
    commissionPct: 20,
    totalEntitlement: 6400,
    prepaid: 5000,
    remaining: 1400,
  },
  {
    id: 'MR-2024-00142',
    doctor: 'MR-2024-00142',
    specialty: 'رئة',
    serviceCount: 51,
    totalRevenue: 45000,
    commissionPct: 25,
    totalEntitlement: 11250,
    prepaid: 7000,
    remaining: 1250,
  },
  {
    id: 'MR-2024-00143',
    doctor: 'MR-2024-00143',
    specialty: 'كبد',
    serviceCount: 42,
    totalRevenue: 21000,
    commissionPct: 20,
    totalEntitlement: 4200,
    prepaid: 5000,
    remaining: 1400,
  },
  {
    id: 'MR-2024-00147',
    doctor: 'MR-2024-00147',
    specialty: 'باطنية',
    serviceCount: 38,
    totalRevenue: 19000,
    commissionPct: 20,
    totalEntitlement: 3800,
    prepaid: 5000,
    remaining: 0,
  },
]

// ── Expense Records ────────────────────────────────────────────────────────

export const expenseRecords: ExpenseRecord[] = [
  {
    id: '1',
    date: '٠٨/٠٥/٢٠٢٥',
    doctor: 'د. سارة الزهراني',
    amount: 5000,
    paymentMethod: 'تحويل بنكي (IBAN)',
    notes: 'تسوية جزئية لشهر مايو',
  },
  {
    id: '2',
    date: '٠٥/٠٥/٢٠٢٥',
    doctor: 'د. خالد الدوسري',
    amount: 10000,
    paymentMethod: 'شيك بنكي',
    notes: 'صرف مستحقات متأخرة',
  },
]
