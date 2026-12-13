import { useEffect, useState } from "react";

interface LoaderProps {
    label?: string;
}

// السيرفر المجاني بينام، فلو التحميل طوّل نوضّح للمستخدم إن ده طبيعي
const SLOW_AFTER_MS = 4000;

const Loader = ({ label = "Loading..." }: LoaderProps) => {
    const [slow, setSlow] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center py-20 text-center" role="status" aria-live="polite">
            <div className="size-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="mt-4 text-sm font-medium text-secondary/80">{label}</p>
            {slow && (
                <p className="mt-1.5 text-xs text-secondary/55 max-w-xs">
                    The server is waking up, this can take up to a minute the first time.
                </p>
            )}
        </div>
    );
};

export default Loader;