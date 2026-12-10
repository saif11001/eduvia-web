import { StarIcon } from "lucide-react";

interface StarsProps {
    value: number;
    className?: string;
}

const Stars = ({ value, className = "size-3.5" }: StarsProps) => (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => (
            <StarIcon
                key={n}
                className={`${className} ${n <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-zinc-300"}`}
            />
        ))}
    </div>
);

export default Stars;