import { useState } from 'react'
import PatientsTable from './PatientsTable'
import AddPatientModal from './AddPatientModal'
import type { PatientFormData, PatientSpecialty, PatientStatus } from './mockData'
import { patients } from './mockData'
import InsuranceContracts from '../campaigns/InsuranceContracts'

export default function PatientsPage() {
  // All filter + modal state lives here so PatientsTable stays purely presentational.
  // Keeping state in the parent also makes it easy to show filtered counts or reset filters later.
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [specialtyFilter, setSpecialtyFilter] = useState<PatientSpecialty | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<PatientStatus | 'all'>('all')

  // Filtering is computed inline — no useMemo needed at mock-data scale (7 items).
  // When this connects to a real API, filtering will move server-side.
  const filteredPatients = patients.filter((p) => {
    const fullName = `${p.firstName} ${p.familyName}`
    const matchesSearch =
      search === '' ||
      fullName.includes(search) ||
      p.nationalId.includes(search) ||
      p.id.includes(search)
    const matchesSpecialty = specialtyFilter === 'all' || p.specialty === specialtyFilter
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter
    return matchesSearch && matchesSpecialty && matchesStatus
  })

  function handleAddPatient(data: PatientFormData) {
    // In production: POST to API with `data`, then refresh the patient list.
    // For now we just close the modal — the mock data list stays unchanged.
    console.log('New patient submitted:', data)
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <PatientsTable
        patients={filteredPatients}
        search={search}
        onSearchChange={setSearch}
        specialtyFilter={specialtyFilter}
        onSpecialtyFilterChange={setSpecialtyFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onAddPatient={() => setIsModalOpen(true)}
      />
      
      {/* Insurance contracts — always visible at the bottom */}
      <InsuranceContracts />
      {/* Modal is rendered here (sibling to table) so it sits at the top of the page's
          stacking context. The fixed+z-50 positioning makes it appear above everything. */}
      <AddPatientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPatient}
      />
    </div>
  )
}
