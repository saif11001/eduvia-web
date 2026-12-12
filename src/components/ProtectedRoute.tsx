import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import type { Role } from "../types/user";
import { homeFor } from "../lib/roleHome";

interface ProtectedRouteProps {
    roles?: Role[];
    children: ReactNode;
}

const ProtectedRoute = ({ roles, children }: ProtectedRouteProps) => {
    const user = useAuthStore((s) => s.user);
    const isLoading = useAuthStore((s) => s.isLoading);
    const openModal = useAuthStore((s) => s.openModal);
    const loggingOut = useAuthStore((s) => s.loggingOut);

    useEffect(() => {
        if (!isLoading && !user && !loggingOut) openModal("login");
    }, [isLoading, user, loggingOut, openModal]);

    if (isLoading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/" replace />;
    }

    // دور غلط: نرجّعه لصفحته الخاصة
    if (roles && !roles.includes(user.role)) {
        return <Navigate to={homeFor(user.role)} replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;