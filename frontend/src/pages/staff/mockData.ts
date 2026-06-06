export type StaffSpecialty =
  | 'cardiology'
  | 'surgery'
  | 'internal'
  | 'pediatrics'
  | 'neurology'
  | 'orthopedics'
  | 'dermatology'
  | 'ophthalmology'

export interface Doctor {
  id: string
  initials: string
  nameAr: string
  titleAr: string
  specialty: StaffSpecialty
  avatarColor: string
  rating: number
  patientsPerMonth: number
}

export const doctors: Doctor[] = [
  {
    id: '1',
    initials: 'نق',
    nameAr: 'د. ناصر القحطاني',
    titleAr: 'استشاري قلب',
    specialty: 'cardiology',
    avatarColor: '#0F4C35',
    rating: 4.6,
    patientsPerMonth: 30,
  },
  {
    id: '2',
    initials: 'مس',
    nameAr: 'د. مريم السبيعي',
    titleAr: 'استشارية أطفال',
    specialty: 'pediatrics',
    avatarColor: '#0D9488',
    rating: 4.7,
    patientsPerMonth: 70,
  },
  {
    id: '3',
    initials: 'خع',
    nameAr: 'د. خالد العتيبي',
    titleAr: 'استشاري جراحة',
    specialty: 'surgery',
    avatarColor: '#1A6B4A',
    rating: 4.8,
    patientsPerMonth: 50,
  },
  {
    id: '4',
    initials: 'سز',
    nameAr: 'د. سارة الزهراني',
    titleAr: 'استشارية باطنية',
    specialty: 'internal',
    avatarColor: '#F59E0B',
    rating: 4.9,
    patientsPerMonth: 64,
  },
]

export const specialtyTagColors: Record<StaffSpecialty, { bg: string; text: string }> = {
  cardiology:   { bg: '#DCFCE7', text: '#15803D' },
  surgery:      { bg: '#CCFBF1', text: '#0F766E' },
  internal:     { bg: '#CCFBF1', text: '#0F766E' },
  pediatrics:   { bg: '#DBEAFE', text: '#1D4ED8' },
  neurology:    { bg: '#EDE9FE', text: '#6D28D9' },
  orthopedics:  { bg: '#FEF9C3', text: '#A16207' },
  dermatology:  { bg: '#FCE7F3', text: '#9D174D' },
  ophthalmology:{ bg: '#FEF3C7', text: '#B45309' },
}
