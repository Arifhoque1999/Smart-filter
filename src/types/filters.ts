export type FieldType =
    | 'text'
    | 'number'
    | 'date'
    | 'singleSelect'
    | 'multiSelect'
    | 'boolean'

export type Operator =
    | 'equals'
    | 'contains'
    | 'startsWith'
    | 'endsWith'
    | 'gt'
    | 'lt'
    | 'gte'
    | 'lte'
    | 'between'
    | 'in'
    | 'notIn'
    | 'is'

export interface FilterCondition {
    id: string
    field: string
    type: FieldType
    operator: Operator
    value: any
}