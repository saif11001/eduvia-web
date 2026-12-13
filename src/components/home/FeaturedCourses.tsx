import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";
import CourseCard from "../CourseCard";
import Loader from "../Loader";
import { api } from "../../lib/api";
import { useAuthStore } from "../../stores/useAuthStore";
import type { CourseSummary } from "../../types/course";

const FeaturedCourses = () => {
    const userId = useAuthStore((s) => s.user?.id);
    const authLoading = useAuthStore((s) => s.isLoading);
    const [courses, setCourses] = useState<CourseSummary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authLoading) return;
        let cancelled = false;

        api.get<{ courses: CourseSummary[] }>("/courses")
            .then(({ data }) => {
                if (!cancelled) setCourses(data.courses.slice(0, 3));
            })
            .catch(() => {
                // لو فيه خطأ السيكشن بيتخفى بس
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [authLoading, userId]);

    // بعد ما التحميل يخلص ولو مفيش كورسات (أو حصل خطأ) نخفي القسم
    if (!loading && !authLoading && courses.length === 0) return null;

    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="inline-block text-3xl sm:text-5xl font-semibold tracking-tight text-primary-dark">
                        Featured Courses
                        {/* خط ذهبي منحني تحت العنوان */}
                        <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true" className="block w-full h-3 sm:h-4 mt-1 text-accent">
                            <path d="M4 12 C 70 3, 190 2, 296 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                        </svg>
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-secondary/70">
                        Curated masterclasses taught by top instructors
                    </p>
                </div>

                {loading || authLoading ? (
                    <Loader label="Loading featured courses..." />
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>

                        <div className="text-center mt-10">
                            <Link to="/courses" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors">
                                <span>Browse All Courses</span>
                                <ArrowRightIcon className="size-4 text-accent" />
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default FeaturedCourses;