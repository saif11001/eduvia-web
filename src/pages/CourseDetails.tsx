import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeftIcon, BookOpenIcon, UsersIcon } from "lucide-react";
import CourseCurriculumList from "../components/course/CourseCurriculumList";
import CourseEnrollCard from "../components/course/CourseEnrollCard";
import CoursePreviewModal from "../components/course/CoursePreviewModal";
import CourseReviews from "../components/course/CourseReviews";
import Stars from "../components/Stars";
import { api, getApiError } from "../lib/api";
import { useAuthStore } from "../stores/useAuthStore";
import type { CourseDetail, PreviewVideo, RatingSummary } from "../types/course";

const CourseDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const user = useAuthStore((s) => s.user);
    const authLoading = useAuthStore((s) => s.isLoading);
    const openModal = useAuthStore((s) => s.openModal);
    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [ratingSummary, setRatingSummary] = useState<RatingSummary>({ averageRating: null, reviewsCount: 0 });
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [previewVideo, setPreviewVideo] = useState<PreviewVideo | null>(null);

    useEffect(() => {
        if (!id || authLoading) return;
        let cancelled = false;

        api.get<{ course: CourseDetail }>(`/courses/${id}`)
            .then(({ data }) => {
                if (cancelled) return;
                setCourse(data.course);
                setRatingSummary({ averageRating: data.course.averageRating, reviewsCount: data.course.reviewsCount });
            })
            .catch((error) => {
                if (cancelled) return;
                setCourse(null);
                const apiError = getApiError(error);
                if (apiError.status !== 404) toast.error(apiError.message);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id, authLoading, user?.id]);

    const handleEnroll = async () => {
        if (!course) return;

        if (!user) {
            openModal("login");
            return;
        }
        if (course.isOwner) {
            navigate(`/instructor/editor/${course.id}`);
            return;
        }
        if (course.isEnrolled) {
            navigate(`/learn/${course.id}`);
            return;
        }

        setEnrolling(true);
        try {
            await api.post(`/courses/${course.id}/enroll`);
            toast.success("You're enrolled!");
            navigate(`/learn/${course.id}`);
        } catch (error) {
            toast.error(getApiError(error).message);
            setEnrolling(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-secondary/45 text-xs">Loading course details...</p>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-lg font-semibold mb-2">Course not found</h2>
                <Link to="/courses" className="text-xs font-medium text-primary hover:underline">
                    Back to Catalog
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white text-secondary">
            {/* Top Navigation Bar */}
            <div className="border-b border-zinc-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                    <Link to="/courses" className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/65 hover:text-secondary transition">
                        <ArrowLeftIcon className="w-3.5 h-3.5" />
                        Back to Courses
                    </Link>
                </div>
            </div>

            {/* Course Banner */}
            <div className="border-b border-zinc-100 py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Course Info */}
                        <div className="lg:col-span-2 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="badge-category">{course.category}</span>
                                <span className="badge-level">{course.level}</span>
                            </div>

                            <h1 className="text-2xl sm:text-4xl font-medium tracking-tight leading-tight font-urbanist">{course.title}</h1>
                            <p className="text-xs sm:text-sm text-secondary/80 leading-relaxed max-w-2xl">{course.description}</p>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-secondary/80">
                                <div>
                                    Instructor: <span className="text-secondary">{course.instructorName}</span>
                                </div>
                                {ratingSummary.reviewsCount > 0 && ratingSummary.averageRating !== null && (
                                    <div className="flex items-center gap-1.5">
                                        <Stars value={ratingSummary.averageRating} />
                                        <span className="font-medium text-secondary tabular-nums">{ratingSummary.averageRating.toFixed(1)}</span>
                                        <span className="tabular-nums">({ratingSummary.reviewsCount})</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-1.5">
                                    <BookOpenIcon className="w-3.5 h-3.5 text-primary" />
                                    <span>{course.lecturesCount} lessons</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <UsersIcon className="w-3.5 h-3.5 text-secondary/80" />
                                    <span>{course.enrolledCount} enrolled</span>
                                </div>
                            </div>

                            <div className="max-w-3xl pt-15">
                                <h2 className="text-xl font-medium mb-1">Curriculum & Syllabus</h2>
                                <p className="text-xs text-secondary/65 mb-6">
                                    {course.sections.length} {course.sections.length === 1 ? "section" : "sections"} • {course.lecturesCount} lectures
                                </p>

                                <CourseCurriculumList courseId={course.id} sections={course.sections} isEnrolled={course.isEnrolled} onPreview={setPreviewVideo} />
                            </div>

                            <div className="max-w-3xl pt-12 pb-40">
                                <CourseReviews courseId={course.id} onSummaryChange={setRatingSummary} />
                            </div>
                        </div>

                        {/* Action Card */}
                        <CourseEnrollCard course={course} enrolling={enrolling} onEnroll={handleEnroll} onPreview={setPreviewVideo} />
                    </div>
                </div>
            </div>

            {/* Video Preview Modal */}
            <CoursePreviewModal previewVideo={previewVideo} onClose={() => setPreviewVideo(null)} />
        </div>
    );
};

export default CourseDetails;