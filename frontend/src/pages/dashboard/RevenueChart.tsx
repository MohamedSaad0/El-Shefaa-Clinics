import { useTranslation } from 'react-i18next'
import { Download } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { revenueData } from './mockData'

function CustomTooltip({ active, payload, label }: {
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
          <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: p.color }} />
          <span>{p.name}: {p.value}K</span>
        </div>
      ))}
    </div>
  )
}

export default function RevenueChart() {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div className="text-start">
          <h3 className="font-bold text-gray-800">{t('dashboard.revenueChart.title')}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{t('dashboard.revenueChart.subtitle')}</p>
        </div>
        <button className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
          <Download size={13} />
          {t('dashboard.revenueChart.export')}
        </button>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={revenueData}
          margin={{ top: 16, right: 4, left: -16, bottom: 0 }}
          barCategoryGap="30%"
          barGap={3}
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
            ticks={[0, 20, 40, 60, 80]}
            domain={[0, 90]}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
          <Legend
            iconType="square"
            iconSize={10}
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            formatter={(value) => (
              <span style={{ color: '#6B7280' }}>{value}</span>
            )}
          />
          <Bar
            dataKey="revenue"
            name={t('dashboard.revenueChart.revenue')}
            fill="#0D9488"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="claims"
            name={t('dashboard.revenueChart.claims')}
            fill="#F59E0B"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
