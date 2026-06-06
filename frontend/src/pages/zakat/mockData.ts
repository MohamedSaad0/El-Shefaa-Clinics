// ---------------------------------------------------------------------------
// Mock data for the ZATCA / Zakat Authority Link page
// ---------------------------------------------------------------------------

export type ZatcaInvoiceType = 'simplified' | 'standard'
export type ZatcaInvoiceStatus = 'accepted'

export interface ZatcaInvoice {
  id: string
  invoiceNumber: string
  time: string
  type: ZatcaInvoiceType
  uuid: string
  status: ZatcaInvoiceStatus
}

export interface CsrCertificate {
  solutionId: string
  expiryDate: string
  expiryLabel: string
  environment: 'production'
}

// ── ZATCA Invoices ─────────────────────────────────────────────────────────

export const zatcaInvoices: ZatcaInvoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2025-0892',
    time: '١٥ ص',
    type: 'simplified',
    uuid: '550e8400-e29b-41d4-a716...',
    status: 'accepted',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2025-0891',
    time: '٩:٤٥ ص',
    type: 'simplified',
    uuid: 'a4f12300-d12a-4c8b-9f21...',
    status: 'accepted',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2025-0890',
    time: '٨:٣٠ ص',
    type: 'standard',
    uuid: 'b2c45611-c99f-4e7a-8d33...',
    status: 'accepted',
  },
]

// ── CSR Certificate ────────────────────────────────────────────────────────

export const csrCertificate: CsrCertificate = {
  solutionId: 'KSA-ZATCA-MED-0014298',
  expiryDate: '١٥ مايو ٢٠٢٦',
  expiryLabel: 'سارية',
  environment: 'production',
}

// ── CSR Form defaults ──────────────────────────────────────────────────────

export interface CsrFormData {
  commonName: string
  orgName: string
  orgUnit: string
  country: string
  taxCategory: string
  address: string
  b2c: boolean
  b2b: boolean
}

export const defaultCsrForm: CsrFormData = {
  commonName: 'Al-Shifa Medical Center',
  orgName: 'مركز الشفاء الطبي',
  orgUnit: 'IT Department',
  country: 'SA',
  taxCategory: 'healthCare',
  address: 'الرياض المملكة العربية السعودية',
  b2c: true,
  b2b: false,
}
