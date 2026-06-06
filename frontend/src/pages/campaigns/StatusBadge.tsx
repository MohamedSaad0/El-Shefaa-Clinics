import { useTranslation } from 'react-i18next'
import type { CampaignStatus } from './mockData'

const styles: Record<CampaignStatus, string> = {
  active: 'bg-green-100 text-green-700',
  scheduled: 'bg-amber-100 text-amber-700',
  expired: 'bg-red-100 text-red-700',
}

export default function StatusBadge({ status }: { status: CampaignStatus }) {
  const { t } = useTranslation('translation')
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status]}`}>
      {t(`campaigns.status.${status}`)}
    </span>
  )
}
