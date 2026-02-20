export const DataTable = ({ data }: { data: any[] }) => {
    if (!data.length) return <p>No results found</p>

    return (
        <table border={1} style={{ width: "100%" }} cellPadding={5}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>City</th>
                    <th>Active</th>
                </tr>
            </thead>
            <tbody>
                {data.map(row => (
                    <tr key={row.id}>
                        <td>{row.name}</td>
                        <td>{row.department}</td>
                        <td>{row.salary}</td>
                        <td>{row.address.city}</td>
                        <td>{row.isActive ? 'Yes' : 'No'}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}