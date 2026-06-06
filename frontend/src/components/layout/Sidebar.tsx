import { useTranslation } from 'react-i18next'
import { useLocation, Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Receipt,
  Building2,
  Globe,
  Megaphone,
  BarChart3,
  UserCog,
  Settings,
  LogOut,
  Heart,
} from 'lucide-react'

interface NavItem {
  labelKey: string
  icon: React.ReactNode
  path?: string
  badge?: number
}

interface NavGroup {
  titleKey: string
  items: NavItem[]
}

export default function Sidebar() {
  const { t } = useTranslation('translation')
  const location = useLocation()

  const navGroups: NavGroup[] = [
    {
      titleKey: 'nav.home',
      items: [
        { labelKey: 'nav.dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
      ],
    },
    {
      titleKey: 'nav.patients',
      items: [
        { labelKey: 'nav.patientsList', icon: <Users size={18} />, path: '/patients', badge: 248 },
        { labelKey: 'nav.appointments', icon: <Calendar size={18} />, path: '/appointments', badge: 12 },
        { labelKey: 'nav.medicalRecords', icon: <FileText size={18} />, path: '/records' },
      ],
    },
    {
      titleKey: 'nav.finance',
      items: [
        { labelKey: 'nav.invoices', icon: <Receipt size={18} />, path: '/invoices' },
        { labelKey: 'nav.zakat', icon: <Building2 size={18} />, path: '/zakat' },
        { labelKey: 'nav.insuranceCompanies', icon: <Globe size={18} />, path: '/insurance' },
      ],
    },
    {
      titleKey: 'nav.marketing',
      items: [
        { labelKey: 'nav.campaigns', icon: <Megaphone size={18} />, path: '/campaigns' },
      ],
    },
    {
      titleKey: 'nav.administration',
      items: [
        { labelKey: 'nav.reports', icon: <BarChart3 size={18} />, path: '/reports' },
        { labelKey: 'nav.medicalStaff', icon: <UserCog size={18} />, path: '/staff' },
        { labelKey: 'nav.settings', icon: <Settings size={18} />, path: '/settings' },
      ],
    },
  ]

  return (
    <aside className="flex flex-col h-screen w-56 flex-shrink-0 bg-brand">

      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        <div className="text-right">
          <p className="text-white text-sm font-bold leading-tight">{t('clinic.name')}</p>
          <p className="text-white/60 text-xs">{t('clinic.nameEn')}</p>
        </div>
        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-[#FF6B35]">
          <Heart size={16} className="text-white" fill="white" />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {navGroups.map((group) => (
          <div key={group.titleKey}>
            <p className="text-white/40 text-xs px-2 mb-1">{t(group.titleKey)}</p>
            {group.items.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.labelKey}
                  to={item.path ?? '#'}
                  className={`flex items-center justify-between px-2 py-2 rounded-lg mb-0.5 transition-colors ${
                    isActive ? 'bg-brand-light' : 'hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-white/70">{item.icon}</span>
                    <span className={`text-sm ${isActive ? 'text-white font-medium' : 'text-white/80'}`}>
                      {t(item.labelKey)}
                    </span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="bg-amber-500 text-white text-xs font-bold px-1.5 py-0.5 rounded min-w-5 text-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-white/10 flex items-center justify-between">
        <button
          className="text-white/60 hover:text-white transition-colors"
          aria-label={t('nav.logout')}
        >
          <LogOut size={18} />
        </button>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-white text-xs font-medium leading-tight">{t('user.name')}</p>
            <p className="text-white/50 text-xs">{t('user.role')}</p>
          </div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 bg-amber-500">
            أم
          </div>
        </div>
      </div>
    </aside>
  )
}
