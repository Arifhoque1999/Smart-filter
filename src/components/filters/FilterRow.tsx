import { filterConfig, operatorsByType } from '../../config/filterConfig'
import type { FilterCondition } from '../../types/filters'
import { ValueInput } from './ValueInput'

interface Props {
    filter: FilterCondition
    onChange: (filter: FilterCondition) => void
    onDelete: () => void

}

export const FilterRow = ({ filter, onChange, onDelete }: Props) => {
    const fieldMeta = filterConfig.find(f => f.field === filter.field)

    return (
        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <select style={{height:"30px",padding:"5px",marginLeft:"10px"}}
                value={filter.field}
                onChange={e => {
                    const meta = filterConfig.find(f => f.field === e.target.value)!
                    onChange({
                        ...filter,
                        field: meta.field,
                        type: meta.type,
                        operator: operatorsByType[meta.type][0],
                        value: ''
                    })
                }}
            >
                <option value="">Select Field</option>
                {filterConfig.map(f => (
                    <option key={f.field} value={f.field}>
                        {f.label}
                    </option>
                ))}
            </select>

            <select
                style={{ height: "30px", padding: "5px", marginLeft: "10px" }}
                value={filter.operator}
                onChange={e =>
                    onChange({
                        ...filter,
                        operator: e.target.value as FilterCondition['operator']
                    })
                }
            >
                {fieldMeta &&
                    operatorsByType[fieldMeta.type].map(op => (
                        <option key={op} value={op}>
                            {op}
                        </option>
                    ))}
            </select>

            <ValueInput
               
                filter={filter}
                onChange={value => onChange({ ...filter, value })}
             
            />

            <button style={{ backgroundColor: "red", color: "white", padding: "5px", border: "none", outline: "none", height: "30px" , width:"35px", fontWeight:"30px" }} onClick={onDelete}>🗑</button>
        </div>
    )
}