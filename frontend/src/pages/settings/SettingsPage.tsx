import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Save, ChevronDown } from 'lucide-react'
import InsuranceContracts from '../campaigns/InsuranceContracts'

type SettingsSection = 'centerInfo' | 'nphies' | 'insurance' | 'specialties' | 'users'

const CITIES = ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام', 'الخبر', 'أبها', 'تبوك']

export default function SettingsPage() {
  const { t } = useTranslation('translation')
  const [activeSection, setActiveSection] = useState<SettingsSection>('centerInfo')

  const navItems: { key: SettingsSection; label: string }[] = [
    { key: 'centerInfo',  label: t('settings.nav.centerInfo') },
    { key: 'nphies',      label: t('settings.nav.nphies') },
    { key: 'insurance',   label: t('settings.nav.insurance') },
    { key: 'specialties', label: t('settings.nav.specialties') },
    { key: 'users',       label: t('settings.nav.users') },
  ]

  return (
    <div className="space-y-6">
      <div className="flex gap-6">
        {/* Settings navigation panel — first child = rightmost in RTL */}
        <div className="w-52 flex-shrink-0 bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-bold text-gray-800 text-sm mb-4 text-start">
            {t('settings.sectionTitle')}
          </h3>
          <nav className="space-y-1">
            {navItems.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                className={`w-full text-start px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  activeSection === key
                    ? 'bg-teal-50 text-teal-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content panel */}
        <div className="flex-1">
          {activeSection === 'centerInfo' ? (
            <CenterInfoForm />
          ) : (
            <ComingSoonPanel label={navItems.find((n) => n.key === activeSection)?.label ?? ''} />
          )}
        </div>
      </div>

      <InsuranceContracts />
    </div>
  )
}

function CenterInfoForm() {
  const { t } = useTranslation('translation')

  const [form, setForm] = useState({
    nameAr: 'مركز الشفاء الطبي',
    nameEn: 'Al-Shifa Medical Center',
    licenseNumber: 'SA-MED-2024-004871',
    commercialReg: '١٠١٣٤٥٦٧٨',
    city: 'الرياض',
    phone: '٠١١٢٣٤٥٦٧٨',
    address: 'شارع الملك فهد، حي العليا، الرياض ١٢٢٤',
  })

  const handleChange = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        <FormField
          label={t('settings.centerInfo.nameAr')}
          value={form.nameAr}
          onChange={(v) => handleChange('nameAr', v)}
        />
        <FormField
          label={t('settings.centerInfo.nameEn')}
          value={form.nameEn}
          onChange={(v) => handleChange('nameEn', v)}
          dir="ltr"
        />
        <FormField
          label={t('settings.centerInfo.licenseNumber')}
          value={form.licenseNumber}
          onChange={(v) => handleChange('licenseNumber', v)}
        />
        <FormField
          label={t('settings.centerInfo.commercialReg')}
          value={form.commercialReg}
          onChange={(v) => handleChange('commercialReg', v)}
        />

        {/* City select */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-500 text-start">
            {t('settings.centerInfo.city')}
          </label>
          <div className="relative">
            <select
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="w-full appearance-none border border-gray-200 rounded-lg text-sm text-gray-800 px-3 py-2.5 pr-3 pl-8 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        <FormField
          label={t('settings.centerInfo.phone')}
          value={form.phone}
          onChange={(v) => handleChange('phone', v)}
        />

        {/* Address — full width */}
        <div className="col-span-2 flex flex-col gap-1.5">
          <label className="text-sm text-gray-500 text-start">
            {t('settings.centerInfo.address')}
          </label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => handleChange('address', e.target.value)}
            className="w-full border border-gray-200 rounded-lg text-sm text-gray-800 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand/30"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button className="flex items-center gap-2 bg-brand text-white text-sm font-medium rounded-lg px-6 py-2.5 hover:bg-brand-light transition-colors">
          <Save size={15} />
          {t('settings.centerInfo.save')}
        </button>
      </div>
    </div>
  )
}

function FormField({
  label,
  value,
  onChange,
  dir,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  dir?: 'ltr' | 'rtl'
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-gray-500 text-start">{label}</label>
      <input
        type="text"
        value={value}
        dir={dir}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-lg text-sm text-gray-800 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand/30"
      />
    </div>
  )
}

function ComingSoonPanel({ label }: { label: string }) {
  const { t } = useTranslation('translation')
  return (
    <div className="bg-white rounded-xl shadow-sm p-12 flex flex-col items-center justify-center text-center">
      <p className="text-2xl mb-2">🔧</p>
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      <p className="text-sm text-gray-400">{t('settings.centerInfo.comingSoon')}</p>
    </div>
  )
}
