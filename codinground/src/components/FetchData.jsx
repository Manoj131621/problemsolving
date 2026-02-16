import { useEffect, useState } from "react"

function App() {
    const [formData, setFormData] = useState({ name: "", email: "" })
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true) // Track loading state

    // Function to fetch data from an API
    const fetchData = async () => {
        try {
            setLoading(true)
            const response = await fetch("https://jsonplaceholder.typicode.com/users")
            if (!response.ok) throw new Error("Network response was not ok")
            const data = await response.json()
            setUsers(data) // Populate table with fetched users
        } catch (error) {
            console.error("Error fetching data:", error)
        } finally {
            setLoading(false)
        }
    }

    // Call fetchData once when the component mounts
    useEffect(() => {
        fetchData()
    }, [])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.name || !formData.email) return
        setUsers([formData, ...users]) // Add new user to the top of the list
        setFormData({ name: "", email: "" })
    }

    return (
        <div>
            <h2>Add User</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
                <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
                <button type="submit">Submit</button>
            </form>

            <h2>User Table</h2>
            {loading ? (
                <p>Loading users...</p>
            ) : users.length > 0 ? (
                <table border="1">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id || index}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No data available.</p>
            )}
        </div>
    )
}

export default App
