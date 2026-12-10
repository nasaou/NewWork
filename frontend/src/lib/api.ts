import axios from "axios";

/**
 * Base URL of the Laravel API.
 *
 * Set VITE_API_URL at build time (see .env.example). The fallback points at
 * `php artisan serve`, so `npm run dev` works with no setup.
 */
const baseURL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
