import { useState, useEffect } from "react"

const UsersPage = () => {
    const [users, setusers] = useState([]);

    useEffect(() => {
        (async () => {
            const response = await fetch("http://localhost:5000/api/users");

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            const result = await response.json();
            setusers(result.data);
        })().catch(console.error);
    }, [])

    return (
        <div>
            <ul>
                {users.map((user, idx) => {
                    return (
                        <li key={idx}>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default UsersPage