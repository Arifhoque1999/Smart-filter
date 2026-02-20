import type { FilterCondition } from '../../types/filters'
import { filterConfig } from '../../config/filterConfig'

export const ValueInput = ({
    filter,
    onChange
}: {
    filter: FilterCondition
    onChange: (v: any) => void
}) => {
    const meta = filterConfig.find(f => f.field === filter.field)

    if (!meta) return null

    if (filter.operator === 'between') {
        return (
            <>
                <input
                    style={{ height: '30px', padding: '5px' }}
                    type="number"
                    placeholder="Min"
                    onChange={e =>
                        onChange({ ...filter.value, min: Number(e.target.value) })
                    }
                />
                <input
                    style={{ height: '30px', padding: '5px' }}
                    type="number"
                    placeholder="Max"
                    onChange={e =>
                        onChange({ ...filter.value, max: Number(e.target.value) })
                    }
                />
            </>
        )
    }

    switch (meta.type) {
        case 'text':
        case 'number':
            return (
                <input
                    type={meta.type === 'number' ? 'number' : 'text'}
                    value={filter.value}
                    onChange={e => onChange(e.target.value)}
                />
            )

        case 'boolean':
            return (
                <input
                    type="checkbox"
                    checked={filter.value || false}
                    onChange={e => onChange(e.target.checked)}
                />
            )

        case 'singleSelect':
            return (
                <select onChange={e => onChange(e.target.value)}>
                    <option value="">Select</option>
                    {meta.options?.map(o => (
                        <option key={o}>{o}</option>
                    ))}
                </select>
            )

        case 'multiSelect':
            return (
                <select multiple onChange={e =>
                    onChange([...e.target.selectedOptions].map(o => o.value))
                }>
                    {meta.options?.map(o => (
                        <option key={o}>{o}</option>
                    ))}
                </select>
            )
    }
}