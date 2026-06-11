export type CampaignStatus = 'active' | 'scheduled' | 'expired'
export type CampaignGoal = 'conversions' | 'clicks'
export type Platform = 'META' | 'SNAPCHAT' | 'GOOGLE ADS' | 'TIKTOK'

export interface Campaign {
  id: string
  centerId: string
  name: string
  platform: Platform
  goal: CampaignGoal
  status: CampaignStatus
  budget: number
  spent: number
}

export interface Center {
  id: string
  name: string
  code: string
  phone: string
  email: string
  city: string
  address: string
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
  roi: number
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
  labelKey: string
  value: string
  accentColor: string
  iconBg: string
}

export interface PlatformBar {
  platform: string
  value: number
  fill: string
}

export const kpiData: KpiData[] = [
  {
    id: 'ltv',
    labelKey: 'campaigns.kpi.ltv',
    value: '٥ ر.س',
    accentColor: '#157A6E',
    iconBg: '#E8F7F2',
  },
  {
    id: 'clicks',
    labelKey: 'campaigns.kpi.totalClicks',
    value: '٨,٢١٠',
    accentColor: '#1992FF',
    iconBg: '#EFF7FF',
  },
  {
    id: 'leads',
    labelKey: 'campaigns.kpi.newLeads',
    value: '٤٣٢',
    accentColor: '#157A6E',
    iconBg: '#EAF8F4',
  },
  {
    id: 'roi',
    labelKey: 'campaigns.kpi.roi',
    value: '0.0x',
    accentColor: '#D97706',
    iconBg: '#FFF2CC',
  },
]

export const platformChartData: PlatformBar[] = [
  { platform: 'Facebook / Meta', value: 5.8, fill: '#2675E0' },
  { platform: 'Snapchat', value: 4.1, fill: '#D2CF00' },
  { platform: 'Google Ads', value: 7.5, fill: '#2258BB' },
  { platform: 'TikTok', value: 3.1, fill: '#E91E63' },
]

export const centers: Center[] = [
  {
    id: '1',
    name: 'اسم المركز (1)',
    code: 'CTR-1201',
    phone: '0112045001',
    email: 'center1@gmail.com',
    city: 'الرياض',
    address: 'حي الندى',
  },
  {
    id: '2',
    name: 'اسم المركز (2)',
    code: 'CTR-1202',
    phone: '0112045002',
    email: 'center2@gmail.com',
    city: 'الخبر',
    address: 'حي البندرية',
  },
  {
    id: '3',
    name: 'اسم المركز (3)',
    code: 'CTR-1203',
    phone: '0112045003',
    email: 'center3@gmail.com',
    city: 'جدة',
    address: 'حي الروضة',
  },
  {
    id: '4',
    name: 'اسم المركز (4)',
    code: 'CTR-1204',
    phone: '0112045004',
    email: 'center4@gmail.com',
    city: 'الرياض',
    address: 'حي النخيل',
  },
  {
    id: '5',
    name: 'اسم المركز (5)',
    code: 'CTR-1205',
    phone: '0112045005',
    email: 'center5@gmail.com',
    city: 'مكة',
    address: 'حي الزاهر',
  },
]

export const campaigns: Campaign[] = [
  {
    id: '1',
    centerId: '4',
    name: 'عرض رمضان',
    platform: 'META',
    goal: 'conversions',
    status: 'active',
    budget: 5000,
    spent: 1200,
  },
  {
    id: '2',
    centerId: '4',
    name: 'حملة الجلدية',
    platform: 'SNAPCHAT',
    goal: 'clicks',
    status: 'scheduled',
    budget: 8000,
    spent: 200,
  },
  {
    id: '3',
    centerId: '4',
    name: 'زراعة الأسنان',
    platform: 'GOOGLE ADS',
    goal: 'conversions',
    status: 'active',
    budget: 10000,
    spent: 500,
  },
]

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

export const insuranceContracts: InsuranceContract[] = [
  {
    id: '1',
    company: 'التعاونية (Tawuniya)',
    code: 'INS-TAW-0021/06/2025.(Tawuniya)%',
    status: 'active',
    avatarLetter: 'T',
    avatarColor: '#0D9488',
  },
  {
    id: '2',
    company: 'ميدغلف (Medgulf)',
    code: 'INS-MED-0033/11/2025.(Medgulf)%',
    status: 'active',
    avatarLetter: 'M',
    avatarColor: '#F59E0B',
  },
  {
    id: '3',
    company: 'ملاذ للتأمين',
    code: 'INS-MAL-00412/03/2025.(Malath)%',
    status: 'expired',
    avatarLetter: 'L',
    avatarColor: '#0EA5E9',
  },
]
