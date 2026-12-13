import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import type { Role } from "../types/user";
import { homeFor } from "../lib/roleHome";
import Loader from "./Loader";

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

    if (isLoading) return <Loader />;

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