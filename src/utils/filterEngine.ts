import type { FilterCondition } from '../types/filters'
import { getNestedValue } from './getNestedValue'

export const applyFilters = (data: any[], filters: FilterCondition[]) => {
    // ✅ Ignore incomplete filters
    const activeFilters = filters.filter(filter => {
        if (!filter.field) return false

        // between needs min & max
        if (filter.operator === 'between') {
            return (
                filter.value &&
                filter.value.min !== undefined &&
                filter.value.max !== undefined
            )
        }

        // multi-select needs values
        if (filter.operator === 'in' || filter.operator === 'notIn') {
            return Array.isArray(filter.value) && filter.value.length > 0
        }

        // boolean is allowed
        if (filter.operator === 'is' && typeof filter.value === 'boolean') {
            return true
        }

        // default check
        return filter.value !== '' && filter.value !== undefined
    })

    return data.filter(row =>
        activeFilters.every(filter => {
            const value = getNestedValue(row, filter.field)

            if (value === undefined || value === null) return false

            switch (filter.operator) {
                case 'equals':
                    return value === filter.value

                case 'contains':
                    return value
                        .toString()
                        .toLowerCase()
                        .includes(filter.value.toLowerCase())

                case 'startsWith':
                    return value
                        .toString()
                        .toLowerCase()
                        .startsWith(filter.value.toLowerCase())

                case 'endsWith':
                    return value
                        .toString()
                        .toLowerCase()
                        .endsWith(filter.value.toLowerCase())

                case 'gt':
                    return value > filter.value

                case 'lt':
                    return value < filter.value

                case 'gte':
                    return value >= filter.value

                case 'lte':
                    return value <= filter.value

                case 'between':
                    return value >= filter.value.min && value <= filter.value.max

                case 'in':
                    return filter.value.some((v: string) => value.includes(v))

                case 'notIn':
                    return !filter.value.some((v: string) => value.includes(v))

                case 'is':
                    return value === filter.value

                default:
                    return true
            }
        })
    )
}