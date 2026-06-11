import { useTranslation } from 'react-i18next'
import { MousePointerClick, Share2, TrendingUp, UserPlus } from 'lucide-react'
import type { KpiData } from './mockData'

const ICONS: Record<string, React.ReactNode> = {
  ltv: <Share2 size={18} />,
  leads: <UserPlus size={18} />,
  clicks: <MousePointerClick size={18} />,
  roi: <TrendingUp size={18} />,
}

interface KpiCardProps {
  data: KpiData
}

export default function KpiCard({ data }: KpiCardProps) {
  const { t } = useTranslation('translation')

  return (
    <div
      className="min-h-[138px] rounded-[24px] border border-[#D9E5EC] border-l-[4px] bg-white px-5 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
      style={{ borderLeftColor: data.accentColor }}
    >
      <div className="mb-4 flex justify-start">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-[14px]"
          style={{ backgroundColor: data.iconBg, color: data.accentColor }}
        >
          {ICONS[data.id]}
        </div>
      </div>

      <p className="text-start text-[2.25rem] font-bold leading-none tracking-tight text-[#0F172A]">
        {data.value}
      </p>
      <p className="mt-2 text-start text-sm text-[#94A3B8]">{t(data.labelKey)}</p>
    </div>
  )
}
