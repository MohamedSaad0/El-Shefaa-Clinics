export type PatientStatus = 'active' | 'followup' | 'chronic'
export type PatientGender = 'male' | 'female'
export type PatientSpecialty =
  | 'cardiology'
  | 'pulmonology'
  | 'gastroenterology'
  | 'nephrology'
  | 'internal'
  | 'neurology'
  | 'pediatrics'

export interface Patient {
  id: string
  firstName: string
  familyName: string
  nationalId: string
  age: number
  gender: PatientGender
  specialty: PatientSpecialty
  lastVisit: string
  insurance: string
  status: PatientStatus
}

export interface PatientFormData {
  firstName: string
  familyName: string
  nationalId: string
  dateOfBirth: string
  gender: PatientGender | ''
  phone: string
  insuranceCompany: string
  insurancePolicyNumber: string
  specialty: PatientSpecialty | ''
  campaignSource: string
}

export const EMPTY_FORM: PatientFormData = {
  firstName: '',
  familyName: '',
  nationalId: '',
  dateOfBirth: '',
  gender: '',
  phone: '',
  insuranceCompany: '',
  insurancePolicyNumber: '',
  specialty: '',
  campaignSource: '',
}

export const INSURANCE_COMPANY_OPTIONS = [
  'التعاونية',
  'ميدغلف',
  'بوبا العربية',
  'ملاذ للتأمين',
  'توكيل',
  'بكير',
  'بدون تأمين',
]

export const CAMPAIGN_SOURCE_OPTIONS = [
  'بحث طبيعي / مباشر',
  'Meta',
  'Google Ads',
  'Snapchat',
  'TikTok',
  'توصية من مريض',
]

export const patients: Patient[] = [
  {
    id: 'MR-2024-00141',
    firstName: 'نورة',
    familyName: 'الشمري',
    nationalId: '2155176890',
    age: 35,
    gender: 'female',
    specialty: 'cardiology',
    lastVisit: '2025/04/01',
    insurance: 'ميدغلف',
    status: 'active',
  },
  {
    id: 'MR-2024-00142',
    firstName: 'سالم',
    familyName: 'السليمان',
    nationalId: '2155176891',
    age: 42,
    gender: 'male',
    specialty: 'pulmonology',
    lastVisit: '2025/04/15',
    insurance: 'بكير',
    status: 'active',
  },
  {
    id: 'MR-2024-00143',
    firstName: 'عائشة',
    familyName: 'القحطاني',
    nationalId: '2155176892',
    age: 28,
    gender: 'female',
    specialty: 'gastroenterology',
    lastVisit: '2025/04/20',
    insurance: 'ميدغلف',
    status: 'active',
  },
  {
    id: 'MR-2024-00144',
    firstName: 'فهد',
    familyName: 'المبارك',
    nationalId: '2155176893',
    age: 50,
    gender: 'male',
    specialty: 'nephrology',
    lastVisit: '2025/04/25',
    insurance: 'بدون تأمين',
    status: 'active',
  },
  {
    id: 'MR-2024-00145',
    firstName: 'سارة',
    familyName: 'العمري',
    nationalId: '2155176894',
    age: 30,
    gender: 'female',
    specialty: 'gastroenterology',
    lastVisit: '2025/04/30',
    insurance: 'توكيل',
    status: 'active',
  },
  {
    id: 'MR-2024-00146',
    firstName: 'راشد',
    familyName: 'الخالدي',
    nationalId: '2155176895',
    age: 45,
    gender: 'male',
    specialty: 'cardiology',
    lastVisit: '2025/05/05',
    insurance: 'ملاذ للتأمين',
    status: 'followup',
  },
  {
    id: 'MR-2024-00147',
    firstName: 'منى',
    familyName: 'شمس الدين',
    nationalId: '2155176896',
    age: 38,
    gender: 'female',
    specialty: 'pulmonology',
    lastVisit: '2025/05/10',
    insurance: 'توكيل',
    status: 'chronic',
  },
]
