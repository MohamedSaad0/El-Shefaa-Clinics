import { X, Calendar } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ChronicDisease } from './mockData'

interface AddChronicDiseaseModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (disease: Omit<ChronicDisease, 'id'>) => void
}

export default function AddChronicDiseaseModal({
  isOpen,
  onClose,
  onSave,
}: AddChronicDiseaseModalProps) {
  const { t, i18n } = useTranslation('translation')
  const isRTL = i18n.language === 'ar'
  
  const [formData, setFormData] = useState({
    name: '',
    icd10Code: '',
    status: 'ongoing' as const,
    diseaseType: '',
    diagnosisDate: '',
    medicalNotes: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.currentTarget
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = () => {
    if (!formData.name || !formData.icd10Code || !formData.diagnosisDate) {
      alert(t('common.fillRequiredFields'))
      return
    }

    onSave({
      name: formData.name,
      icd10Code: formData.icd10Code,
      status: formData.status,
      diagnosisDate: formData.diagnosisDate,
    })

    // Reset form
    setFormData({
      name: '',
      icd10Code: '',
      status: 'ongoing',
      diseaseType: '',
      diagnosisDate: '',
      medicalNotes: '',
    })
  }

  if (!isOpen) return null

  return (
    <div className="absolute inset-0  bg-black/50 bg-opacity-40 flex items-center justify-center z-50">
      <div className={`relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${isRTL ? 'dir-rtl' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Header */}
        <div className={`flex items-center px-6 py-4 border-b border-gray-100 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
          >
            <X size={20} />
          </button>
          <h2 className={`font-semibold text-gray-800 flex-1 ${isRTL ? 'text-right pr-3' : 'text-left pl-3'}`}>
            {t('records.conditions.modal.title')}
          </h2>
        </div>

        {/* Form Content */}
        <div className="px-6 py-4 max-h-[70vh] overflow-y-auto">
          <div className="space-y-5">
            {/* Disease Name */}
            <div>
              <label className={`block text-xs font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('records.conditions.modal.diseaseName')}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('records.conditions.modal.diseaseName')}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm ${isRTL ? 'text-right' : 'text-left'}`}
              />
            </div>

            {/* ICD-10 Code */}
            <div>
              <label className={`block text-xs font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('records.conditions.modal.icd10Code')}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="icd10Code"
                value={formData.icd10Code}
                onChange={handleChange}
                placeholder={t('records.conditions.modal.placeholder')}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm ${isRTL ? 'text-right' : 'text-left'}`}
              />
            </div>

             <div className='flex flex-between gap-4'>
                {/* Status */}
                <div className='flex-1'>
                <label className={`block text-xs font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('records.conditions.modal.status')}
                </label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent bg-white text-sm appearance-none cursor-pointer ${isRTL ? 'text-right' : 'text-left'}`}
                >
                    <option value="ongoing">
                    {t('records.diagnosisStatus.ongoing')}
                    </option>
                    <option value="warning">
                    {t('records.diagnosisStatus.warning')}
                    </option>
                </select>
                </div>

                {/* Disease Type */}
                <div className='flex-1'>
                <label className={`block text-xs font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('records.conditions.modal.diseaseType')}
                </label>
                <select
                    name="diseaseType"
                    value={formData.diseaseType}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent bg-white text-sm appearance-none cursor-pointer ${isRTL ? 'text-right' : 'text-left'}`}
                >
                    <option value="chronic">
                    {t('records.diseaseType.chronic')}
                    </option>
                    <option value="infectious">
                    {t('records.diseaseType.infectious')}
                    </option>
                </select>
                </div>
            </div>
            {/* Diagnosis Date */}
            <div>
              <label className={`block text-xs font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('records.conditions.modal.diagnosisDate')}
                <span className="text-red-500">*</span>
              </label>
              <div className={`relative ${isRTL ? 'rtl' : 'ltr'}`}>
                <input
                  type="date"
                  name="diagnosisDate"
                  value={formData.diagnosisDate}
                  onChange={handleChange}
                  placeholder="mm/dd/yyyy"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm ${isRTL ? 'text-right' : 'text-left'}`}
                />
              </div>
            </div>

            {/* Medical Notes */}
            <div>
              <label className={`block text-xs font-medium text-gray-700 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('records.conditions.modal.medicalNotes')}
              </label>
              <textarea
                name="medicalNotes"
                value={formData.medicalNotes}
                onChange={handleChange}
                placeholder={t('records.conditions.modal.medicalNotes')}
                rows={4}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent resize-none text-sm ${isRTL ? 'text-right' : 'text-left'}`}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex gap-3 px-6 py-4 border-t border-gray-100 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <button
            onClick={handleSave}
            className="px-4 py-2.5 bg-brand text-white rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
          >
            {t('records.conditions.modal.save')}
          </button>
          <button
            onClick={onClose}
            className=" px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
          >
            {t('records.conditions.modal.cancel')}
          </button>
        </div>
      </div>
    </div>
  )
}
