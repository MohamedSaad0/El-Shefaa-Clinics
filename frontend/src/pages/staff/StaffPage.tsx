import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, ChevronDown, Star, UserPlus } from 'lucide-react'
import InsuranceContracts from '../campaigns/InsuranceContracts'
import { doctors, specialtyTagColors, type StaffSpecialty } from './mockData'

const SPECIALTY_KEYS: StaffSpecialty[] = [
  'cardiology',
  'surgery',
  'internal',
  'pediatrics',
  'neurology',
  'orthopedics',
  'dermatology',
  'ophthalmology',
]

export default function StaffPage() {
  const { t } = useTranslation('translation')
  const [search, setSearch] = useState('')
  const [specialty, setSpecialty] = useState<StaffSpecialty | ''>('')

  const filtered = doctors.filter((doc) => {
    const matchesSearch =
      search === '' || doc.nameAr.includes(search) || doc.titleAr.includes(search)
    const matchesSpecialty = specialty === '' || doc.specialty === specialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 bg-brand text-white text-sm font-medium rounded-lg px-4 py-2 hover:bg-brand-light transition-colors flex-shrink-0">
          <UserPlus size={15} />
          {t('staff.addDoctor')}
        </button>

        <div className="relative flex-shrink-0">
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value as StaffSpecialty | '')}
            className="appearance-none border border-gray-200 bg-white rounded-lg text-sm text-gray-600 px-3 py-2 pr-7 focus:outline-none focus:ring-2 focus:ring-brand/30 cursor-pointer"
          >
            <option value="">{t('staff.allSpecialties')}</option>
            {SPECIALTY_KEYS.map((key) => (
              <option key={key} value={key}>
                {t(`staff.specialty.${key}`)}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>

        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('staff.searchPlaceholder')}
            className="w-full border border-gray-200 rounded-lg text-sm text-gray-700 pr-9 pl-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand/30 bg-white"
          />
        </div>
      </div>

      {/* Doctor cards grid */}
      <div className="grid grid-cols-4 gap-5">
        {filtered.map((doc) => {
          const tagColors = specialtyTagColors[doc.specialty]
          return (
            <div
              key={doc.id}
              className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-bold mb-3"
                style={{ backgroundColor: doc.avatarColor }}
              >
                {doc.initials}
              </div>

              <p className="font-bold text-gray-800 text-sm mb-0.5">{doc.nameAr}</p>
              <p className="text-xs text-gray-500 mb-3">{doc.titleAr}</p>

              <span
                className="text-xs font-medium px-3 py-1 rounded-full mb-4"
                style={{ backgroundColor: tagColors.bg, color: tagColors.text }}
              >
                {t(`staff.specialty.${doc.specialty}`)}
              </span>

              <div className="w-full flex items-center justify-around pt-3 border-t border-gray-100">
                <div className="flex flex-col items-center gap-0.5">
                  <div className="flex items-center gap-1">
                    <Star size={13} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold text-gray-800">{doc.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">{t('staff.rating')}</span>
                </div>
                <div className="w-px h-8 bg-gray-100" />
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-sm font-bold text-gray-800">{doc.patientsPerMonth}</span>
                  <span className="text-xs text-gray-400">{t('staff.patientsPerMonth')}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <InsuranceContracts />
    </div>
  )
}
