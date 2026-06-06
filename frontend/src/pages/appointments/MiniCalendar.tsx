import { useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface MiniCalendarProps {
  appointmentDates: string[]
}

// Arabic day headers starting from Sunday (getDay() = 0)
const DAY_HEADERS = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']

export default function MiniCalendar({ appointmentDates }: MiniCalendarProps) {
  const { t } = useTranslation('translation')

  // Start on January 2024 to match the mock appointment data
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 0))
  const [selectedDay, setSelectedDay] = useState<number | null>(3)

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  // getDay() returns 0 for Sunday, which lines up with our DAY_HEADERS[0] = 'أحد'
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Pad the start of the grid with null cells, then fill in the actual days.
  // The CSS grid with dir="rtl" places index-0 at the rightmost column,
  // so a Sunday (firstDayOfMonth=0) correctly starts at the rightmost (أحد) column.
  const cells = [
    ...Array(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  // Month label in Arabic, e.g. "يناير 2024"
  const monthLabel = new Intl.DateTimeFormat('ar-SA', {
    month: 'long',
    year: 'numeric',
  }).format(currentMonth)

  function prevMonth() {
    setCurrentMonth(new Date(year, month - 1))
    setSelectedDay(null)
  }

  function nextMonth() {
    setCurrentMonth(new Date(year, month + 1))
    setSelectedDay(null)
  }

  function hasDot(day: number): boolean {
    const pad = (n: number) => String(n).padStart(2, '0')
    const dateStr = `${year}-${pad(month + 1)}-${pad(day)}`
    return appointmentDates.includes(dateStr)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Month navigation header.
          RTL flex: FIRST child = rightmost = ChevronRight = "previous month"
          (pointing right = backwards in RTL reading direction)
          LAST child = leftmost = ChevronLeft = "next month" */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <button
          onClick={prevMonth}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="الشهر السابق"
        >
          <ChevronRight size={16} />
        </button>

        <button className="text-sm font-semibold text-gray-800 flex items-center gap-1">
          {monthLabel}
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        <button
          onClick={nextMonth}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="الشهر التالي"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      {/* Calendar grid with dir="rtl" so the CSS grid positions column-0 at the rightmost slot.
          This means DAY_HEADERS[0] = 'أحد' (Sunday) appears on the far right — correct for Arabic. */}
      <div dir="rtl" className="grid grid-cols-7 gap-0 px-3 pt-3 pb-1">
        {/* Day header row */}
        {DAY_HEADERS.map((day) => (
          <div
            key={day}
            className="text-center text-xs text-gray-400 font-medium pb-2"
          >
            {day}
          </div>
        ))}

        {/* Date cells */}
        {cells.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} />
          }

          const isSelected = day === selectedDay
          const dot = hasDot(day)

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className="flex flex-col items-center py-0.5 rounded transition-colors"
            >
              <span
                className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-brand text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {day}
              </span>
              {/* Green dot shown below dates that have appointments */}
              <span
                className={`w-1 h-1 rounded-full mt-0.5 ${dot ? 'bg-green-500' : 'invisible'}`}
              />
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-100">
        <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
        <span className="text-xs text-gray-500">{t('appointments.calendar.legend')}</span>
      </div>
    </div>
  )
}
