import { useTranslation } from 'react-i18next'
import { insuranceContracts } from './mockData'

export default function InsuranceContracts() {
  const { t } = useTranslation('translation')

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="divide-y divide-gray-100">
        {insuranceContracts.map((contract) => (
          /*
            In RTL flex: FIRST child = rightmost, LAST child = leftmost.
            Figma order (right → left): company name + avatar | code | status | button
            So JSX order must be: name+avatar FIRST, then code, then status, then button LAST.
          */
          <div
            key={contract.id}
            className="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors"
          >
            {/* Company name + Avatar — FIRST → rightmost in RTL */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ backgroundColor: contract.avatarColor }}
              >
                {contract.avatarLetter}
              </div>
              <p className="font-medium text-gray-800 text-sm whitespace-nowrap">{contract.company}</p>
            </div>

            {/* Contract code — flex-1 so it fills the middle space */}
            <p className="flex-1 text-xs text-gray-400 truncate text-start">{contract.code}</p>

            {/* Status badge */}
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${
                contract.status === 'active'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {t(`insurance.status.${contract.status}`)}
            </span>

            {/* Action button — LAST → leftmost in RTL */}
            <button className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0 whitespace-nowrap">
              {contract.status === 'expired'
                ? t('insurance.renew')
                : t('insurance.editContract')}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
