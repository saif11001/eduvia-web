export type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export type SignupRole = "STUDENT" | "INSTRUCTOR";

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatar: string | null;
    role: Role;
    emailVerified: boolean;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}