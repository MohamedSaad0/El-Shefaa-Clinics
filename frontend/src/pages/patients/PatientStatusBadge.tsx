import { useTranslation } from 'react-i18next'
import type { PatientStatus } from './mockData'

interface PatientStatusBadgeProps {
  status: PatientStatus
}

const styles: Record<PatientStatus, string> = {
  active: 'bg-green-100 text-green-700',
  followup: 'bg-amber-100 text-amber-700',
  chronic: 'bg-red-100 text-red-700',
}

export default function PatientStatusBadge({ status }: PatientStatusBadgeProps) {
  const { t } = useTranslation('translation')

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status]}`}>
      {t(`patients.status.${status}`)}
    </span>
  )
}
