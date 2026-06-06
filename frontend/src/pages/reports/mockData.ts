export interface MonthlyRevenuePoint {
  month: string
  current: number
  previous: number
}

export interface PatientSegment {
  key: 'male' | 'female' | 'children'
  value: number
  color: string
}

export interface DoctorStat {
  id: string
  nameAr: string
  patients: number
  color: string
}

export const monthlyRevenueData: MonthlyRevenuePoint[] = [
  { month: 'Jan', current: 3000, previous: 1200 },
  { month: 'Feb', current: 3200, previous: 1800 },
  { month: 'Mar', current: 3800, previous: 2200 },
  { month: 'Apr', current: 4200, previous: 3000 },
  { month: 'May', current: 4500, previous: 2800 },
  { month: 'Jun', current: 3600, previous: 2200 },
  { month: 'Jul', current: 3000, previous: 1800 },
  { month: 'Aug', current: 3200, previous: 2000 },
  { month: 'Sep', current: 3800, previous: 3500 },
  { month: 'Oct', current: 4000, previous: 4000 },
  { month: 'Nov', current: 3600, previous: 4200 },
  { month: 'Dec', current: 4200, previous: 4100 },
]

export const patientDistribution: PatientSegment[] = [
  { key: 'male',     value: 42, color: '#0D9488' },
  { key: 'female',   value: 35, color: '#F59E0B' },
  { key: 'children', value: 23, color: '#3B82F6' },
]

export const doctorStats: DoctorStat[] = [
  { id: '1', nameAr: 'د. سارة الزهراني',  patients: 64, color: '#3B82F6' },
  { id: '2', nameAr: 'د. خالد الدوسري',  patients: 45, color: '#0D9488' },
  { id: '3', nameAr: 'د. منى الحارثي',   patients: 42, color: '#F59E0B' },
  { id: '4', nameAr: 'د. عمر الغامدي',   patients: 38, color: '#6B7280' },
]

export interface QualityMetric {
  id: string
  labelKey: string
  value: number
  isTime: boolean
  barColor: string
}

export const qualityMetrics: QualityMetric[] = [
  { id: 'satisfaction',  labelKey: 'reports.qualityIndicators.patientSatisfaction',      value: 92, isTime: false, barColor: '#22C55E' },
  { id: 'cancellation',  labelKey: 'reports.qualityIndicators.appointmentCancellation',  value: 12, isTime: false, barColor: '#EF4444' },
  { id: 'insurance',     labelKey: 'reports.qualityIndicators.insuranceAcceptance',       value: 96, isTime: false, barColor: '#22C55E' },
  { id: 'wait',          labelKey: 'reports.qualityIndicators.avgWaitTime',               value: 12, isTime: true,  barColor: '#F59E0B' },
]
