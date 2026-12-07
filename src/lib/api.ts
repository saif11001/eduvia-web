import axios from "axios";

export const API_URL: string = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

interface ApiErrorBody {
    message?: string;
    code?: string;
    errors?: { field: string; message: string }[];
}

export interface ApiError {
    status?: number;
    code?: string;
    message: string;
}

export const getApiError = (error: unknown): ApiError => {
    if (axios.isAxiosError<ApiErrorBody>(error)) {
        if (!error.response) {
            return { message: "Cannot reach the server. Please try again." };
        }
        const data = error.response.data;
        return {
            status: error.response.status,
            code: data?.code,
            message: data?.errors?.[0]?.message ?? data?.message ?? "Something went wrong",
        };
    }
    return { message: "Something went wrong" };
};

let unauthorizedHandler: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: () => void) => {
    unauthorizedHandler = handler;
};

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            axios.isAxiosError(error) &&
            error.response?.status === 401 &&
            !error.config?.url?.startsWith("/auth/")
        ) {
            unauthorizedHandler?.();
        }
        return Promise.reject(error);
    },
);