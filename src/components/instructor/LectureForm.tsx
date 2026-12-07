import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { getApiError } from "../../lib/api";
import type { InstructorLecture } from "../../types/course";

export interface LectureValues {
    title: string;
    videoUrl: string;
    duration: string;
    freePreview: boolean;
}

interface LectureFormProps {
    initial?: InstructorLecture;
    onSubmit: (values: LectureValues) => Promise<void>;
    onCancel: () => void;
}

const LectureForm = ({ initial, onSubmit, onCancel }: LectureFormProps) => {
    const [values, setValues] = useState<LectureValues>({
        title: initial?.title ?? "",
        videoUrl: initial?.videoUrl ?? "",
        duration: initial?.duration ?? "",
        freePreview: initial?.freePreview ?? false,
    });
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await onSubmit(values);
        } catch (error) {
            toast.error(getApiError(error).message);
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-3 rounded-lg border border-indigo-100 bg-indigo-50/40 space-y-2.5">
            <input required maxLength={150} value={values.title} onChange={(e) => setValues({ ...values, title: e.target.value })} placeholder="Lecture title" className="field-input-sm" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input required value={values.videoUrl} onChange={(e) => setValues({ ...values, videoUrl: e.target.value })} placeholder="YouTube link or .mp4 link" className="field-input-sm sm:col-span-2" />
                <input value={values.duration} onChange={(e) => setValues({ ...values, duration: e.target.value })} placeholder="Duration (10:30)" className="field-input-sm" />
            </div>

            <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-secondary/80 cursor-pointer">
                    <input type="checkbox" checked={values.freePreview} onChange={(e) => setValues({ ...values, freePreview: e.target.checked })} />
                    Free preview
                </label>

                <div className="flex items-center gap-2">
                    <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
                    <button type="submit" disabled={saving} className="btn-save">
                        {saving ? "Saving..." : initial ? "Save" : "Add lecture"}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default LectureForm;