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

export interface PublicLecture {
    id: string;
    title: string;
    videoUrl: string | null;
    duration: string | null;
    freePreview: boolean;
    position: number;
}

export interface PublicSection {
    id: string;
    title: string;
    position: number;
    lectures: PublicLecture[];
}

export interface RatingSummary {
    averageRating: number | null;
    reviewsCount: number;
}

export interface CourseSummary extends RatingSummary {
    id: string;
    title: string;
    description: string;
    category: string;
    level: Level;
    price: number;
    thumbnail: string | null;
    instructorName: string;
    lecturesCount: number;
    enrolledCount: number;
    isEnrolled: boolean;
    completedLecturesCount?: number;
    progressPercentage?: number;
}

export interface CourseDetail extends RatingSummary {
    id: string;
    title: string;
    description: string;
    category: string;
    level: Level;
    price: number;
    thumbnail: string | null;
    instructorName: string;
    enrolledCount: number;
    lecturesCount: number;
    isEnrolled: boolean;
    isOwner: boolean;
    sections: PublicSection[];
}

export interface PreviewVideo {
    title: string;
    url: string;
}

export interface CourseProgress {
    completedLectureIds: string[];
    lecturesCount: number;
    completedLecturesCount: number;
    progressPercentage: number;
}

export interface LearnCourse extends CourseProgress {
    id: string;
    title: string;
    description: string;
    category: string;
    thumbnail: string | null;
    instructorName: string;
    sections: InstructorSection[];
}

export interface Review {
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
    updatedAt: string;
    userName: string;
    avatar: string | null;
    isMine: boolean;
}

export interface ReviewsData extends RatingSummary {
    reviews: Review[];
    myReview: Review | null;
    distribution: Record<number, number>;
    canReview: boolean;
}