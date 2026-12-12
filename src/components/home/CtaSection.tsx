import { Link } from "react-router-dom";
import { BarChart3Icon } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";

const CtaSection = () => {
    const user = useAuthStore((s) => s.user);
    const openModal = useAuthStore((s) => s.openModal);

    return (
        <div className="w-full bg-slate-50 py-20 px-4 flex items-center justify-center">
            <div className="w-full max-w-275 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center text-center py-12 px-6 bg-linear-to-br from-primary-dark to-primary">
                <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/30 mb-5 bg-white/10">
                    <BarChart3Icon className="size-3.5 text-accent" />
                    <span className="text-white text-xs">Experience the future</span>
                </div>
                <h2 className="text-[42px] font-medium leading-tight text-white mb-2">Ready to start learning?</h2>
                <p className="text-sm md:text-base text-white/75 mb-6 mx-auto max-w-xl">
                    Pick any course from our curriculum and begin watching immediately. All lessons are free with no subscriptions required.
                </p>
                <div className="flex items-center gap-3.5">
                    {!user && (
                        <button
                            onClick={() => openModal("login")}
                            className="px-6 py-2.5 rounded-full bg-accent hover:bg-accent-dark text-primary-dark text-sm font-semibold transition-colors cursor-pointer"
                        >
                            Sign In
                        </button>
                    )}
                    <Link
                        to="/courses"
                        className="px-6 py-2.5 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
                    >
                        Explore Courses
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CtaSection;