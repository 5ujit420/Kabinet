import { logout } from "./authApi";

// Shared authenticated HTTP client for application API requests.
const API_URL = import.meta.env.VITE_API_URL;

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Clear an expired session before returning the error to the caller.
    logout();
    throw new Error("Session expired. Please log in again.");
  }

  if (!response.ok) {
    // API validation errors may be either a message or a list of field errors.
    const errorData = await response.json().catch(() => null);
    let errorMessage = `HTTP error! status: ${response.status}`;

    if (typeof errorData?.detail === "string") {
      errorMessage = errorData.detail;
    } else if (Array.isArray(errorData?.detail)) {
      errorMessage = errorData.detail.map((err) => err.msg).join(", ");
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;

  return response.json();
}
