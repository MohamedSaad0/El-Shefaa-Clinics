import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { platformChartData } from './mockData'

// Custom tooltip shown when hovering a bar.
// Recharts passes 'active', 'payload', and 'label' automatically.
function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ value: number; payload: { fill: string } }>
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="bg-gray-800 text-white text-sm px-3 py-2 rounded-lg shadow-lg">
      <p className="font-medium">{label}</p>
      <div className="flex items-center gap-2 mt-1">
        <span
          className="inline-block w-3 h-3 rounded-sm"
          style={{ backgroundColor: payload[0].payload.fill }}
        />
        <span>{payload[0].value}%</span>
      </div>
    </div>
  )
}

export default function PlatformChart() {
  return (
    // ResponsiveContainer makes the chart fill its parent width automatically
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={platformChartData}
        // Give space for Y-axis labels and bar labels
        margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        barCategoryGap="35%"
      >
        {/* Subtle horizontal grid lines */}
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />

        <XAxis
          dataKey="platform"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />

        {/* Y-axis shows percentage ticks from 0% to 8% */}
        <YAxis
          tickFormatter={(v) => `${v}%`}
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
          domain={[0, 8]}
          ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
        />

        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />

        {/* Each bar gets its own fill color from the data via <Cell> */}
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {platformChartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
