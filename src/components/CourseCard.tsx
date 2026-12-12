import { BookOpenIcon, StarIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { CourseSummary } from "../types/course";
import CourseThumbnail from "./course/CourseThumbnail";

interface CourseCardProps {
    course: CourseSummary;
}

const CourseCard = ({ course }: CourseCardProps) => {
    const { isEnrolled } = course;
    const isFree = course.price === 0;

    return (
        <div>
            <Link to={isEnrolled ? `/learn/${course.id}` : `/courses/${course.id}`} className="group course-card">
                <div>
                    {/* Thumbnail Header */}
                    <div className="relative aspect-video w-full overflow-hidden bg-secondary/5">
                        <CourseThumbnail
                            src={course.thumbnail}
                            title={course.title}
                            category={course.category}
                            className="group-hover:scale-[1.02] transition duration-300"
                        />
                        <div className="absolute top-3 right-3">
                            <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-zinc-50 text-secondary/80 border border-zinc-100">
                                {course.category}
                            </span>
                        </div>
                        {isEnrolled && typeof course.progressPercentage === "number" && (
                            <div className="absolute bottom-2 left-3 right-3 bg-white p-2 rounded-lg border border-zinc-200">
                                <div className="flex justify-between text-[10px] font-semibold mb-1">
                                    <span>Progress</span>
                                    <span className="text-primary tabular-nums">{course.progressPercentage}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-secondary/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${course.progressPercentage}%` }} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                        <p className="text-xs font-medium text-secondary/65 mb-1.5">{course.instructorName}</p>
                        <h3 className="course-card-title">{course.title}</h3>
                        <p className="text-xs text-secondary/65 line-clamp-2 leading-relaxed">{course.description}</p>

                        {course.reviewsCount > 0 && course.averageRating !== null && (
                            <div className="flex items-center gap-1 mt-3 text-xs text-secondary/65">
                                <StarIcon className="size-3.5 fill-amber-400 text-amber-400" />
                                <span className="font-semibold text-secondary tabular-nums">{course.averageRating.toFixed(1)}</span>
                                <span className="tabular-nums">({course.reviewsCount})</span>
                            </div>
                        )}
                    </div>
                </div>
                <div className="p-5 border-t border-zinc-100 mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-secondary/65">
                        <BookOpenIcon className="w-3.5 h-3.5 text-primary" />
                        <span>{course.lecturesCount} {course.lecturesCount === 1 ? "lesson" : "lessons"}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div>
                            {isFree ? (
                                <span className="px-2 py-0.5 rounded-full bg-accent/20 text-primary-dark text-[10px] font-bold uppercase tracking-wider">Free</span>
                            ) : (
                                <span className="text-sm font-medium tabular-nums">${course.price}</span>
                            )}
                        </div>
                        <span className="btn-pill-primary">
                            {isEnrolled ? (course.progressPercentage === 100 ? "Completed" : "Continue") : "Details"}
                        </span>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default CourseCard;