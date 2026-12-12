import { useEffect, useRef } from "react";
import { XIcon } from "lucide-react";
import VideoPlayer from "../VideoPlayer";
import type { PreviewVideo } from "../../types/course";

interface CoursePreviewModalProps {
    previewVideo: PreviewVideo | null;
    onClose: () => void;
}

const CoursePreviewModal = ({ previewVideo, onClose }: CoursePreviewModalProps) => {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!previewVideo) return;

        const prev = document.activeElement as HTMLElement | null;
        closeRef.current?.focus();

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);

        return () => {
            document.removeEventListener("keydown", onKey);
            prev?.focus();
        };
    }, [previewVideo, onClose]);

    if (!previewVideo) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-dark/60" role="presentation">
            <div role="dialog" aria-modal="true" aria-labelledby="preview-title" className="relative w-full max-w-3xl rounded-xl bg-white overflow-hidden border border-zinc-200">
                <div className="flex items-center justify-between p-3.5 border-b border-zinc-100 bg-[#f8fafc]">
                    <span id="preview-title" className="text-xs font-semibold text-secondary">
                        {previewVideo.title}
                    </span>
                    <button ref={closeRef} type="button" onClick={onClose} aria-label="Close preview" className="btn-icon-subtle">
                        <XIcon className="size-4" />
                    </button>
                </div>

                <div className="aspect-video bg-black">
                    <VideoPlayer url={previewVideo.url} title={previewVideo.title} autoPlay />
                </div>
            </div>
        </div>
    );
};

export default CoursePreviewModal;