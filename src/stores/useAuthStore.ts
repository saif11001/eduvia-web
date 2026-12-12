import { create } from "zustand";
import { api, getApiError, setUnauthorizedHandler } from "../lib/api";
import type { SignupRole, User } from "../types/user";

export type AuthModalMode = "login" | "register" | "verify" | "forgot";

export interface SignupInput {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: SignupRole;
}

interface AuthState {
    user: User | null;
    isLoading: boolean;
    loggingOut: boolean;

    modalOpen: boolean;
    modalMode: AuthModalMode;
    pendingEmail: string;

    checkAuth: () => Promise<void>;
    login: (email: string, password: string) => Promise<"ok" | "unverified">;
    signup: (input: SignupInput) => Promise<{ emailSent: boolean }>;
    verifyEmail: (email: string, code: string) => Promise<void>;
    resendVerification: (email: string) => Promise<void>;
    forgotPassword: (email: string) => Promise<void>;
    resetPassword: (token: string, password: string) => Promise<void>;
    logout: () => Promise<void>;

    openModal: (mode?: AuthModalMode) => void;
    closeModal: () => void;
    setModalMode: (mode: AuthModalMode) => void;
    setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
    user: null,
    isLoading: true,
    loggingOut: false,

    modalOpen: false,
    modalMode: "login",
    pendingEmail: "",

    checkAuth: async () => {
        try {
            const { data } = await api.get<{ user: User }>("/auth/me");
            set({ user: data.user });
        } catch {
            set({ user: null });
        } finally {
            set({ isLoading: false });
        }
    },

    login: async (email, password) => {
        try {
            const { data } = await api.post<{ user: User }>("/auth/login", { email, password });
            set({ user: data.user, modalOpen: false });
            return "ok";
        } catch (error) {
            if (getApiError(error).code === "EMAIL_NOT_VERIFIED") {
                set({ modalMode: "verify", pendingEmail: email });
                return "unverified";
            }
            throw error;
        }
    },

    signup: async (input) => {
        const { data } = await api.post<{ emailSent: boolean }>("/auth/signup", input);
        set({ modalMode: "verify", pendingEmail: input.email });
        return { emailSent: data.emailSent };
    },

    verifyEmail: async (email, code) => {
        const { data } = await api.post<{ user: User }>("/auth/verify-email", { email, code });
        set({ user: data.user, modalOpen: false, pendingEmail: "" });
    },

    resendVerification: async (email) => {
        await api.post("/auth/resend-verification", { email });
    },

    forgotPassword: async (email) => {
        await api.post("/auth/forgot-password", { email });
    },

    resetPassword: async (token, password) => {
        await api.post("/auth/reset-password", { token, password });
    },

    logout: async () => {
        set({ loggingOut: true });
        try {
            await api.post("/auth/logout");
        } finally {
            set({ user: null, loggingOut: false });
        }
    },

    openModal: (mode = "login") => set({ modalOpen: true, modalMode: mode }),
    closeModal: () => set({ modalOpen: false }),
    setModalMode: (mode) => set({ modalMode: mode }),
    setUser: (user) => set({ user }),
}));

setUnauthorizedHandler(() => useAuthStore.setState({ user: null }));