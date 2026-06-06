import { useTranslation } from 'react-i18next'
import { TrendingUp, Users, MousePointerClick, Share2 } from 'lucide-react'
import type { KpiData } from './mockData'

// Maps a KPI id to its icon component
const ICONS: Record<string, React.ReactNode> = {
  ltv: <Share2 size={20} />,
  leads: <Users size={20} />,
  clicks: <MousePointerClick size={20} />,
  roi: <TrendingUp size={20} />,
}

interface KpiCardProps {
  data: KpiData
}

// KpiCard renders a single stat tile.
// Layout: icon at the top (right-aligned in RTL via justify-start), large value, then label.
// border-l-4 = physical left border — stays on the left in both RTL and LTR.
// justify-start in RTL flex = right side (where Arabic reading begins).
export default function KpiCard({ data }: KpiCardProps) {
  const { t } = useTranslation('translation')

  return (
    <div
      className="bg-white rounded-xl p-6 shadow-sm flex-1 border-l-4"
      style={{ borderColor: data.accentColor }}
    >
      {/* Icon — justify-start aligns it to the RIGHT in RTL (= inline-start side) */}
      <div className="flex justify-start mb-4">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: data.iconBg, color: data.accentColor }}
        >
          {ICONS[data.id]}
        </div>
      </div>


      <p className="text-3xl font-bold text-gray-800 text-start leading-none">{data.value}</p>
      <p className="text-sm text-gray-500 mt-2 text-start">{t(data.labelKey)}</p>
    </div>
  )
}
