import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { api, getApiError } from "../../lib/api";
import type { InstructorProfile } from "../../types/user";

interface FormState {
    headline: string;
    about: string;
    expertise: string;
    website: string;
    linkedin: string;
    twitter: string;
    youtube: string;
}

const EMPTY: FormState = { headline: "", about: "", expertise: "", website: "", linkedin: "", twitter: "", youtube: "" };

const toForm = (profile: InstructorProfile): FormState => ({
    headline: profile.headline ?? "",
    about: profile.about ?? "",
    expertise: profile.expertise ?? "",
    website: profile.website ?? "",
    linkedin: profile.linkedin ?? "",
    twitter: profile.twitter ?? "",
    youtube: profile.youtube ?? "",
});

const LINKS: { key: "website" | "linkedin" | "twitter" | "youtube"; label: string; placeholder: string }[] = [
    { key: "website", label: "Website", placeholder: "https://yoursite.com" },
    { key: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/..." },
    { key: "twitter", label: "Twitter / X", placeholder: "https://x.com/..." },
    { key: "youtube", label: "YouTube", placeholder: "https://youtube.com/@..." },
];

const InstructorProfileForm = () => {
    const [form, setForm] = useState<FormState>(EMPTY);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get<{ profile: InstructorProfile }>("/instructor/profile")
            .then(({ data }) => setForm(toForm(data.profile)))
            .catch((error) => {
                // 404 معناها لسه مفيش بروفايل، والحفظ هيعمله
                const apiError = getApiError(error);
                if (apiError.status !== 404) toast.error(apiError.message);
            })
            .finally(() => setLoading(false));
    }, []);

    const update = (key: keyof FormState) => (value: string) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const { data } = await api.patch<{ profile: InstructorProfile }>("/instructor/profile", form);
            setForm(toForm(data.profile));
            toast.success("Instructor profile updated");
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="h-48 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200" />;
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="headline" className="block text-xs font-medium mb-1.5">Headline</label>
                <input id="headline" maxLength={100} value={form.headline} onChange={(e) => update("headline")(e.target.value)} placeholder="e.g. Senior Frontend Developer" className="field-input" />
            </div>

            <div>
                <label htmlFor="about" className="block text-xs font-medium mb-1.5">About</label>
                <textarea id="about" rows={4} maxLength={2000} value={form.about} onChange={(e) => update("about")(e.target.value)} placeholder="Tell students about yourself" className="field-textarea" />
            </div>

            <div>
                <label htmlFor="expertise" className="block text-xs font-medium mb-1.5">Expertise</label>
                <input id="expertise" maxLength={200} value={form.expertise} onChange={(e) => update("expertise")(e.target.value)} placeholder="e.g. React, TypeScript, Node.js" className="field-input" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LINKS.map(({ key, label, placeholder }) => (
                    <div key={key}>
                        <label htmlFor={key} className="block text-xs font-medium mb-1.5">{label}</label>
                        <input id={key} type="url" value={form[key]} onChange={(e) => update(key)(e.target.value)} placeholder={placeholder} className="field-input" />
                    </div>
                ))}
            </div>

            <div className="flex justify-end">
                <button type="submit" disabled={saving} className="btn-save">
                    {saving ? "Saving..." : "Save profile"}
                </button>
            </div>
        </form>
    );
};

export default InstructorProfileForm;