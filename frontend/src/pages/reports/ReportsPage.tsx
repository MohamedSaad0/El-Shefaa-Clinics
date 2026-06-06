import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { ChevronDown, FileText, Users, Download } from 'lucide-react'
import InsuranceContracts from '../campaigns/InsuranceContracts'
import {
  monthlyRevenueData,
  patientDistribution,
  doctorStats,
  qualityMetrics,
} from './mockData'

const AVAILABLE_YEARS = [2025, 2026]

function CustomLineTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; color: string; name: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-gray-800 text-white text-xs px-3 py-2 rounded-lg shadow-lg space-y-1">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full inline-block"
            style={{ backgroundColor: p.color }}
          />
          <span>
            {p.name}: {p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  )
}

function RevenueLineChart({
  selectedYear,
  onYearChange,
}: {
  selectedYear: number
  onYearChange: (y: number) => void
}) {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="text-start">
          <h3 className="font-bold text-gray-800">
            {t('reports.revenueChart.title')} {selectedYear}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">{t('reports.revenueChart.subtitle')}</p>
        </div>
        <div className="relative">
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(Number(e.target.value))}
            className="appearance-none border border-gray-200 rounded-lg text-sm text-gray-600 px-3 py-1.5 pr-7 bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand/30"
          >
            {AVAILABLE_YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <LineChart
          data={monthlyRevenueData}
          margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
            domain={[0, 5000]}
            ticks={[0, 1000, 2000, 3000, 4000, 5000]}
          />
          <Tooltip content={<CustomLineTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            formatter={(value) => <span style={{ color: '#6B7280' }}>{value}</span>}
          />
          <Line
            type="monotone"
            dataKey="current"
            name={String(selectedYear)}
            stroke="#0D9488"
            strokeWidth={2}
            dot={{ r: 3, fill: '#0D9488' }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="previous"
            name={String(selectedYear - 1)}
            stroke="#F59E0B"
            strokeWidth={2}
            dot={{ r: 3, fill: '#F59E0B' }}
            activeDot={{ r: 5 }}
            strokeDasharray="0"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function PatientDistributionChart() {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col">
      <h3 className="font-bold text-gray-800 text-start mb-4">
        {t('reports.patientDistribution.title')}
      </h3>
      <div className="flex-1 flex flex-col items-center justify-center">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={patientDistribution}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              dataKey="value"
              strokeWidth={0}
            >
              {patientDistribution.map((seg) => (
                <Cell key={seg.key} fill={seg.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-4 mt-2">
          {patientDistribution.map((seg) => (
            <div key={seg.key} className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-sm inline-block flex-shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-xs text-gray-500">{t(`reports.patientDistribution.${seg.key}`)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DoctorPerformancePanel() {
  const { t } = useTranslation('translation')
  const maxPatients = Math.max(...doctorStats.map((d) => d.patients))

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-bold text-gray-800 text-start mb-4">
        {t('reports.doctorPerformance.title')}
      </h3>
      <div className="space-y-4">
        {doctorStats.map((doc) => (
          <div key={doc.id}>
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="text-sm font-semibold"
                style={{ color: doc.color }}
              >
                {doc.patients} {t('reports.doctorPerformance.patients')}
              </span>
              <span className="text-sm text-gray-700">{doc.nameAr}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${(doc.patients / maxPatients) * 100}%`,
                  backgroundColor: doc.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function QualityIndicatorsPanel() {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-bold text-gray-800 text-start mb-4">
        {t('reports.qualityIndicators.title')}
      </h3>
      <div className="space-y-4">
        {qualityMetrics.map((metric) => (
          <div key={metric.id}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-semibold" style={{ color: metric.barColor }}>
                {metric.isTime
                  ? `${metric.value} ${t('reports.qualityIndicators.minutes')}`
                  : `${metric.value}%`}
              </span>
              <span className="text-sm text-gray-700">{t(metric.labelKey)}</span>
            </div>
            {!metric.isTime && (
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${metric.value}%`,
                    backgroundColor: metric.barColor,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function QuickReportsPanel() {
  const { t } = useTranslation('translation')

  const reports = [
    { key: 'monthlyRevenue', icon: <FileText size={15} className="text-gray-400" /> },
    { key: 'insuranceClaims', icon: <FileText size={15} className="text-gray-400" /> },
    { key: 'patientFlow',     icon: <Users size={15} className="text-gray-400" /> },
    { key: 'doctorPerf',      icon: <Users size={15} className="text-gray-400" /> },
  ] as const

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col">
      <h3 className="font-bold text-gray-800 text-start mb-4">
        {t('reports.quickReports.title')}
      </h3>
      <div className="flex-1 space-y-2">
        {reports.map(({ key, icon }) => (
          <button
            key={key}
            className="w-full flex items-center justify-between gap-2 border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <span>{t(`reports.quickReports.${key}`)}</span>
            {icon}
          </button>
        ))}
      </div>
      <button className="mt-4 w-full flex items-center justify-center gap-2 bg-brand text-white text-sm font-medium rounded-lg px-4 py-2.5 hover:bg-brand-light transition-colors">
        <Download size={15} />
        {t('reports.quickReports.exportPdf')}
      </button>
    </div>
  )
}

export default function ReportsPage() {
  const [selectedYear, setSelectedYear] = useState(2025)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <PatientDistributionChart />
        <div className="col-span-2">
          <RevenueLineChart selectedYear={selectedYear} onYearChange={setSelectedYear} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <QuickReportsPanel />
        <QualityIndicatorsPanel />
        <DoctorPerformancePanel />
      </div>

      <InsuranceContracts />
    </div>
  )
}
