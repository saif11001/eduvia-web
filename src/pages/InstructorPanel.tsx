import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BookOpenIcon, LayersIcon, PencilIcon, PlusIcon, Trash2Icon, UsersIcon } from "lucide-react";
import { api, getApiError } from "../lib/api";
import type { InstructorCourseSummary } from "../types/course";
import CourseThumbnail from "../components/course/CourseThumbnail";

const InstructorPanel = () => {
    const [courses, setCourses] = useState<InstructorCourseSummary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get<{ courses: InstructorCourseSummary[] }>("/instructor/courses")
            .then(({ data }) => setCourses(data.courses))
            .catch((error) => toast.error(getApiError(error).message))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (course: InstructorCourseSummary) => {
        if (!window.confirm(`Delete "${course.title}"? This can't be undone.`)) return;
        try {
            await api.delete(`/instructor/courses/${course.id}`);
            setCourses((prev) => prev.filter((c) => c.id !== course.id));
            toast.success("Course deleted");
        } catch (error) {
            toast.error(getApiError(error).message);
        }
    };

    const stats = [
        { label: "Courses", value: courses.length, icon: LayersIcon },
        { label: "Students", value: courses.reduce((sum, c) => sum + c.enrolledCount, 0), icon: UsersIcon },
        { label: "Lectures", value: courses.reduce((sum, c) => sum + c.lecturesCount, 0), icon: BookOpenIcon },
    ];

    return (
        <div className="min-h-screen bg-white mb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-medium tracking-tight text-secondary">Instructor Panel</h1>
                        <p className="mt-1.5 text-sm text-secondary/65">Manage your courses and curriculum.</p>
                    </div>
                    <Link to="/instructor/editor" className="btn-create-course">
                        <PlusIcon className="size-4" />
                        New course
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                    {stats.map(({ label, value, icon: Icon }) => (
                        <div key={label} className="relative rounded-xl border border-zinc-200 p-5 overflow-hidden">
                            <div className="stat-card-icon">
                                <Icon className="size-5" />
                            </div>
                            <p className="text-xs text-secondary/65">{label}</p>
                            <p className="text-3xl font-medium mt-1 tabular-nums">{loading ? "-" : value}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-8">
                    {loading ? (
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-24 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200" />
                            ))}
                        </div>
                    ) : courses.length === 0 ? (
                        <div className="text-center py-16 rounded-xl bg-[#f8fafc] border border-dashed border-zinc-200">
                            <div className="empty-state-icon-wrap">
                                <BookOpenIcon className="size-6 text-secondary/45" />
                            </div>
                            <h3 className="mt-3 font-medium">You haven't created any courses yet</h3>
                            <p className="text-xs text-secondary/65 mt-1">Create your first course and start adding lectures.</p>
                            <Link to="/instructor/editor" className="btn-first-course">
                                <PlusIcon className="size-4" />
                                Create your first course
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {courses.map((course) => (
                                <div key={course.id} className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 hover:border-zinc-300 transition">
                                    <div className="hidden sm:block w-32 aspect-video rounded-lg bg-secondary/5 overflow-hidden shrink-0">
                                        <CourseThumbnail src={course.thumbnail} title={course.title} category={course.category} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <span className="badge-category">{course.category}</span>
                                            <span className="badge-level">{course.level}</span>
                                        </div>
                                        <h3 className="font-semibold truncate">{course.title}</h3>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-secondary/65">
                                            <span>{course.price === 0 ? "Free" : `$${course.price}`}</span>
                                            <span>{course.lecturesCount} {course.lecturesCount === 1 ? "lecture" : "lectures"}</span>
                                            <span>{course.enrolledCount} enrolled</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                        <Link to={`/instructor/editor/${course.id}`} className="btn-icon-subtle" aria-label="Edit course">
                                            <PencilIcon className="size-4" />
                                        </Link>
                                        <button type="button" onClick={() => handleDelete(course)} className="btn-delete" aria-label="Delete course">
                                            <Trash2Icon className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InstructorPanel;