import { useTranslation } from 'react-i18next'
import {
  Shield,
  AlertTriangle,
  Users,
  Calendar,
  Banknote,
  ShieldCheck,
} from 'lucide-react'
import {
  insuranceClaimsByCompany,
  todayAppointments,
  financialSummary,
} from './mockData'
import RevenueChart from './RevenueChart'
import SpecialtiesChart from './SpecialtiesChart'
import InsuranceContracts from '../campaigns/InsuranceContracts'

// ── KPI card data ──────────────────────────────────────────────────────────

interface KpiItem {
  icon: React.ReactNode
  value: string
  labelKey: string
  accentColor: string
  iconBg: string
}

const KPI_ITEMS: KpiItem[] = [
  {
    icon: <Users size={20} />,
    value: '248',
    labelKey: 'dashboard.kpi.patients',
    accentColor: '#0D9488',
    iconBg: '#CCFBF1',
  },
  {
    icon: <Calendar size={20} />,
    value: '١٧',
    labelKey: 'dashboard.kpi.appointments',
    accentColor: '#F59E0B',
    iconBg: '#FEF3C7',
  },
  {
    icon: <Banknote size={20} />,
    value: '٨٢,٤٠٠',
    labelKey: 'dashboard.kpi.revenue',
    accentColor: '#22C55E',
    iconBg: '#DCFCE7',
  },
  {
    icon: <ShieldCheck size={20} />,
    value: '٩٤٪',
    labelKey: 'dashboard.kpi.insuranceAcceptance',
    accentColor: '#3B82F6',
    iconBg: '#DBEAFE',
  },
]

// ── Appointment status badge styles ────────────────────────────────────────

const APPT_STATUS: Record<string, { label: string; className: string }> = {
  confirmed: { label: 'مؤكد',   className: 'bg-green-100 text-green-700' },
  waiting:   { label: 'انتظار', className: 'bg-amber-100 text-amber-700' },
  upcoming:  { label: 'قادم',   className: 'bg-blue-100 text-blue-700' },
}

const APPT_DOT: Record<string, string> = {
  confirmed: 'bg-green-500',
  waiting:   'bg-amber-500',
  upcoming:  'bg-blue-500',
}

// ── Max count for normalising claim bar widths ─────────────────────────────

const MAX_CLAIM = Math.max(...insuranceClaimsByCompany.map((c) => c.count))

export default function DashboardPage() {
  const { t } = useTranslation('translation')

  return (
    <div className="space-y-5">

      {/* ── Alert Banners ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4">

        {/* Appointment alert (amber) */}
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl px-5 py-4">
          <AlertTriangle size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <div className="text-start">
            <p className="text-sm font-semibold text-amber-700">{t('dashboard.alerts.appointments.title')}</p>
            <p className="text-xs text-amber-500 mt-0.5">
              ٣ {t('dashboard.alerts.appointments.body')}
            </p>
          </div>
        </div>
        
        {/* NPHIES renewal (blue) */}
        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl px-5 py-4">
          <Shield size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
          <div className="text-start">
            <p className="text-sm font-semibold text-blue-700">{t('dashboard.alerts.nphies.title')}</p>
            <p className="text-xs text-blue-500 mt-0.5">
              {t('dashboard.alerts.nphies.body')} SA-MED-2024-004871
            </p>
          </div>
        </div>


      </div>

      {/* ── KPI Cards ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-4 gap-4">
        {KPI_ITEMS.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-5 shadow-sm border-l-4"
            style={{ borderColor: kpi.accentColor }}
          >
            {/* Icon */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
              style={{ backgroundColor: kpi.iconBg, color: kpi.accentColor }}
            >
              {kpi.icon}
            </div>
            {/* Value */}
            <p className="text-2xl font-bold text-gray-800 text-start leading-none">{kpi.value}</p>
            {/* Label */}
            <p className="text-xs text-gray-500 mt-1.5 text-start">{t(kpi.labelKey)}</p>
            {/* Trend */}
            <p className="text-xs text-green-500 font-medium mt-1 text-start">
              {t('dashboard.kpi.vsLastMonth')}
            </p>
          </div>
        ))}
      </div>

      {/* ── Revenue Chart (full width) ────────────────────────────────────── */}
      <RevenueChart />

      {/* ── Claims + Specialties row ──────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4">

        {/* Specialties Donut */}
        <SpecialtiesChart />

        {/* Insurance Claims horizontal bar list */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-gray-800 text-start mb-5">{t('dashboard.insuranceClaims.title')}</h3>
          <div className="space-y-4">
            {insuranceClaimsByCompany.map((item) => (
              <div key={item.company} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-400">{item.company} </span>
                  <span className="text-gray-700">{item.count} {t('dashboard.insuranceClaims.claims')}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(item.count / MAX_CLAIM) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Today's Appointments + Financial Summary row ──────────────────── */}
      <div className="grid grid-cols-2 gap-4">

      {/* Financial Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-gray-800 text-start mb-4">{t('dashboard.financialSummary.title')}</h3>
          <div className="space-y-3">
            {financialSummary.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between px-4 py-3 rounded-xl ${item.bgColor}`}
              >
                <span className={`text-base font-bold ${item.color}`}>{item.value}</span>
                <span className="text-sm text-gray-600">{t(item.labelKey)}</span>
              </div>
            ))}
          </div>
        </div>


        {/* Today's Appointments */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-gray-800 text-start mb-4">{t('dashboard.todayAppointments.title')}</h3>
          <div className="space-y-4">
            {todayAppointments.map((appt) => {
              const statusInfo = APPT_STATUS[appt.status]
              const dotClass = APPT_DOT[appt.status]
              return (
                <div key={appt.id} className="flex items-center justify-between">

                  {/* Patient + doctor */}
                  <div className="flex-1 text-start">
                    <div className="flex items-center justify-start gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dotClass}`} />
                      <span className="font-semibold text-gray-800 text-sm">{appt.patient}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {appt.doctor} — {appt.specialty}
                    </p>
                  </div>

                   {/* Time + status */}
                  <div className="flex flex-col items-start gap-1 min-w-[70px]">
                    <span className="text-sm font-medium text-gray-700">{appt.time}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
      {/* ── Insurance Contracts ───────────────────────────────────────────── */}
      <InsuranceContracts />
    </div>
  )
}
