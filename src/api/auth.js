// src/api/auth.js

const API_URL = import.meta.env.VITE_API_BACKEND_URL;

export const login = async ({ username, password }) => {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    // Si la respuesta no es JSON, lanza error legible
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
        const errorText = await res.text(); // ← leer texto plano
        throw new Error(`Respuesta inesperada: ${res.status} - ${errorText}`);
    }

    const json = await res.json();

    if (!res.ok) {
        throw new Error(json.message || "Error al iniciar sesión backend");
    }

    return json;
};

