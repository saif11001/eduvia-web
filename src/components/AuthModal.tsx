import { XIcon } from "lucide-react"
import React, { useState } from "react"

const AuthModal = () => {
    const [user, setUser] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"student" | "instructor">("student");
    const [authModalMode, setAuthModalMode] = useState<"login" | "register">("login");
    const [isAuthModalOpen, setAuthModalOpen] = useState(true);

    if (!isAuthModalOpen) return null;

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();


    }

    return (
        <div className="modal-backdrop">
            <div className="modal-card">
                <img src="/logo.svg" alt="Logo" className="h-8 w-full mb-10 mt-6 " />
                <button onClick={() => setAuthModalOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-md">
                    <XIcon className="size-4" />
                </button>

                {/* Taps */}
                <div className="grid grid-cols-2 gap-1 p-1 mb-5">
                    <button onClick={() => setAuthModalMode("login")} type="button" className={`py-1.5 text-xs font-medium rounded-md transition ${authModalMode === "login" ? "bg-white border border-zinc-200" : "text-secondary/65 hover:text-secondary"}`}>
                        Sign In
                    </button>
                    <button onClick={() => setAuthModalMode("register")} type="button" className={`py-1.5 text-xs font-medium rounded-md transition ${authModalMode === "register" ? "bg-white border border-zinc-200" : "text-secondary/65 hover:text-secondary"}`}>
                        Create Account
                    </button>
                </div>

            </div>

        </div>
    )
}

export default AuthModal
