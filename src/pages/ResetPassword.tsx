import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LockIcon } from "lucide-react";
import toast from "react-hot-toast";
import { getApiError } from "../lib/api";
import { useAuthStore } from "../stores/useAuthStore";

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const resetPassword = useAuthStore((s) => s.resetPassword);
    const openModal = useAuthStore((s) => s.openModal);

    const token = searchParams.get("token") ?? "";
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (password !== confirm) {
            toast.error("Passwords do not match");
            return;
        }

        setSubmitting(true);
        try {
            await resetPassword(token, password);
            toast.success("Password reset successfully. Please sign in.");
            navigate("/", { replace: true });
            openModal("login");
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
            <div className="w-full max-w-sm p-6 rounded-xl border border-zinc-200 bg-white">
                <h1 className="text-lg font-semibold mb-1">Reset your password</h1>

                {!token ? (
                    <div className="mt-3">
                        <p className="text-xs text-secondary/65 mb-4">This reset link is invalid or incomplete. Please request a new one.</p>
                        <Link to="/" onClick={() => openModal("forgot")} className="text-xs font-medium text-primary hover:underline">
                            Request a new link
                        </Link>
                    </div>
                ) : (
                    <>
                        <p className="text-xs text-secondary/65 mb-5">Choose a new password for your account.</p>
                        <form onSubmit={handleSubmit} className="space-y-3.5">
                            <div>
                                <label htmlFor="new-password" className="block text-xs font-medium mb-1">New Password</label>
                                <div className="relative">
                                    <LockIcon className="absolute left-3 top-2.5 size-4 text-secondary/45" />
                                    <input id="new-password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" className="input-icon" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="confirm-password" className="block text-xs font-medium mb-1">Confirm Password</label>
                                <div className="relative">
                                    <LockIcon className="absolute left-3 top-2.5 size-4 text-secondary/45" />
                                    <input id="confirm-password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat the password" className="input-icon" />
                                </div>
                            </div>
                            <button type="submit" disabled={submitting} className="btn-primary">
                                {submitting ? "Please wait..." : "Reset Password"}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ResetPassword;