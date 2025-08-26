import useAuthStore from "../stores/authStore";

export const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const authStore = useAuthStore.getState();
  let token = authStore.token;

  const res = await fetch(url, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    // attempt refresh
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) throw new Error("Unauthorized");
    const refreshRes = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: refreshToken }),
      }
    );
    if (!refreshRes.ok) throw new Error("Session expired");
    const data = await refreshRes.json();
    token = data.token;
    authStore.login(token as string);
    return fetch(url, {
      ...options,
      headers: { ...options.headers, Authorization: `Bearer ${token}` },
    });
  }
  return res;
};
