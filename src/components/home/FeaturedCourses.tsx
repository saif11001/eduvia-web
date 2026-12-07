import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";
import CourseCard from "../CourseCard";
import { api } from "../../lib/api";
import { useAuthStore } from "../../stores/useAuthStore";
import type { CourseSummary } from "../../types/course";

const FeaturedCourses = () => {
    const userId = useAuthStore((s) => s.user?.id);
    const authLoading = useAuthStore((s) => s.isLoading);
    const [courses, setCourses] = useState<CourseSummary[]>([]);

    useEffect(() => {
        if (authLoading) return;
        let cancelled = false;

        api.get<{ courses: CourseSummary[] }>("/courses")
            .then(({ data }) => {
                if (!cancelled) setCourses(data.courses.slice(0, 3));
            })
            .catch(() => {
            });

        return () => {
            cancelled = true;
        };
    }, [authLoading, userId]);

    if (courses.length === 0) return null;

    return (
        <div>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="mb-8">
                    <h2 className="text-xl sm:text-2xl font-medium tracking-tight">Featured Courses</h2>
                    <p className="text-xs sm:text-sm text-secondary/80 mt-1">
                        Curated masterclasses taught by top instructors
                    </p>
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>

                    <div className="text-center pt-2">
                        <Link to="/courses" className="btn-browse-all">
                            <span>Browse All Courses</span>
                            <ArrowRightIcon className="w-3.5 h-3.5 text-primary" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FeaturedCourses;