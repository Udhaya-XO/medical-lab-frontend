// Vite exposes VITE_* variables to the browser. Never put secrets in them.
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(/\/+$/, "");
