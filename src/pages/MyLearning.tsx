import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BookOpenIcon } from "lucide-react";
import CourseCard from "../components/CourseCard";
import { api, getApiError } from "../lib/api";
import type { CourseSummary } from "../types/course";

const MyLearning = () => {
    const [courses, setCourses] = useState<CourseSummary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get<{ courses: CourseSummary[] }>("/my-courses")
            .then(({ data }) => setCourses(data.courses))
            .catch((error) => toast.error(getApiError(error).message))
            .finally(() => setLoading(false));
    }, []);

    const completedCount = courses.filter((c) => c.progressPercentage === 100).length;

    return (
        <div className="min-h-screen bg-white mb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
                <h1 className="text-2xl font-medium tracking-tight text-secondary">My Learning</h1>
                <p className="mt-1.5 text-sm text-secondary/65">
                    {loading ? "Loading your courses..." : `${courses.length} enrolled • ${completedCount} completed`}
                </p>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-72 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200" />
                        ))}
                    </div>
                ) : courses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 rounded-xl bg-[#f8fafc] border border-dashed border-zinc-200">
                        <div className="empty-state-icon-wrap">
                            <BookOpenIcon className="size-6 text-secondary/45" />
                        </div>
                        <h3 className="mt-3 font-medium">You haven't enrolled in any courses yet</h3>
                        <p className="text-xs text-secondary/65 mt-1">Browse the catalog and start learning today.</p>
                        <Link to="/courses" className="btn-first-course">
                            Browse courses
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
};

export default MyLearning;