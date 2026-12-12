import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeftIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, ListIcon, XIcon } from "lucide-react";
import VideoPlayer from "../components/VideoPlayer";
import { api, getApiError } from "../lib/api";
import type { CourseProgress, InstructorSection, LearnCourse } from "../types/course";

interface LessonListProps {
    sections: InstructorSection[];
    currentId?: string;
    completedIds: string[];
    percent: number;
    onSelect: (lectureId: string) => void;
}

const LessonList = ({ sections, currentId, completedIds, percent, onSelect }: LessonListProps) => {
    let lectureNumber = 0;

    return (
        <div>
            <div className="mb-5">
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Your progress</span>
                    <span className="text-primary tabular-nums">{percent}%</span>
                </div>
                <div className="w-full h-1.5 bg-secondary/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${percent}%` }} />
                </div>
            </div>

            <div className="space-y-5">
                {sections.map((section) => (
                    <div key={section.id}>
                        <h3 className="text-xs font-semibold mb-2">{section.title}</h3>
                        <div className="space-y-1">
                            {section.lectures.map((lecture) => {
                                lectureNumber += 1;
                                const active = lecture.id === currentId;
                                const done = completedIds.includes(lecture.id);

                                return (
                                    <button
                                        key={lecture.id}
                                        type="button"
                                        onClick={() => onSelect(lecture.id)}
                                        className={`w-full flex items-start gap-2.5 p-2.5 rounded-lg text-left text-xs transition ${active ? "bg-primary/5 text-primary" : "hover:bg-secondary/5"}`}
                                    >
                                        {done ? (
                                            <span className="mt-0.5 size-4 shrink-0 rounded-full bg-primary text-white flex items-center justify-center">
                                                <CheckIcon className="size-2.5" strokeWidth={3} />
                                            </span>
                                        ) : (
                                            <span className="mt-0.5 size-4 shrink-0 rounded-full border border-zinc-300" />
                                        )}
                                        <span className="flex-1 min-w-0">
                                            <span className="block font-medium">{lectureNumber}. {lecture.title}</span>
                                            <span className="block text-secondary/45 mt-0.5">{lecture.duration ?? "--:--"}</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CoursePlayer = () => {
    const { id } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState<LearnCourse | null>(null);
    const [completedIds, setCompletedIds] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!id) return;
        let cancelled = false;

        api.get<{ course: LearnCourse }>(`/courses/${id}/learn`)
            .then(({ data }) => {
                if (cancelled) return;
                const loaded = data.course;
                setCourse(loaded);
                setCompletedIds(loaded.completedLectureIds);

                // لو مفيش محاضرة محددة في الرابط، نبدأ بأول محاضرة لسه ما اتخلصتش
                const all = loaded.sections.flatMap((s) => s.lectures);
                const wanted = new URLSearchParams(window.location.search).get("lecture");
                if (!all.some((l) => l.id === wanted)) {
                    const first = all.find((l) => !loaded.completedLectureIds.includes(l.id)) ?? all[0];
                    if (first) setSearchParams({ lecture: first.id }, { replace: true });
                }
            })
            .catch((error) => {
                if (cancelled) return;
                const apiError = getApiError(error);
                toast.error(apiError.message);
                navigate(apiError.status === 403 ? `/courses/${id}` : "/courses", { replace: true });
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id, navigate, setSearchParams]);

    const lectures = useMemo(() => course?.sections.flatMap((s) => s.lectures) ?? [], [course]);
    const currentIndex = Math.max(0, lectures.findIndex((l) => l.id === searchParams.get("lecture")));
    const current = lectures[currentIndex];
    const isCompleted = current ? completedIds.includes(current.id) : false;
    const percent = lectures.length ? Math.round((completedIds.length / lectures.length) * 100) : 0;

    const selectLecture = (lectureId: string) => {
        setSearchParams({ lecture: lectureId }, { replace: true });
        setMobileOpen(false);
    };

    const setCompleted = async (lectureId: string, completed: boolean) => {
        if (!id) return;
        setSaving(true);
        try {
            const url = `/courses/${id}/lectures/${lectureId}/complete`;
            const { data } = completed
                ? await api.post<{ progress: CourseProgress }>(url)
                : await api.delete<{ progress: CourseProgress }>(url);
            setCompletedIds(data.progress.completedLectureIds);
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-secondary/45 text-xs">Loading classroom...</p>
            </div>
        );
    }

    if (!course) return null;

    return (
        <div className="h-full flex">
            <div className="flex-1 min-w-0 overflow-y-auto">
                <div className="max-w-5xl mx-auto p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="min-w-0">
                            <Link to="/my-learning" className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/65 hover:text-secondary transition">
                                <ArrowLeftIcon className="w-3.5 h-3.5" />
                                My Learning
                            </Link>
                            <h1 className="text-lg sm:text-xl font-medium tracking-tight truncate mt-1">{course.title}</h1>
                        </div>
                        <button type="button" onClick={() => setMobileOpen(true)} className="btn-lessons-toggle lg:hidden shrink-0">
                            <ListIcon className="size-3.5" />
                            Lessons
                        </button>
                    </div>

                    {current ? (
                        <>
                            <div className="aspect-video bg-black rounded-xl overflow-hidden">
                                <VideoPlayer
                                    url={current.videoUrl}
                                    title={current.title}
                                    onEnded={() => {
                                        if (!isCompleted) setCompleted(current.id, true);
                                    }}
                                />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                                <div className="min-w-0">
                                    <p className="text-xs text-secondary/45">
                                        Lecture {currentIndex + 1} of {lectures.length}
                                    </p>
                                    <h2 className="font-semibold">{current.title}</h2>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button type="button" className="btn-nav-prev" disabled={currentIndex === 0} onClick={() => selectLecture(lectures[currentIndex - 1].id)} aria-label="Previous lecture">
                                        <ChevronLeftIcon className="size-4" />
                                    </button>
                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => setCompleted(current.id, !isCompleted)}
                                        className={isCompleted ? "btn-cancel" : "btn-save"}
                                    >
                                        {isCompleted ? "Completed ✓ (undo)" : "Mark as complete"}
                                    </button>
                                    <button type="button" className="btn-nav-next" disabled={currentIndex === lectures.length - 1} onClick={() => selectLecture(lectures[currentIndex + 1].id)} aria-label="Next lecture">
                                        <ChevronRightIcon className="size-4" />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <p className="text-xs text-secondary/65 py-10 text-center">This course has no lectures yet.</p>
                    )}

                    <div className="mt-8 pt-6 border-t border-zinc-100">
                        <h3 className="text-sm font-semibold mb-1.5">About this course</h3>
                        <p className="text-xs text-secondary/80 leading-relaxed">{course.description}</p>
                        <p className="text-xs text-secondary/45 mt-3">Instructor: {course.instructorName}</p>
                    </div>
                </div>
            </div>

            {/* Desktop sidebar */}
            <aside className="player-sidebar-desktop">
                <LessonList sections={course.sections} currentId={current?.id} completedIds={completedIds} percent={percent} onSelect={selectLecture} />
            </aside>

            {/* Mobile sidebar */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex justify-end bg-primary-dark/50 lg:hidden" onClick={() => setMobileOpen(false)}>
                    <div className="player-sidebar-mobile-overlay" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-semibold">Lessons</span>
                            <button type="button" className="btn-icon-subtle" onClick={() => setMobileOpen(false)} aria-label="Close lessons">
                                <XIcon className="size-4" />
                            </button>
                        </div>
                        <LessonList sections={course.sections} currentId={current?.id} completedIds={completedIds} percent={percent} onSelect={selectLecture} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default CoursePlayer;