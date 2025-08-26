import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../types";

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,
      login: (token: string, refreshToken: string) =>
        set({ token, refreshToken }),
      logout: () => set({ token: null, refreshToken: null }),
    }),
    {
      name: "auth-storage",
    }
  )
);

export default useAuthStore;
