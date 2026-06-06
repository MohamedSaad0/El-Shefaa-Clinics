import { useState } from 'react'
import AppointmentsTable from './AppointmentsTable'
import MiniCalendar from './MiniCalendar'
import AddAppointmentModal from './AddAppointmentModal'
import InsuranceContracts from '../campaigns/InsuranceContracts'
import type { AppointmentFormData } from './mockData'
import { appointments, APPOINTMENT_DATES } from './mockData'

export default function AppointmentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleSubmit(data: AppointmentFormData) {
    // In production: POST to API. For mock, just close the modal.
    console.log('New appointment booked:', data)
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Two-column flex layout.
          In RTL flex, the FIRST child renders on the RIGHT.
          So: MiniCalendar (FIRST) → right side, AppointmentsTable (SECOND) → left side.
          This matches the Figma: calendar on the right, list on the left. */}
      <div className="flex gap-6 items-start">
        {/* RIGHT in RTL: MiniCalendar (fixed width) */}
        <div className="w-[300px] flex-shrink-0">
          <MiniCalendar appointmentDates={APPOINTMENT_DATES} />
        </div>

        {/* LEFT in RTL: Appointments list (fills remaining width) */}
        <div className="flex-1">
          <AppointmentsTable
            appointments={appointments}
            onAddAppointment={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      {/* Insurance contracts — always visible at the bottom */}
      <InsuranceContracts />

      {/* Modal is a sibling to page content; fixed+z-50 positions it above everything */}
      <AddAppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
