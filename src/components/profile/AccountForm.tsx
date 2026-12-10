import { useState, type ChangeEvent, type FormEvent } from "react";
import toast from "react-hot-toast";
import { UploadIcon } from "lucide-react";
import { api, getApiError } from "../../lib/api";
import { fileToAvatarDataUrl } from "../../lib/image";
import { useAuthStore } from "../../stores/useAuthStore";
import type { User } from "../../types/user";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const AccountForm = ({ user }: { user: User }) => {
    const setUser = useAuthStore((s) => s.setUser);
    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [newAvatar, setNewAvatar] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    const shownAvatar = newAvatar ?? user.avatar;
    const changed = firstName.trim() !== user.firstName || lastName.trim() !== user.lastName || newAvatar !== null;

    const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;

        if (!ALLOWED_TYPES.includes(file.type)) {
            toast.error("Please choose a JPG, PNG or WEBP image");
            return;
        }
        if (file.size > MAX_FILE_SIZE) {
            toast.error("Image is too large (max 10MB)");
            return;
        }

        try {
            setNewAvatar(await fileToAvatarDataUrl(file));
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not read this image");
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const { data } = await api.patch<{ user: User }>("/profile", {
                firstName,
                lastName,
                ...(newAvatar && { avatar: newAvatar }),
            });
            setUser(data.user);
            setNewAvatar(null);
            toast.success("Profile updated");
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-4">
                <div className="size-20 rounded-full overflow-hidden bg-indigo-50 border border-indigo-200 text-primary flex items-center justify-center text-2xl font-semibold shrink-0">
                    {shownAvatar ? (
                        <img src={shownAvatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                        user.firstName.charAt(0).toUpperCase() || "U"
                    )}
                </div>
                <div>
                    <label htmlFor="avatar-input" className="btn-upload">
                        <UploadIcon className="size-3.5" />
                        Change photo
                    </label>
                    <input id="avatar-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} className="hidden" />
                    <p className="text-[11px] text-secondary/45 mt-1.5">JPG, PNG or WEBP</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="firstName" className="block text-xs font-medium mb-1.5">First name</label>
                    <input id="firstName" required maxLength={50} value={firstName} onChange={(e) => setFirstName(e.target.value)} className="field-input" />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-xs font-medium mb-1.5">Last name</label>
                    <input id="lastName" required maxLength={50} value={lastName} onChange={(e) => setLastName(e.target.value)} className="field-input" />
                </div>
            </div>

            <div>
                <label htmlFor="email" className="block text-xs font-medium mb-1.5">Email</label>
                <input id="email" value={user.email} disabled className="field-input opacity-60" />
            </div>

            <div className="flex justify-end">
                <button type="submit" disabled={saving || !changed} className="btn-save">
                    {saving ? "Saving..." : "Save changes"}
                </button>
            </div>
        </form>
    );
};

export default AccountForm;