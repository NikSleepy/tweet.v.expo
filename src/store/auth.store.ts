import { create } from "zustand";

type AuthToken = {
    token: string | null;
    setToken: (token: string | null) => void;
    clearToken: () => void;
}

export const useAuthStore = create<AuthToken>((set) => ({
    token: null,
    setToken: (token) => set({ token }),
    clearToken: () => set({ token: null }),
}));