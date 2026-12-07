export type Level = "Beginner" | "Intermediate" | "Advanced";

export const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced"];

export interface InstructorLecture {
    id: string;
    title: string;
    videoUrl: string;
    duration: string | null;
    freePreview: boolean;
    position: number;
}

export interface InstructorSection {
    id: string;
    title: string;
    position: number;
    lectures: InstructorLecture[];
}

export interface InstructorCourseSummary {
    id: string;
    title: string;
    description: string;
    category: string;
    level: Level;
    price: number;
    thumbnail: string | null;
    enrolledCount: number;
    lecturesCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface InstructorCourse extends InstructorCourseSummary {
    sections: InstructorSection[];
}