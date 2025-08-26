import { fetchWithAuth } from "./fetchWithAuth";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const login = async (email: string, password: string) => {
  const res = await fetchWithAuth(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Login failed");
  }

  return res.json() as Promise<{ token: string; refreshToken: string }>;
};

export const signup = async (email: string, password: string) => {
  const res = await fetchWithAuth(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Signup failed");
  }

  return res.json() as Promise<{ token?: string }>;
};
