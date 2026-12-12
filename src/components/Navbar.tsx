import { BookOpenIcon, ChevronDownIcon, CompassIcon, LayoutDashboardIcon, LogOutIcon, UserIcon, type LucideIcon } from "lucide-react";
import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../stores/useAuthStore";
import type { Role } from "../types/user";
import { homeFor } from "../lib/roleHome";

interface NavItem {
    to: string;
    label: string;
    mobileLabel?: string;
    icon: LucideIcon;
}

const ROLE_LABEL: Record<Role, string> = {
    STUDENT: "Student",
    INSTRUCTOR: "Instructor",
    ADMIN: "Admin",
};

const Navbar = () => {
    const user = useAuthStore((s) => s.user);
    const isLoading = useAuthStore((s) => s.isLoading);
    const openModal = useAuthStore((s) => s.openModal);
    const logout = useAuthStore((s) => s.logout);
    const navigate = useNavigate();
    const [open, setOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);
    const menuRef = React.useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const close = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };

        if (open) document.addEventListener("mousedown", close);

        return () => {
            document.removeEventListener("mousedown", close);
        };
    }, [open]);

    // ظل وحدود أوضح للهيدر لما المستخدم ينزل بالصفحة
    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const fullName = user ? `${user.firstName} ${user.lastName}`.trim() : "";

    // الزائر: مفيش روابط. المدرس: Instructor بس. الطالب: Courses و My Learning. الأدمن: Courses.
    const navItems: NavItem[] = !user
        ? []
        : user.role === "INSTRUCTOR"
            ? [{ to: "/instructor", label: "Instructor", mobileLabel: "Instructor Panel", icon: LayoutDashboardIcon }]
            : [
                { to: "/courses", label: "Courses", icon: CompassIcon },
                ...(user.role === "STUDENT" ? [{ to: "/my-learning", label: "My Learning", icon: BookOpenIcon }] : []),
            ];

    const handleLogout = async () => {
        setOpen(false);
        // logout بيرفع علامة loggingOut فورًا، فنروح للرئيسية بعدها من غير ما الحماية تعترض
        const done = logout();
        navigate("/");
        await done;
        toast.success("Signed out");
    };

    return (
        <header
            className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-all duration-200 ${scrolled
                ? "bg-white/85 border-zinc-200 shadow-sm shadow-primary-dark/5"
                : "bg-white/70 border-zinc-200/60"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to={user ? homeFor(user.role) : "/"} className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-primary-dark font-heading">
                    <img className="h-7" src="/logo.svg" alt="" />
                    <p>
                        Eduvia<span className="text-accent">.</span>
                    </p>
                </Link>

                {/* Navigation */}
                {navItems.length > 0 && (
                    <nav className="hidden sm:flex items-center gap-1 h-full">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `relative flex h-full items-center px-3.5 text-sm font-medium transition-colors ${isActive ? "text-primary" : "text-secondary/70 hover:text-primary"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {item.label}
                                        {/* خط ذهبي تحت الرابط النشط */}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-accent transition-transform duration-200 ${isActive ? "scale-x-100" : "scale-x-0"
                                                }`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>
                )}

                {/* Right Side */}
                <div className="flex items-center gap-2">
                    {isLoading ? (
                        <div className="w-9 h-9 rounded-full bg-zinc-100 animate-pulse" aria-hidden="true" />
                    ) : user ? (
                        <div ref={menuRef} className="relative">
                            {/* Avatar */}
                            <button
                                type="button"
                                onClick={() => setOpen(!open)}
                                className={`flex items-center gap-1.5 rounded-full p-1 pr-2 transition-colors cursor-pointer hover:bg-zinc-100 ${open ? "bg-zinc-100" : ""}`}
                                aria-label="User menu"
                                aria-expanded={open}
                            >
                                <span className="size-8 rounded-full overflow-hidden bg-primary text-white flex items-center justify-center text-sm font-medium ring-2 ring-accent/70 ring-offset-2 ring-offset-white">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        user.firstName?.charAt(0).toUpperCase() || "U"
                                    )}
                                </span>
                                <ChevronDownIcon className={`size-4 text-secondary/50 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                            </button>

                            {/* Dropdown */}
                            {open && (
                                <div className="dropdown-menu shadow-xl shadow-primary-dark/10 [animation:fadeIn_0.15s_ease-out]">
                                    {/* User Information */}
                                    <div className="rounded-lg bg-primary/5 px-3 py-2.5 mb-1">
                                        <p className="text-sm font-semibold text-zinc-900 truncate">{fullName}</p>
                                        <p className="text-xs text-zinc-500 truncate mt-0.5">{user.email}</p>
                                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-white border border-primary/15 text-primary text-[10px] font-medium">
                                            {ROLE_LABEL[user.role]}
                                        </span>
                                    </div>

                                    {/* Menu Items */}
                                    <div>
                                        <Link to="/profile" onClick={() => setOpen(false)} className="dropdown-item">
                                            <UserIcon className="w-3.5 h-3.5 text-secondary/45" />
                                            Profile
                                        </Link>

                                        {/* روابط التنقل بتظهر هنا على الموبايل بس */}
                                        <div className="sm:hidden">
                                            {navItems.map((item) => (
                                                <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="dropdown-item">
                                                    <item.icon className="w-3.5 h-3.5 text-secondary/45" />
                                                    {item.mobileLabel ?? item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Sign Out */}
                                    <div className="mt-1 pt-1 border-t border-zinc-100">
                                        <button type="button" onClick={handleLogout} className="dropdown-item-danger">
                                            <LogOutIcon className="w-3.5 h-3.5 text-rose-500" />
                                            <span>Sign Out</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <button
                                type="button"
                                onClick={() => openModal("login")}
                                className="px-3 py-2 text-sm font-medium text-secondary/70 hover:text-primary transition-colors cursor-pointer"
                            >
                                Sign In
                            </button>

                            <button
                                type="button"
                                onClick={() => openModal("register")}
                                className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-white shadow-sm shadow-primary/25 hover:bg-primary-dark transition-colors cursor-pointer"
                            >
                                Get Started
                            </button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;