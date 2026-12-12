import { useState } from "react";
import { BookOpenIcon } from "lucide-react";

const GRADIENTS = [
    "from-blue-900 to-blue-700",
    "from-slate-800 to-slate-600",
    "from-indigo-950 to-blue-800",
    "from-sky-900 to-blue-700",
    "from-blue-950 to-slate-700",
    "from-cyan-900 to-blue-800",
];

// نفس التصنيف دايماً ياخد نفس اللون
const gradientFor = (text: string) => {
    let hash = 0;
    for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 1000;
    return GRADIENTS[hash % GRADIENTS.length];
};

interface CourseThumbnailProps {
    src: string | null;
    title: string;
    category: string;
    className?: string;
}

const CourseThumbnail = ({ src, title, category, className = "" }: CourseThumbnailProps) => {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    if (src && src !== failedSrc) {
        return (
            <img
                src={src}
                alt={title}
                onError={() => setFailedSrc(src)}
                className={`w-full h-full object-cover ${className}`}
            />
        );
    }

    return (
        <div
            role="img"
            aria-label={title}
            className={`w-full h-full flex items-center justify-center text-white bg-linear-to-br ${gradientFor(category)} ${className}`}
        >
            <BookOpenIcon className="size-8 text-accent" />
        </div>
    );
};

export default CourseThumbnail;