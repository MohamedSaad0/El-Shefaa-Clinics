// ---------------------------------------------------------------------------
// Mock data for the Insurance Companies page (شركات التأمين)
// ---------------------------------------------------------------------------

export type ContractStatus = 'active' | 'expired'
export type CoverageTab = 'medical' | 'medications' | 'radiology'

export interface ServiceCoverage {
  id: string
  serviceName: string
  cpt: string
  coveragePct: number
  coinsurancePct: number
  priorAuth: boolean
}

export interface InsuranceCompany {
  id: string
  name: string
  nphiesId: string
  contractExpiry: string
  defaultCoinsurance: number
  status: ContractStatus
  avatarLetter: string
  avatarColor: string
  services: {
    medical: ServiceCoverage[]
    medications: ServiceCoverage[]
    radiology: ServiceCoverage[]
  }
}

// ── Insurance Companies ────────────────────────────────────────────────────

export const insuranceCompanies: InsuranceCompany[] = [
  {
    id: '1',
    name: 'بوبا العربية (Bupa)',
    nphiesId: 'INS-BUPA-001',
    contractExpiry: '٤/١/٢٦',
    defaultCoinsurance: 20,
    status: 'active',
    avatarLetter: 'B',
    avatarColor: '#3B82F6',
    services: {
      medical: [
        { id: 'm1', serviceName: 'كشفية استشاري', cpt: '99203', coveragePct: 100, coinsurancePct: 100, priorAuth: true },
        { id: 'm2', serviceName: 'تحليل دم شامل (CBC)', cpt: '85025', coveragePct: 100, coinsurancePct: 100, priorAuth: false },
        { id: 'm3', serviceName: 'MRI أشعة (رأس)', cpt: '70553', coveragePct: 100, coinsurancePct: 100, priorAuth: false },
        { id: 'm4', serviceName: 'كشفية استشاري', cpt: '99213', coveragePct: 100, coinsurancePct: 100, priorAuth: false },
        { id: 'm5', serviceName: 'تخطيط قلب (ECG)', cpt: '93000', coveragePct: 100, coinsurancePct: 100, priorAuth: false },
      ],
      medications: [
        { id: 'r1', serviceName: 'أدوية عامة', cpt: 'RX001', coveragePct: 80, coinsurancePct: 20, priorAuth: false },
        { id: 'r2', serviceName: 'أدوية متخصصة', cpt: 'RX002', coveragePct: 70, coinsurancePct: 30, priorAuth: true },
      ],
      radiology: [
        { id: 'x1', serviceName: 'أشعة سينية (صدر)', cpt: '71046', coveragePct: 100, coinsurancePct: 0, priorAuth: false },
        { id: 'x2', serviceName: 'تحليل مختبر شامل', cpt: '80053', coveragePct: 100, coinsurancePct: 0, priorAuth: false },
      ],
    },
  },
  {
    id: '2',
    name: 'التعاونية (Tawuniya)',
    nphiesId: 'INS-TAW-002',
    contractExpiry: '١٥/٠٦/٢٠٢٥',
    defaultCoinsurance: 20,
    status: 'active',
    avatarLetter: 'T',
    avatarColor: '#0D9488',
    services: {
      medical: [
        { id: 't1', serviceName: 'كشفية استشاري', cpt: '99203', coveragePct: 90, coinsurancePct: 10, priorAuth: false },
      ],
      medications: [],
      radiology: [],
    },
  },
  {
    id: '3',
    name: 'ميدغلف (Medgulf)',
    nphiesId: 'INS-MED-003',
    contractExpiry: '٣/١١/٢٠٢٥',
    defaultCoinsurance: 15,
    status: 'active',
    avatarLetter: 'M',
    avatarColor: '#F59E0B',
    services: {
      medical: [
        { id: 'g1', serviceName: 'كشفية استشاري', cpt: '99203', coveragePct: 85, coinsurancePct: 15, priorAuth: false },
      ],
      medications: [],
      radiology: [],
    },
  },
  {
    id: '4',
    name: 'ملاذ للتأمين',
    nphiesId: 'INS-MAL-004',
    contractExpiry: '١٢/٣/٢٠٢٥',
    defaultCoinsurance: 25,
    status: 'expired',
    avatarLetter: 'L',
    avatarColor: '#6B7280',
    services: {
      medical: [],
      medications: [],
      radiology: [],
    },
  },
]
