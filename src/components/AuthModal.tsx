import { useEffect, useState } from "react";
import { XIcon } from "lucide-react";
import { API_URL } from "../lib/api";
import { useAuthStore } from "../stores/useAuthStore";
import type { SignupRole } from "../types/user";
import { ForgotForm, LoginForm, RESEND_SECONDS, RegisterForm, VerifyForm } from "./auth/AuthForms";
import GoogleButton from "./auth/GoogleButton";

const HEADINGS = {
    login: { title: "Welcome back", subtitle: "Sign in to continue your learning journey" },
    register: { title: "Create your account", subtitle: "Join Eduvia and start learning today" },
    verify: { title: "Check your email", subtitle: "" },
    forgot: { title: "Reset your password", subtitle: "Enter your email and we'll send you a reset link" },
} as const;

const tabClass = (active: boolean) =>
    `relative z-10 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${active ? "text-secondary" : "text-secondary/55 hover:text-secondary"}`;

const AuthModalContent = () => {
    const mode = useAuthStore((s) => s.modalMode);
    const pendingEmail = useAuthStore((s) => s.pendingEmail);
    const closeModal = useAuthStore((s) => s.closeModal);
    const setModalMode = useAuthStore((s) => s.setModalMode);

    const [email, setEmail] = useState("");
    const [role, setRole] = useState<SignupRole>("STUDENT");

    // كل مرة الكود يتبعت الـ id بيتغير فـ VerifyForm بيبدأ بعدّاد جديد
    const [codeSeed, setCodeSeed] = useState({ id: 0, seconds: RESEND_SECONDS });
    const handleCodeSent = (seconds: number) => setCodeSeed((s) => ({ id: s.id + 1, seconds }));

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeModal();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [closeModal]);

    const showTabs = mode === "login" || mode === "register";
    const heading = HEADINGS[mode];
    const googleHref = `${API_URL}/auth/google?role=${mode === "register" ? role : "STUDENT"}`;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/40"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) closeModal();
            }}
        >
            <div
                className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-linear-to-br from-white via-white to-indigo-50"
                role="dialog"
                aria-modal="true"
                aria-labelledby="auth-title"
            >
                {/* شريط متدرج فوق */}
                <div className="h-1 w-full bg-linear-to-r from-primary via-violet-500 to-pink-400" />

                <div className="p-7 sm:p-8">
                    <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Close"
                        className="absolute top-5 right-4 p-2 rounded-lg text-secondary/50 hover:text-secondary hover:bg-zinc-100 cursor-pointer"
                    >
                        <XIcon className="size-5" />
                    </button>

                    <div className="mx-auto mb-4 size-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                        <img src="/logo.svg" alt="Eduvia" className="size-6" />
                    </div>

                    <div className="text-center mb-6">
                        <h2 id="auth-title" className="text-2xl font-semibold text-secondary">
                            {heading.title}
                        </h2>
                        {mode === "verify" ? (
                            <p className="mt-1.5 text-sm text-secondary/65">
                                We sent a 6-digit code to{" "}
                                <span className="font-medium text-secondary">{pendingEmail}</span>
                            </p>
                        ) : (
                            <p className="mt-1.5 text-sm text-secondary/65">{heading.subtitle}</p>
                        )}
                    </div>

                    {showTabs && (
                        <div className="relative grid grid-cols-2 p-1 mb-6 rounded-xl bg-zinc-100">
                            <span
                                aria-hidden="true"
                                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white border border-zinc-200 transition-transform duration-200 ${mode === "register" ? "translate-x-full" : ""}`}
                            />
                            <button type="button" onClick={() => setModalMode("login")} className={tabClass(mode === "login")}>
                                Sign In
                            </button>
                            <button type="button" onClick={() => setModalMode("register")} className={tabClass(mode === "register")}>
                                Create Account
                            </button>
                        </div>
                    )}

                    {mode === "login" && <LoginForm email={email} setEmail={setEmail} onCodeSent={handleCodeSent} />}
                    {mode === "register" && (
                        <RegisterForm
                            email={email}
                            setEmail={setEmail}
                            role={role}
                            setRole={setRole}
                            onCodeSent={handleCodeSent}
                        />
                    )}
                    {mode === "verify" && <VerifyForm key={codeSeed.id} initialCooldown={codeSeed.seconds} />}
                    {mode === "forgot" && <ForgotForm email={email} setEmail={setEmail} />}

                    {showTabs && (
                        <>
                            <div className="flex items-center gap-3 my-5">
                                <div className="h-px flex-1 bg-zinc-200" />
                                <span className="text-xs uppercase tracking-wider text-secondary/45">or</span>
                                <div className="h-px flex-1 bg-zinc-200" />
                            </div>
                            <GoogleButton href={googleHref} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const AuthModal = () => {
    const modalOpen = useAuthStore((s) => s.modalOpen);
    if (!modalOpen) return null;
    return <AuthModalContent />;
};

export default AuthModal;