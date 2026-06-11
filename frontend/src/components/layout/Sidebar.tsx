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

      <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">

        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-[#FF6B35]">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="38" height="38" rx="9" fill="#F59E0B"/>
            <path d="M19.5837 10.4681C21.1991 9.25488 23.8734 8.52561 26.8542 10.3538C28.9154 11.6182 30.0756 14.2597 29.6686 17.2942C29.2597 20.3434 27.2857 23.7925 23.1061 26.886C23.0714 26.9117 23.0368 26.9369 23.0026 26.9622C21.5512 28.0371 20.5897 28.7493 18.9997 28.7493C17.4097 28.7493 16.4481 28.0371 14.9967 26.9622C14.9626 26.9369 14.9279 26.9117 14.8932 26.886C10.7136 23.7924 8.73968 20.3434 8.33073 17.2942C7.92374 14.2597 9.08394 11.6182 11.1452 10.3538C14.1261 8.52545 16.8002 9.25485 18.4157 10.4681C18.6813 10.6675 18.8639 10.8036 18.9997 10.8958C19.1354 10.8036 19.3181 10.6675 19.5837 10.4681ZM26.07 11.6331C23.6878 10.1719 21.6816 10.7688 20.485 11.6673L20.4635 11.6829C20.1932 11.8859 19.9608 12.0603 19.7751 12.1819C19.6785 12.2451 19.5715 12.3095 19.4606 12.3597C19.3553 12.4072 19.1934 12.4671 18.9997 12.4671C18.8059 12.467 18.644 12.4072 18.5387 12.3597C18.4278 12.3095 18.3208 12.2451 18.2243 12.1819C18.0385 12.0603 17.8062 11.8859 17.5358 11.6829L17.5153 11.6673C16.3188 10.7687 14.3117 10.1718 11.9294 11.6331C10.4713 12.5276 9.47359 14.5268 9.81803 17.095C10.1606 19.6486 11.8477 22.7652 15.7858 25.68C17.3677 26.8509 17.9452 27.2493 18.9997 27.2493C20.0543 27.2493 20.6323 26.851 22.2145 25.68C26.1525 22.7652 27.8398 19.6485 28.1823 17.095C28.5267 14.5267 27.5281 12.5275 26.07 11.6331ZM18.9997 15.2503C19.4139 15.2503 19.7497 15.5861 19.7497 16.0003V18.2503H21.9997C22.4139 18.2503 22.7497 18.5861 22.7497 19.0003C22.7495 19.4144 22.4138 19.7503 21.9997 19.7503H19.7497V22.0003C19.7495 22.4144 19.4138 22.7503 18.9997 22.7503C18.5857 22.7501 18.2498 22.4143 18.2497 22.0003V19.7503H15.9997C15.5857 19.7501 15.2498 19.4143 15.2497 19.0003C15.2497 18.5861 15.5856 18.2504 15.9997 18.2503H18.2497V16.0003C18.2497 15.5861 18.5856 15.2504 18.9997 15.2503Z" fill="white"/>
          </svg>
        </div>

         <div className="text-right">
          <p className="text-white text-sm font-bold leading-tight">{t('clinic.name')}</p>
          <p className="text-white/60 text-xs">{t('clinic.nameEn')}</p>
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
