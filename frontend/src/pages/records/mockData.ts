export type DiagnosisStatus = 'ongoing' | 'warning'

export interface ChronicDisease {
  id: string
  name: string
  diagnosisDate: string
  icd10Code: string
  status: DiagnosisStatus
}

export interface PatientTag {
  label: string
  color: 'green' | 'amber' | 'blue'
}

export interface PatientRecord {
  fileNumber: string
  nationalId: string
  initials: string
  avatarBg: string
  fullName: string
  dateOfBirth: string
  age: number
  gender: string
  bloodType: string
  phone: string
  emergencyContact: string
  lastVisit: string
  tags: PatientTag[]
  chronicDiseases: ChronicDisease[]
}

// Inline style is used for the avatar background color because Tailwind JIT
// cannot purge dynamic class names built at runtime (e.g. `bg-[${color}]`).
export const TAG_STYLES: Record<PatientTag['color'], string> = {
  green: 'bg-green-100 text-green-700',
  amber: 'bg-amber-100 text-amber-700',
  blue:  'bg-blue-50 text-blue-700',
}

export const patientRecord: PatientRecord = {
  fileNumber: 'MR-2024-00142',
  nationalId: '1012345678',
  initials: 'مح',
  avatarBg: '#0D9488',
  fullName: 'محمد سالم العتيبي',
  dateOfBirth: '15/3/1985',
  age: 40,
  gender: 'ذكر',
  bloodType: 'O+',
  phone: '0512345678',
  emergencyContact: 'سمر العتيبي (زوجة)',
  lastVisit: '12/04/2025',
  tags: [
    { label: 'نشط',        color: 'green' },
    { label: 'بكير - فئة B', color: 'amber' },
    { label: 'باطنيه',    color: 'blue' },
  ],
  chronicDiseases: [
    {
      id: 'CD-001',
      name: 'داء السكري من النوع الثاني',
      diagnosisDate: '15/3/2020',
      icd10Code: 'E11.9',
      status: 'ongoing',
    },
    {
      id: 'CD-002',
      name: 'ارتفاع ضغط الدم',
      diagnosisDate: '20/7/2018',
      icd10Code: 'I10',
      status: 'ongoing',
    },
    {
      id: 'CD-003',
      name: 'ارتفاع الكوليسترول',
      diagnosisDate: '05/1/2023',
      icd10Code: 'E78.5',
      status: 'warning',
    },
  ],
}
