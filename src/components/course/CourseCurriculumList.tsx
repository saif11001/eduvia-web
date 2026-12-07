import { ClockIcon, LockIcon, PlayIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { PreviewVideo, PublicSection } from "../../types/course";

interface CourseCurriculumListProps {
    courseId: string;
    sections: PublicSection[];
    isEnrolled: boolean;
    onPreview: (video: PreviewVideo) => void;
}

const CourseCurriculumList = ({ courseId, sections, isEnrolled, onPreview }: CourseCurriculumListProps) => {
    if (sections.length === 0) {
        return <p className="text-xs text-secondary/45">No lectures uploaded yet.</p>;
    }

    let lectureNumber = 0;

    return (
        <div className="space-y-6">
            {sections.map((section) => (
                <div key={section.id}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-semibold">{section.title}</h3>
                        <span className="text-xs text-secondary/45">
                            {section.lectures.length} {section.lectures.length === 1 ? "lecture" : "lectures"}
                        </span>
                    </div>

                    <div className="space-y-2">
                        {section.lectures.map((lecture) => {
                            lectureNumber += 1;

                            return (
                                <div key={lecture.id} className="lecture-row">
                                    <div className="flex items-center gap-3">
                                        <div className="size-6 rounded-full bg-secondary/5 flex items-center justify-center text-xs font-medium">
                                            {lectureNumber}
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
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CourseCurriculumList;