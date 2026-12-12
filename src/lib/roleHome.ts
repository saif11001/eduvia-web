import type { Role } from "../types/user";

export const homeFor = (role: Role): string => {
    if (role === "INSTRUCTOR") return "/instructor";
    if (role === "STUDENT") return "/my-learning";
    return "/courses";
};

export const INSTRUCTOR_ALLOWED_PATHS = ["/instructor", "/profile"];

export const isInstructorAllowed = (pathname: string): boolean =>
    INSTRUCTOR_ALLOWED_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));