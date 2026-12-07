import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import type { Role } from "../types/user";

interface ProtectedRouteProps {
    roles?: Role[];
    children: ReactNode;
}

const ProtectedRoute = ({ roles, children }: ProtectedRouteProps) => {
    const user = useAuthStore((s) => s.user);
    const isLoading = useAuthStore((s) => s.isLoading);
    const openModal = useAuthStore((s) => s.openModal);

    useEffect(() => {
        if (!isLoading && !user) openModal("login");
    }, [isLoading, user, openModal]);

    if (isLoading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
        );
    }

    if (!user || (roles && !roles.includes(user.role))) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;