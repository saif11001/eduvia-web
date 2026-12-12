import { useEffect, useState, type FormEvent } from "react";
import { GraduationCapIcon, MailIcon, PresentationIcon, UserIcon } from "lucide-react";
import toast from "react-hot-toast";
import { getApiError } from "../../lib/api";
import { useAuthStore } from "../../stores/useAuthStore";
import type { SignupRole } from "../../types/user";
import { PasswordField, SubmitButton, TextField } from "./AuthFields";

export const RESEND_SECONDS = 60;

interface EmailProps {
    email: string;
    setEmail: (value: string) => void;
}

interface CodeSentProps {
    onCodeSent: (seconds: number) => void;
}

/* ---------------- Login ---------------- */

export const LoginForm = ({ email, setEmail, onCodeSent }: EmailProps & CodeSentProps) => {
    const login = useAuthStore((s) => s.login);
    const setModalMode = useAuthStore((s) => s.setModalMode);

    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            const result = await login(email.trim(), password);
            if (result === "unverified") {
                onCodeSent(RESEND_SECONDS);
                toast("Please verify your email. We sent you a new code.");
            } else {
                toast.success("Welcome back!");
            }
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
                id="auth-email"
                label="Email Address"
                icon={MailIcon}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
            />
            <PasswordField
                id="auth-password"
                value={password}
                onChange={setPassword}
                labelAside={
                    <button
                        type="button"
                        onClick={() => setModalMode("forgot")}
                        className="text-sm text-primary hover:underline cursor-pointer"
                    >
                        Forgot password?
                    </button>
                }
            />
            <SubmitButton loading={submitting}>Sign In</SubmitButton>
        </form>
    );
};

/* ---------------- Register ---------------- */

const roleClass = (active: boolean) =>
    `flex flex-col items-center gap-0.5 py-3 px-2 rounded-xl border cursor-pointer transition-colors ${active ? "border-primary bg-primary/5 text-primary" : "border-zinc-200 bg-zinc-50 text-secondary/80 hover:border-zinc-300"}`;

interface RegisterFormProps extends EmailProps, CodeSentProps {
    role: SignupRole;
    setRole: (role: SignupRole) => void;
}

export const RegisterForm = ({ email, setEmail, role, setRole, onCodeSent }: RegisterFormProps) => {
    const signup = useAuthStore((s) => s.signup);
    const setModalMode = useAuthStore((s) => s.setModalMode);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            const { emailSent } = await signup({
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email.trim(),
                password,
                role,
            });
            onCodeSent(emailSent ? RESEND_SECONDS : 0);
            if (emailSent) {
                toast.success("Account created. Check your email for the code.");
            } else {
                toast.error("Account created, but we couldn't send the code. Press resend.");
            }
        } catch (error) {
            const apiError = getApiError(error);
            if (apiError.status === 409) {
                setModalMode("login");
                toast.error("This email already has an account. Please sign in.");
            } else {
                toast.error(apiError.message);
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
                <TextField
                    id="auth-first"
                    label="First Name"
                    icon={UserIcon}
                    type="text"
                    required
                    maxLength={50}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Saif"
                />
                <TextField
                    id="auth-last"
                    label="Last Name"
                    type="text"
                    required
                    maxLength={50}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="El-Deen"
                />
            </div>

            <TextField
                id="auth-email"
                label="Email Address"
                icon={MailIcon}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
            />

            <PasswordField id="auth-password" value={password} onChange={setPassword} isNew />

            <div>
                <span className="block text-sm font-medium text-secondary mb-1.5">I want to join as:</span>
                <div className="grid grid-cols-2 gap-2.5">
                    <button type="button" onClick={() => setRole("STUDENT")} className={roleClass(role === "STUDENT")}>
                        <GraduationCapIcon className="size-5" />
                        <span className="text-sm font-semibold">Student</span>
                        <span className="text-xs text-secondary/55">Learn new skills</span>
                    </button>
                    <button type="button" onClick={() => setRole("INSTRUCTOR")} className={roleClass(role === "INSTRUCTOR")}>
                        <PresentationIcon className="size-5" />
                        <span className="text-sm font-semibold">Instructor</span>
                        <span className="text-xs text-secondary/55">Share your knowledge</span>
                    </button>
                </div>
            </div>

            <SubmitButton loading={submitting}>Create Account</SubmitButton>
        </form>
    );
};

/* ---------------- Verify ---------------- */

export const VerifyForm = ({ initialCooldown }: { initialCooldown: number }) => {
    const pendingEmail = useAuthStore((s) => s.pendingEmail);
    const verifyEmail = useAuthStore((s) => s.verifyEmail);
    const resendVerification = useAuthStore((s) => s.resendVerification);
    const setModalMode = useAuthStore((s) => s.setModalMode);

    const [code, setCode] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [cooldown, setCooldown] = useState(initialCooldown);

    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            await verifyEmail(pendingEmail, code);
            toast.success("Email verified. Welcome to Eduvia!");
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleResend = async () => {
        if (cooldown > 0 || submitting) return;
        try {
            await resendVerification(pendingEmail);
            setCooldown(RESEND_SECONDS);
            toast.success("A new code has been sent.");
        } catch (error) {
            toast.error(getApiError(error).message);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="auth-code" className="block text-sm font-medium text-secondary mb-1.5">
                        Verification Code
                    </label>
                    <input
                        id="auth-code"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        required
                        maxLength={6}
                        pattern="[0-9]{6}"
                        value={code}
                        onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                        placeholder="000000"
                        className="w-full px-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-2xl font-medium text-secondary text-center tracking-[0.5em] placeholder-zinc-300 focus:outline-hidden focus:border-primary focus:bg-white"
                    />
                </div>
                <SubmitButton loading={submitting}>Verify Email</SubmitButton>
            </form>

            <div className="mt-5 flex items-center justify-between text-sm">
                <button
                    type="button"
                    onClick={handleResend}
                    disabled={cooldown > 0}
                    className="text-primary hover:underline disabled:text-secondary/45 disabled:no-underline cursor-pointer disabled:cursor-default"
                >
                    {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
                </button>
                <button
                    type="button"
                    onClick={() => setModalMode("login")}
                    className="text-secondary/65 hover:text-secondary cursor-pointer"
                >
                    Back to sign in
                </button>
            </div>
        </div>
    );
};

/* ---------------- Forgot ---------------- */

export const ForgotForm = ({ email, setEmail }: EmailProps) => {
    const forgotPassword = useAuthStore((s) => s.forgotPassword);
    const setModalMode = useAuthStore((s) => s.setModalMode);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            await forgotPassword(email.trim());
            toast.success("If an account exists, a reset link has been sent.");
            setModalMode("login");
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <TextField
                    id="auth-email"
                    label="Email Address"
                    icon={MailIcon}
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                />
                <SubmitButton loading={submitting}>Send reset link</SubmitButton>
            </form>

            <button
                type="button"
                onClick={() => setModalMode("login")}
                className="mt-5 w-full text-center text-sm text-secondary/65 hover:text-secondary cursor-pointer"
            >
                Back to sign in
            </button>
        </div>
    );
};