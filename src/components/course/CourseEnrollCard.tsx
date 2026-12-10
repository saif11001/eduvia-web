import { CheckIcon, PlayIcon } from "lucide-react";
import type { CourseDetail, PreviewVideo } from "../../types/course";
import CourseThumbnail from "./CourseThumbnail";

interface CourseEnrollCardProps {
    course: CourseDetail;
    enrolling: boolean;
    onEnroll: () => void;
    onPreview: (video: PreviewVideo) => void;
}

const DUMMY_FEATURES = [
    "Full lifetime access",
    "Access on mobile and desktop",
    "Certificate of completion",
    "30-day money-back guarantee",
    "Downloadable resources",
];

const CourseEnrollCard = ({ course, enrolling, onEnroll, onPreview }: CourseEnrollCardProps) => {
    const firstPreview = course.sections
        .flatMap((section) => section.lectures)
        .find((lecture) => lecture.freePreview && lecture.videoUrl);

    const buttonLabel = enrolling
        ? "Processing..."
        : course.isOwner
            ? "Manage Course"
            : course.isEnrolled
                ? "Go to Classroom"
                : course.price === 0
                    ? "Enroll for Free"
                    : "Enroll Now";

    return (
        <div className="bg-white rounded-xl border border-zinc-200 ">
            <div className="relative aspect-video rounded-t-lg overflow-hidden bg-secondary/5 group">
                <CourseThumbnail src={course.thumbnail} title={course.title} category={course.category} />
                {firstPreview && (
                    <button className="video-overlay-btn" title="Watch Free Preview" onClick={() => onPreview({ title: firstPreview.title, url: firstPreview.videoUrl! })}>
                        <div className="play-circle">
                            <PlayIcon className="size-4 fill-primary text-primary" />
                        </div>
                    </button>
                )}
            </div>

            <div className="p-6">
                <div className="flex items-baseline justify-between">
                    <span className="text-xl font-medium">{course.price === 0 ? "Free" : `$${course.price}`}</span>
                </div>

                <button onClick={onEnroll} disabled={enrolling} className="btn-enroll">
                    {buttonLabel}
                </button>

                <ul className="mt-4 space-y-2 text-xs text-secondary/80">
                    {DUMMY_FEATURES.map((text) => (
                        <li key={text} className="flex items-center gap-2">
                            <CheckIcon className="w-3.5 h-3.5 text-primary" />
                            {text}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CourseEnrollCard;