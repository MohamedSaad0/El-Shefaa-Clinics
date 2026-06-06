import { useTranslation } from 'react-i18next'
import type { DiagnosisStatus } from './mockData'

interface DiagnosisStatusBadgeProps {
  status: DiagnosisStatus
}

const styles: Record<DiagnosisStatus, string> = {
  ongoing: 'bg-green-100 text-green-700',
  warning: 'bg-red-100 text-red-700',
}

export default function DiagnosisStatusBadge({ status }: DiagnosisStatusBadgeProps) {
  const { t } = useTranslation('translation')

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${styles[status]}`}>
      {t(`records.diagnosisStatus.${status}`)}
    </span>
  )
}
