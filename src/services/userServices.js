const API_URL = import.meta.env.VITE_API_URL;

export async function getUsers() {
    const response = await fetch(
        `${API_URL}/api/users/`
    );

    if (!response.ok) {
        throw new Error("Benutzer konnten nicht geladen werden.");
    }

    return response.json();
}

export async function createUser(username, email) {
    const response = await fetch(
        `${API_URL}/api/users/`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, email }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Benutzer konnte nicht erstellt werden.");
    }

    return data;
}