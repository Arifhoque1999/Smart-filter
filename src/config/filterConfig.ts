import type { FieldType } from '../types/filters'

export const filterConfig: {
    field: string
    label: string
    type: FieldType
    options?: string[]
}[] = [
        { field: 'name', label: 'Name', type: 'text' },
        { field: 'department', label: 'Department', type: 'singleSelect', options: ['Engineering', 'HR', 'Sales'] },
        { field: 'salary', label: 'Salary', type: 'number' },
        { field: 'joinDate', label: 'Join Date', type: 'date' },
        { field: 'skills', label: 'Skills', type: 'multiSelect', options: ['React', 'TypeScript', 'Node.js'] },
        { field: 'isActive', label: 'Active', type: 'boolean' },
        { field: 'address.city', label: 'City', type: 'text' }
    ]

export const operatorsByType = {
    text: ['equals', 'contains', 'startsWith', 'endsWith'],
    number: ['equals', 'gt', 'lt', 'gte', 'lte', 'between'],
    date: ['between'],
    singleSelect: ['is'],
    multiSelect: ['in', 'notIn'],
    boolean: ['is']
}