import { useState, type ChangeEvent, type FormEvent } from "react";
import toast from "react-hot-toast";
import { api, getApiError } from "../../lib/api";
import { LEVELS, type InstructorCourse } from "../../types/course";

interface CourseDetailsFormProps {
    course: InstructorCourse | null;
    categories: string[];
    onSaved: (course: InstructorCourse) => void;
}

const CourseDetailsForm = ({ course, categories, onSaved }: CourseDetailsFormProps) => {
    const [form, setForm] = useState({
        title: course?.title ?? "",
        description: course?.description ?? "",
        category: course?.category ?? categories[0] ?? "",
        level: course?.level ?? "Beginner",
        price: String(course?.price ?? 0),
        thumbnail: course?.thumbnail ?? "",
    });
    const [saving, setSaving] = useState(false);

    const update =
        (key: keyof typeof form) =>
            (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
                setForm((prev) => ({ ...prev, [key]: e.target.value }));

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = {
                title: form.title,
                description: form.description,
                category: form.category,
                level: form.level,
                price: Number(form.price) || 0,
                thumbnail: form.thumbnail,
            };
            const { data } = course
                ? await api.patch<{ course: InstructorCourse }>(`/instructor/courses/${course.id}`, payload)
                : await api.post<{ course: InstructorCourse }>("/instructor/courses", payload);

            toast.success(course ? "Course updated" : "Course created");
            onSaved(data.course);
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="title" className="block text-xs font-medium mb-1.5">Title</label>
                <input id="title" required maxLength={150} value={form.title} onChange={update("title")} placeholder="e.g. React for Beginners" className="field-input" />
            </div>

            <div>
                <label htmlFor="description" className="block text-xs font-medium mb-1.5">Description</label>
                <textarea id="description" required rows={4} maxLength={5000} value={form.description} onChange={update("description")} placeholder="What will students learn?" className="field-textarea" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                    <label htmlFor="category" className="block text-xs font-medium mb-1.5">Category</label>
                    <select id="category" required value={form.category} onChange={update("category")} className="field-select">
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="level" className="block text-xs font-medium mb-1.5">Level</label>
                    <select id="level" value={form.level} onChange={update("level")} className="field-select">
                        {LEVELS.map((level) => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="price" className="block text-xs font-medium mb-1.5">Price (USD)</label>
                    <input id="price" type="number" min={0} max={10000} step="0.01" value={form.price} onChange={update("price")} className="field-input" />
                    <p className="text-[11px] text-secondary/45 mt-1">0 means free</p>
                </div>
            </div>

            <div>
                <label htmlFor="thumbnail" className="block text-xs font-medium mb-1.5">Thumbnail URL (optional)</label>
                <input id="thumbnail" type="url" value={form.thumbnail} onChange={update("thumbnail")} placeholder="https://images.unsplash.com/..." className="field-input" />
            </div>

            <div className="flex justify-end">
                <button type="submit" disabled={saving} className="btn-save">
                    {saving ? "Saving..." : course ? "Save changes" : "Create course"}
                </button>
            </div>
        </form>
    );
};

export default CourseDetailsForm;