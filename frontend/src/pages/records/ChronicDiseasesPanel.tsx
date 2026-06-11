import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ChronicDisease } from './mockData'
import DiagnosisStatusBadge from './DiagnosisStatusBadge'
import AddChronicDiseaseModal from './AddChronicDiseaseModal'

interface ChronicDiseasesPanelProps {
  diseases: ChronicDisease[]
  onAddDisease?: (disease: Omit<ChronicDisease, 'id'>) => void
}

export default function ChronicDiseasesPanel({ diseases, onAddDisease }: ChronicDiseasesPanelProps) {
  const { t } = useTranslation('translation')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSaveDisease = (newDisease: Omit<ChronicDisease, 'id'>) => {
    onAddDisease?.(newDisease)
    setIsModalOpen(false)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Header: title (FIRST = right in RTL) | Add button (LAST = left in RTL) */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-800 text-start">
          {t('records.conditions.title')}
        </h2>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-1.5 bg-brand text-white text-xs px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity">
          <Plus size={14} />
          {t('records.conditions.addBtn')}
        </button>
      </div>

      {/* Disease list — divide-y creates the border between rows */}
      <div className="divide-y divide-gray-100">
        {diseases.map((disease) => (
          <div
            key={disease.id}
            className="flex items-center justify-between px-6 py-4"
          >
            {/* Disease info (FIRST = right in RTL) */}
            <div className="text-start">
              <p className="font-medium text-gray-800 text-sm">{disease.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {t('records.conditions.diagnosis')}: {disease.diagnosisDate}
                {' | '}
                {t('records.conditions.icd10')}: {disease.icd10Code}
              </p>
            </div>

            {/* Status badge (LAST = left in RTL) */}
            <DiagnosisStatusBadge status={disease.status} />
          </div>
        ))}
      </div>

      {/* Modal */}
      <AddChronicDiseaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveDisease}
      />
    </div>
  )
}
