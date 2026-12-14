import { useEffect, useState } from "react";
import { getUsers, createUser } from "../services/userServices";
import "../styles/UsersPage.css";

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const loadUsers = () =>
        getUsers().then(setUsers).catch((err) => setError(err.message));

    useEffect(() => {
        loadUsers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await createUser(username.trim(), email.trim());
            setUsername("");
            setEmail("");
            loadUsers();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="page">
            <div className="box">
                <h1>Ploutos</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        placeholder="Benutzername"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="E-Mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit">Erstellen</button>
                </form>

                {error && <p className="error">{error}</p>}

                <ul>
                    {users.map((u) => (
                        <li key={u.id}>
                            <strong>{u.username}</strong>
                            <span>{u.email}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}