export const employees = Array.from({ length: 50 }).map((_, i) => ({
    id: i + 1,
    name: `Employee ${i + 1}`,
    email: `emp${i + 1}@company.com`,
    department: ['Engineering', 'HR', 'Sales'][i % 3],
    role: 'Developer',
    salary: 50000 + i * 1000,
    joinDate: '2021-01-01',
    isActive: i % 2 === 0,
    skills: ['React', 'TypeScript', 'Node.js'].slice(0, (i % 3) + 1),
    address: {
        city: ['NY', 'SF', 'LA'][i % 3],
        state: 'CA',
        country: 'USA'
    },
    projects: i % 5,
    lastReview: '2024-01-01',
    performanceRating: 3 + (i % 2)
}))