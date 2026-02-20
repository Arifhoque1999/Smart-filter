import { useMemo, useState } from 'react'
import { employees } from './data/employees'
import { FilterBuilder } from './components/filters/FilterBuilder'
import { DataTable } from './components/table/DataTable'
import type { FilterCondition } from './types/filters'
import { applyFilters } from './utils/filterEngine'

export default function App() {
  const [filters, setFilters] = useState<FilterCondition[]>([])

  const filteredData = useMemo(
    () => applyFilters(employees, filters),
    [filters]
  )

  return (
    <div style={{ padding: 20 }}>
      <h2>Dynamic Filter System</h2>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <FilterBuilder filters={filters} onChange={setFilters} />

        <p>
          Total Records: {employees.length} | Filtered: {filteredData.length}
        </p>
      </div>


      <DataTable data={filteredData} />
    </div>
  )
}