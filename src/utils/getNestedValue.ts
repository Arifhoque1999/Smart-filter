export const getNestedValue = (obj: any, path: string) =>
    path.split('.').reduce((acc, key) => acc?.[key], obj)