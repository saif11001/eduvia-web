import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeftIcon } from "lucide-react";
import { api, getApiError } from "../lib/api";
import type { InstructorCourse } from "../types/course";
import CourseDetailsForm from "../components/instructor/CourseDetailsForm";
import CurriculumEditor from "../components/instructor/CurriculumEditor";

const CourseEditor = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [categories, setCategories] = useState<string[]>([]);
    const [course, setCourse] = useState<InstructorCourse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);

        const load = async () => {
            try {
                const [categoriesRes, courseRes] = await Promise.all([
                    api.get<{ categories: string[] }>("/categories"),
                    id ? api.get<{ course: InstructorCourse }>(`/instructor/courses/${id}`) : Promise.resolve(null),
                ]);
                if (cancelled) return;
                setCategories(categoriesRes.data.categories);
                setCourse(courseRes ? courseRes.data.course : null);
            } catch (error) {
                if (cancelled) return;
                toast.error(getApiError(error).message);
                navigate("/instructor", { replace: true });
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        load();
        return () => {
            cancelled = true;
        };
    }, [id, navigate]);

    const handleSaved = (saved: InstructorCourse) => {
        if (id) {
            setCourse(saved);
        } else {
            navigate(`/instructor/editor/${saved.id}`, { replace: true });
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-secondary/45 text-xs">Loading...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white mb-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
                <div>
                    <Link to="/instructor" className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/65 hover:text-secondary transition">
                        <ArrowLeftIcon className="w-3.5 h-3.5" />
                        Back to Instructor Panel
                    </Link>
                    <h1 className="text-2xl font-medium tracking-tight text-secondary mt-3">
                        {course ? "Edit course" : "New course"}
                    </h1>
                </div>

                <section className="rounded-xl border border-zinc-200 p-5">
                    <h2 className="font-medium mb-4">Course details</h2>
                    <CourseDetailsForm key={course?.id ?? "new"} course={course} categories={categories} onSaved={handleSaved} />
                </section>

                <section className="rounded-xl border border-zinc-200 p-5">
                    <h2 className="font-medium mb-4">Curriculum</h2>
                    {course ? (
                        <CurriculumEditor
                            courseId={course.id}
                            sections={course.sections}
                            onChange={(sections) => setCourse((prev) => (prev ? { ...prev, sections } : prev))}
                        />
                    ) : (
                        <p className="text-xs text-secondary/65">Save the course first, then you can add sections and lectures.</p>
                    )}
                </section>
            </div>
        </div>
    );
};

export default CourseEditor;