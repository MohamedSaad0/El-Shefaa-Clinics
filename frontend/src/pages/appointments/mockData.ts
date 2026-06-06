export type AppointmentStatus = 'confirmed' | 'upcoming' | 'waiting' | 'cancelled'
export type VisitType = 'first' | 'followup'
export type ReminderType = 'whatsapp_sms' | 'sms_only' | 'none'

export interface Appointment {
  id: string
  time: string
  patientName: string
  doctorName: string
  specialty: string
  visitType: VisitType
  status: AppointmentStatus
  date: string
}

export interface AppointmentFormData {
  patientSearch: string
  specialty: string
  doctor: string
  date: string
  time: string
  visitType: VisitType | ''
  reminder: ReminderType | ''
  notes: string
}

export const EMPTY_FORM: AppointmentFormData = {
  patientSearch: '',
  specialty: '',
  doctor: '',
  date: '',
  time: '',
  visitType: '',
  reminder: '',
  notes: '',
}

export const DOCTOR_OPTIONS = [
  'د. خالد الزهراني',
  'د. سارة المطيري',
  'د. محمد الغامدي',
  'د. نورة القحطاني',
  'د. هند العمري',
]

export const TIME_OPTIONS = [
  '9:00ص',
  '10:00ص',
  '11:00ص',
  '12:00م',
  '1:00م',
  '2:00م',
  '3:00م',
  '4:00م',
  '9:00م',
]

export const SPECIALTY_OPTIONS_AR = [
  'باطنية',
  'قلب',
  'رئه',
  'كبد',
  'كلى',
  'معده',
  'أعصاب',
  'أطفال',
]

export const appointments: Appointment[] = [
  {
    id: 'APT-001',
    time: '9:00ص',
    patientName: 'محمد العتيبي',
    doctorName: 'د. ساره الزهراني',
    specialty: 'قلب',
    visitType: 'followup',
    status: 'confirmed',
    date: '2024-01-03',
  },
  {
    id: 'APT-002',
    time: '11:00ص',
    patientName: 'نوره الشمري',
    doctorName: 'د. خالد الدوسري',
    specialty: 'معده',
    visitType: 'followup',
    status: 'upcoming',
    date: '2024-01-07',
  },
  {
    id: 'APT-003',
    time: '1:00م',
    patientName: 'فاطمه السيبعي',
    doctorName: 'د. منى الحارثي',
    specialty: 'رئه',
    visitType: 'first',
    status: 'waiting',
    date: '2024-01-12',
  },
  {
    id: 'APT-004',
    time: '9:00م',
    patientName: 'يوسف المالكي',
    doctorName: 'د. عمر الغامدي',
    specialty: 'قلب',
    visitType: 'followup',
    status: 'upcoming',
    date: '2024-01-19',
  },
  {
    id: 'APT-005',
    time: '9:00ص',
    patientName: 'ريم الحربي',
    doctorName: 'د. هند العمري',
    specialty: 'كبد',
    visitType: 'first',
    status: 'waiting',
    date: '2024-01-24',
  },
  {
    id: 'APT-006',
    time: '9:00ص',
    patientName: 'محمد العنيبي',
    doctorName: 'د. ساره الزهراني',
    specialty: 'باطنية',
    visitType: 'first',
    status: 'confirmed',
    date: '2024-01-28',
  },
  {
    id: 'APT-007',
    time: '9:00ص',
    patientName: 'محمد العنيبي',
    doctorName: 'د. ساره الزهراني',
    specialty: 'قلب',
    visitType: 'followup',
    status: 'cancelled',
    date: '2024-01-19',
  },
]

// Dates that have at least one appointment — used to render dots on the calendar
export const APPOINTMENT_DATES: string[] = [
  '2024-01-03',
  '2024-01-07',
  '2024-01-12',
  '2024-01-19',
  '2024-01-24',
  '2024-01-28',
]
