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

export interface InstructorProfile {
    id: string;
    headline: string | null;
    about: string | null;
    expertise: string | null;
    website: string | null;
    linkedin: string | null;
    twitter: string | null;
    youtube: string | null;
}