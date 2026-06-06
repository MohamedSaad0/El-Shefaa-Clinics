// ---------------------------------------------------------------------------
// All static mock data for the Campaigns page.
// In a real app, this would come from an API. For now we define the shape
// (TypeScript interfaces) and the data in one file.
// ---------------------------------------------------------------------------

export type CampaignStatus = 'active' | 'scheduled' | 'expired'
export type CampaignGoal = 'conversions' | 'clicks'
export type Platform = 'META' | 'SNAPCHAT' | 'GOOGLE ADS' | 'TIKTOK'

export interface Campaign {
  id: string
  name: string
  platform: Platform
  goal: CampaignGoal
  status: CampaignStatus
  budget: number
  spent: number
}

export interface ROIRow {
  id: string
  name: string
  platform: Platform
  spent: number
  conversions: number
  cpa: number | null
  avgLtv: number
  revenue: number
  roi: number // percentage, e.g. -100 means -100%
}

export interface Lead {
  id: string
  name: string
  phone: string
  specialty: string
  source: string
  date: string
}

export interface InsuranceContract {
  id: string
  company: string
  code: string
  status: 'active' | 'expired'
  avatarLetter: string
  avatarColor: string
}

export interface KpiData {
  id: string
  labelKey: string   // i18n key
  value: string
  accentColor: string
  iconBg: string
}

export interface PlatformBar {
  platform: string
  value: number   // percentage
  fill: string
}

// ── KPI Cards ──────────────────────────────────────────────────────────────

export const kpiData: KpiData[] = [
  {
    id: 'ltv',
    labelKey: 'campaigns.kpi.ltv',
    value: '0 ر.س',
    accentColor: '#22C55E',
    iconBg: '#DCFCE7',
  },
  {
    id: 'clicks',
    labelKey: 'campaigns.kpi.totalClicks',
    value: '٨,٢١٠',
    accentColor: '#3B82F6',
    iconBg: '#DBEAFE',
  },
  {
    id: 'leads',
    labelKey: 'campaigns.kpi.newLeads',
    value: '٤٣٢',
    accentColor: '#22C55E',
    iconBg: '#DCFCE7',
  },
  {
    id: 'roi',
    labelKey: 'campaigns.kpi.roi',
    value: '0.0x',
    accentColor: '#F59E0B',
    iconBg: '#FEF3C7',
  },
]

// ── Platform Bar Chart ─────────────────────────────────────────────────────

export const platformChartData: PlatformBar[] = [
  { platform: 'Facebook / Meta', value: 6.2, fill: '#3B82F6' },
  { platform: 'Snapchat', value: 3.8, fill: '#EAB308' },
  { platform: 'Google Ads', value: 7.5, fill: '#1D4ED8' },
  { platform: 'TikTok', value: 4.1, fill: '#EC4899' },
]

// ── Active Campaigns ───────────────────────────────────────────────────────

export const campaigns: Campaign[] = [
  {
    id: '1',
    name: 'عرض رمضان',
    platform: 'META',
    goal: 'conversions',
    status: 'active',
    budget: 5000,
    spent: 1200,
  },
  {
    id: '2',
    name: 'حمله الجلديه',
    platform: 'SNAPCHAT',
    goal: 'clicks',
    status: 'scheduled',
    budget: 8000,
    spent: 200,
  },
  {
    id: '3',
    name: 'زراعة الأسنان',
    platform: 'GOOGLE ADS',
    goal: 'conversions',
    status: 'active',
    budget: 10000,
    spent: 500,
  },
]

// ── ROI Analysis ───────────────────────────────────────────────────────────

export const roiData: ROIRow[] = [
  {
    id: '1',
    name: 'عرض رمضان',
    platform: 'META',
    spent: 1200,
    conversions: 0,
    cpa: null,
    avgLtv: 0,
    revenue: 0,
    roi: -100,
  },
  {
    id: '2',
    name: 'حملة الجلدية',
    platform: 'SNAPCHAT',
    spent: 500,
    conversions: 0,
    cpa: null,
    avgLtv: 0,
    revenue: 0,
    roi: -100,
  },
  {
    id: '3',
    name: 'زراعة الأسنان',
    platform: 'GOOGLE ADS',
    spent: 800,
    conversions: 0,
    cpa: null,
    avgLtv: 0,
    revenue: 0,
    roi: -100,
  },
]

// ── Leads ──────────────────────────────────────────────────────────────────

export const leads: Lead[] = [
  {
    id: '1',
    name: 'عبدالعزيز الغامدي',
    phone: '٠٥٩٩٨٨٧٧١',
    specialty: 'قلب',
    source: 'Google Ads',
    date: '٧/٥/٢٥',
  },
  {
    id: '2',
    name: 'ليلى السلمان',
    phone: '٠٥٤٤٣٣٢٢١١',
    specialty: 'باطنية',
    source: 'Meta',
    date: '٦/٥/٢٥',
  },
  {
    id: '3',
    name: 'فيصل العتيبي',
    phone: '٠٥١٧٨١٢٣٤٥',
    specialty: 'عظام',
    source: 'Snapchat',
    date: '٥/٥/٢٥',
  },
]

// ── Insurance Contracts ────────────────────────────────────────────────────

export const insuranceContracts: InsuranceContract[] = [
  {
    id: '1',
    company: 'التعاونية (Tawuniya)',
    code: 'INS-TAW-002١٥/٠٦/٢٠٢٥.(Tawuniya)%',
    status: 'active',
    avatarLetter: 'T',
    avatarColor: '#0D9488',
  },
  {
    id: '2',
    company: 'ميدغلف (Medgulf)',
    code: 'INS-MED-003٣/١١/٢٠٢٥.(Medgulf)%',
    status: 'active',
    avatarLetter: 'M',
    avatarColor: '#F59E0B',
  },
  {
    id: '3',
    company: 'ملاذ للتأمين',
    code: 'INS-MAL-004١٢/٣/٢٠٢٥.(Malath)%',
    status: 'expired',
    avatarLetter: 'L',
    avatarColor: '#3B82F6',
  },
]
