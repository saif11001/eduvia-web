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
            <div className="relative size-20">
                {/* الدايرة الكحلي الخارجية */}
                <div className="absolute inset-0 rounded-full border-4 border-primary/15 border-t-primary animate-spin" />
                {/* الدايرة الذهبية الداخلية بتلف عكسها */}
                <div className="absolute inset-3 rounded-full border-4 border-accent/20 border-b-accent animate-spin-reverse" />
                {/* لوجو الموقع في النص */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <img src="/logo.svg" alt="" className="size-6 animate-pulse" />
                </div>
            </div>

            <p className="mt-6 text-sm font-semibold text-primary-dark">{label}</p>

            <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                {[0, 150, 300].map((delay) => (
                    <span
                        key={delay}
                        className="size-2 rounded-full bg-accent animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                    />
                ))}
            </div>

            {slow && (
                <p className="mt-4 text-xs text-secondary/60 max-w-xs">
                    The server is waking up, this can take up to a minute the first time.
                </p>
            )}
        </div>
    );
};

export default Loader;