import { useState } from "react";
import { ChevronDownIcon, ClockIcon, LockIcon, PlayIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { PreviewVideo, PublicSection } from "../../types/course";

interface CourseCurriculumListProps {
    courseId: string;
    sections: PublicSection[];
    isEnrolled: boolean;
    onPreview: (video: PreviewVideo) => void;
}

const CourseCurriculumList = ({ courseId, sections, isEnrolled, onPreview }: CourseCurriculumListProps) => {
    // الأقسام كلها مقفولة في الأول، والدروس بتظهر بس لما القسم يتفتح
    const [openIds, setOpenIds] = useState<Set<string>>(new Set());

    if (sections.length === 0) {
        return <p className="text-xs text-secondary/45">No lectures uploaded yet.</p>;
    }

    const toggle = (id: string) =>
        setOpenIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    // رقم أول درس في كل قسم عشان الترقيم يفضل متسلسل حتى والأقسام مقفولة
    let counter = 0;
    const startNumbers = sections.map((s) => {
        const start = counter;
        counter += s.lectures.length;
        return start;
    });

    return (
        <div className="space-y-3">
            {sections.map((section, index) => {
                const isOpen = openIds.has(section.id);

                return (
                    <div key={section.id} className="rounded-xl border border-zinc-200 overflow-hidden">
                        <button
                            type="button"
                            onClick={() => toggle(section.id)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-zinc-50 hover:bg-zinc-100 transition text-left"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <ChevronDownIcon className={`size-4 shrink-0 text-secondary/65 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                                <h3 className="text-sm font-semibold truncate">{section.title}</h3>
                            </div>
                            <span className="text-xs text-secondary/45 shrink-0">
                                {section.lectures.length} {section.lectures.length === 1 ? "lecture" : "lectures"}
                            </span>
                        </button>

                        {isOpen && (
                            <div className="max-h-96 overflow-y-auto p-3 space-y-2">
                                {section.lectures.map((lecture, i) => (
                                    <div key={lecture.id} className="lecture-row">
                                        <div className="flex items-center gap-3">
                                            <div className="size-6 rounded-full bg-secondary/5 flex items-center justify-center text-xs font-medium">
                                                {startNumbers[index] + i + 1}
                                            </div>
                                            <div>
                                                <p>{lecture.title}</p>
                                                <div className="flex items-center gap-1.5 text-xs text-secondary/45 mt-1">
                                                    <ClockIcon className="size-3" />
                                                    <span>{lecture.duration || "5 mins"}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            {isEnrolled ? (
                                                <Link to={`/learn/${courseId}?lecture=${lecture.id}`} className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                                                    <PlayIcon strokeWidth={2.5} className="size-2.5" />
                                                    Play
                                                </Link>
                                            ) : lecture.freePreview && lecture.videoUrl ? (
                                                <button className="btn-preview" onClick={() => onPreview({ title: lecture.title, url: lecture.videoUrl! })}>
                                                    <PlayIcon strokeWidth={2.5} className="size-2.5" />
                                                    Preview
                                                </button>
                                            ) : (
                                                <div className="flex items-center gap-1 text-secondary/45 text-xs">
                                                    <LockIcon className="size-3" />
                                                    Locked
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default CourseCurriculumList;