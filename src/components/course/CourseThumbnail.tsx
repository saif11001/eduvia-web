import { useState } from "react";
import { BookOpenIcon } from "lucide-react";

const GRADIENTS = [
    "from-indigo-500 to-violet-500",
    "from-sky-500 to-cyan-500",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
    "from-rose-500 to-pink-500",
    "from-fuchsia-500 to-purple-500",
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
            <BookOpenIcon className="size-8" />
        </div>
    );
};

export default CourseThumbnail;