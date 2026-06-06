// ---------------------------------------------------------------------------
// Mock data for the Dashboard (لوحة التحكم)
// ---------------------------------------------------------------------------

export interface RevenueMonth {
  month: string
  revenue: number  // thousands SAR
  claims: number   // thousands SAR
}

export interface InsuranceClaim {
  company: string
  count: number
  color: string
}

export interface Specialty {
  name: string
  value: number
  color: string
}

export interface TodayAppointment {
  id: string
  patient: string
  time: string
  status: 'confirmed' | 'waiting' | 'upcoming'
  doctor: string
  specialty: string
}

// ── Revenue Chart Data ─────────────────────────────────────────────────────

export const revenueData: RevenueMonth[] = [
  { month: 'ديسمبر', revenue: 62, claims: 38 },
  { month: 'يناير',  revenue: 58, claims: 32 },
  { month: 'فبراير', revenue: 65, claims: 36 },
  { month: 'مارس',   revenue: 70, claims: 42 },
  { month: 'أبريل',  revenue: 74, claims: 44 },
  { month: 'مايو',   revenue: 82, claims: 48 },
]

// ── Insurance Claims ───────────────────────────────────────────────────────

export const insuranceClaimsByCompany: InsuranceClaim[] = [
  { company: 'بكير السعودي', count: 42, color: '#0D9488' },
  { company: 'ميدغلف',       count: 31, color: '#F59E0B' },
  { company: 'توكيل',         count: 24, color: '#3B82F6' },
  { company: 'ملاذ',          count: 18, color: '#8B5CF6' },
]

// ── Specialty Donut Chart ──────────────────────────────────────────────────

export const specialtiesData: Specialty[] = [
  { name: 'عظام', value: 38, color: '#0D9488' },
  { name: 'قلب',  value: 28, color: '#22C55E' },
  { name: 'أطفال', value: 22, color: '#3B82F6' },
  { name: 'جلد',  value: 12, color: '#EF4444' },
]

// ── Today's Appointments ───────────────────────────────────────────────────

export const todayAppointments: TodayAppointment[] = [
  {
    id: '1',
    patient: 'محمد العتيبي',
    time: '٩:٠٠ ص',
    status: 'confirmed',
    doctor: 'د. سارة الزهراني',
    specialty: 'باطنية',
  },
  {
    id: '2',
    patient: 'نورة الشمري',
    time: '١٠:٣٠ ص',
    status: 'waiting',
    doctor: 'د. خالد الدوسري',
    specialty: 'قلب',
  },
  {
    id: '3',
    patient: 'أحمد القحطاني',
    time: '١١:٠٠ ص',
    status: 'upcoming',
    doctor: 'د. من الحارثي',
    specialty: 'عظام',
  },
]

// ── Financial Summary ──────────────────────────────────────────────────────

export interface FinancialSummaryItem {
  labelKey: string
  value: string
  color: string
  bgColor: string
}

export const financialSummary: FinancialSummaryItem[] = [
  {
    labelKey: 'dashboard.financialSummary.incoming',
    value: '٤,٨٠٠ ر.س',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    labelKey: 'dashboard.financialSummary.pending',
    value: '١,٢٠٠ ر.س',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    labelKey: 'dashboard.financialSummary.insuranceClaims',
    value: '٨,٤٠٠ ر.س',
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
  },
]
