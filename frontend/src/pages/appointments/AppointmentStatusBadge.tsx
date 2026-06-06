import { useTranslation } from 'react-i18next'
import type { AppointmentStatus } from './mockData'

interface AppointmentStatusBadgeProps {
  status: AppointmentStatus
}

const styles: Record<AppointmentStatus, string> = {
  confirmed: 'bg-green-100 text-green-700',
  upcoming:  'bg-amber-100 text-amber-700',
  waiting:   'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function AppointmentStatusBadge({ status }: AppointmentStatusBadgeProps) {
  const { t } = useTranslation('translation')

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status]}`}>
      {t(`appointments.status.${status}`)}
    </span>
  )
}
