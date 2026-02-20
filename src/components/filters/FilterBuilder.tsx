import type { FilterCondition } from '../../types/filters'
import { FilterRow } from './FilterRow'

interface Props {
    filters: FilterCondition[]
    onChange: (filters: FilterCondition[]) => void
}

export const FilterBuilder = ({ filters, onChange }: Props) => {
    const addFilter = () => {
        onChange([
            ...filters,
            {
                id: crypto.randomUUID(),
                field: '',
                type: 'text',
                operator: 'equals',
                value: ''
            }
        ])
    }

    return (
        <div style={{display:"flex"}}>
            
            <button  style={{backgroundColor:"blue",color:"white",padding:"5px",border:"none",outline:"none",height:"30px"}} onClick={addFilter}>+ Add Filter</button>
            {filters.map(f => (
                <FilterRow
                    key={f.id}
                    filter={f}
                    onChange={updated =>
                        onChange(filters.map(x => (x.id === f.id ? updated : x)))
                    }
                    onDelete={() => onChange(filters.filter(x => x.id !== f.id))}
                />
            ))}
        </div>
    )
}