import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { ChevronDownIcon, ChevronUpIcon, ClockIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { api, getApiError } from "../../lib/api";
import type { InstructorCourse, InstructorLecture, InstructorSection } from "../../types/course";
import LectureForm, { type LectureValues } from "./LectureForm";

interface CurriculumEditorProps {
    courseId: string;
    sections: InstructorSection[];
    onChange: (sections: InstructorSection[]) => void;
}

// lectureId = null يعني إضافة محاضرة جديدة في القسم ده
interface EditingState {
    sectionId: string;
    lectureId: string | null;
}

const swap = <T,>(items: T[], from: number, to: number) => {
    const copy = [...items];
    [copy[from], copy[to]] = [copy[to], copy[from]];
    return copy;
};

const CurriculumEditor = ({ courseId, sections, onChange }: CurriculumEditorProps) => {
    const base = `/instructor/courses/${courseId}`;
    const [newTitle, setNewTitle] = useState("");
    const [busy, setBusy] = useState(false);
    const [editing, setEditing] = useState<EditingState | null>(null);

    const run = async (action: () => Promise<void>) => {
        setBusy(true);
        try {
            await action();
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setBusy(false);
        }
    };

    /* ---------- sections ---------- */

    const addSection = (e: FormEvent) => {
        e.preventDefault();
        if (!newTitle.trim()) return;
        run(async () => {
            const { data } = await api.post<{ section: InstructorSection }>(`${base}/sections`, { title: newTitle });
            onChange([...sections, data.section]);
            setNewTitle("");
        });
    };

    const renameSection = (section: InstructorSection, input: HTMLInputElement) => {
        const title = input.value.trim();
        if (!title) {
            input.value = section.title;
            return;
        }
        if (title === section.title) return;
        run(async () => {
            const { data } = await api.patch<{ section: InstructorSection }>(`${base}/sections/${section.id}`, { title });
            onChange(sections.map((s) => (s.id === section.id ? data.section : s)));
        });
    };

    const deleteSection = (section: InstructorSection) => {
        if (!window.confirm(`Delete "${section.title}" and all its lectures?`)) return;
        run(async () => {
            await api.delete(`${base}/sections/${section.id}`);
            onChange(sections.filter((s) => s.id !== section.id));
        });
    };

    const moveSection = (index: number, direction: -1 | 1) => {
        const ids = swap(sections, index, index + direction).map((s) => s.id);
        run(async () => {
            const { data } = await api.patch<{ course: InstructorCourse }>(`${base}/sections/reorder`, { ids });
            onChange(data.course.sections);
        });
    };

    /* ---------- lectures ---------- */

    const saveLecture = async (section: InstructorSection, lectureId: string | null, values: LectureValues) => {
        const url = `${base}/sections/${section.id}/lectures`;
        const { data } = lectureId
            ? await api.patch<{ lecture: InstructorLecture }>(`${url}/${lectureId}`, values)
            : await api.post<{ lecture: InstructorLecture }>(url, values);

        onChange(
            sections.map((s) => {
                if (s.id !== section.id) return s;
                return {
                    ...s,
                    lectures: lectureId
                        ? s.lectures.map((l) => (l.id === lectureId ? data.lecture : l))
                        : [...s.lectures, data.lecture],
                };
            }),
        );
        setEditing(null);
    };

    const deleteLecture = (section: InstructorSection, lecture: InstructorLecture) => {
        if (!window.confirm(`Delete "${lecture.title}"?`)) return;
        run(async () => {
            await api.delete(`${base}/sections/${section.id}/lectures/${lecture.id}`);
            onChange(
                sections.map((s) =>
                    s.id === section.id ? { ...s, lectures: s.lectures.filter((l) => l.id !== lecture.id) } : s,
                ),
            );
        });
    };

    const moveLecture = (section: InstructorSection, index: number, direction: -1 | 1) => {
        const ids = swap(section.lectures, index, index + direction).map((l) => l.id);
        run(async () => {
            const { data } = await api.patch<{ course: InstructorCourse }>(
                `${base}/sections/${section.id}/lectures/reorder`,
                { ids },
            );
            onChange(data.course.sections);
        });
    };

    return (
        <div className="space-y-4">
            {sections.length === 0 && (
                <p className="text-xs text-secondary/45">No sections yet. Add your first section below.</p>
            )}

            {sections.map((section, sectionIndex) => (
                <div key={section.id} className="rounded-xl border border-zinc-200 p-4 space-y-3">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-secondary/45 shrink-0">Section {sectionIndex + 1}</span>
                        <input
                            key={`${section.id}-${section.title}`}
                            defaultValue={section.title}
                            maxLength={150}
                            disabled={busy}
                            onBlur={(e) => renameSection(section, e.target)}
                            className="lesson-title-input"
                        />
                        <button type="button" className="icon-btn" disabled={busy || sectionIndex === 0} onClick={() => moveSection(sectionIndex, -1)} aria-label="Move section up">
                            <ChevronUpIcon className="size-4" />
                        </button>
                        <button type="button" className="icon-btn" disabled={busy || sectionIndex === sections.length - 1} onClick={() => moveSection(sectionIndex, 1)} aria-label="Move section down">
                            <ChevronDownIcon className="size-4" />
                        </button>
                        <button type="button" className="btn-delete" disabled={busy} onClick={() => deleteSection(section)} aria-label="Delete section">
                            <Trash2Icon className="size-4" />
                        </button>
                    </div>

                    <div className="space-y-2">
                        {section.lectures.map((lecture, lectureIndex) =>
                            editing?.sectionId === section.id && editing.lectureId === lecture.id ? (
                                <LectureForm
                                    key={lecture.id}
                                    initial={lecture}
                                    onSubmit={(values) => saveLecture(section, lecture.id, values)}
                                    onCancel={() => setEditing(null)}
                                />
                            ) : (
                                <div key={lecture.id} className="lesson-row">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="size-6 shrink-0 rounded-full bg-secondary/5 flex items-center justify-center text-xs font-medium">
                                            {lectureIndex + 1}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-medium truncate">{lecture.title}</p>
                                            <div className="flex items-center gap-3 text-secondary/45 mt-0.5">
                                                <span className="flex items-center gap-1">
                                                    <ClockIcon className="size-3" />
                                                    {lecture.duration ?? "--:--"}
                                                </span>
                                                {lecture.freePreview && <span className="text-primary font-medium">Free preview</span>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                        <button type="button" className="icon-btn" disabled={busy || lectureIndex === 0} onClick={() => moveLecture(section, lectureIndex, -1)} aria-label="Move lecture up">
                                            <ChevronUpIcon className="size-4" />
                                        </button>
                                        <button type="button" className="icon-btn" disabled={busy || lectureIndex === section.lectures.length - 1} onClick={() => moveLecture(section, lectureIndex, 1)} aria-label="Move lecture down">
                                            <ChevronDownIcon className="size-4" />
                                        </button>
                                        <button type="button" className="btn-icon-subtle" disabled={busy} onClick={() => setEditing({ sectionId: section.id, lectureId: lecture.id })} aria-label="Edit lecture">
                                            <PencilIcon className="size-4" />
                                        </button>
                                        <button type="button" className="btn-delete" disabled={busy} onClick={() => deleteLecture(section, lecture)} aria-label="Delete lecture">
                                            <Trash2Icon className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            ),
                        )}

                        {editing?.sectionId === section.id && editing.lectureId === null ? (
                            <LectureForm onSubmit={(values) => saveLecture(section, null, values)} onCancel={() => setEditing(null)} />
                        ) : (
                            <button type="button" disabled={busy} onClick={() => setEditing({ sectionId: section.id, lectureId: null })} className="btn-preview">
                                <PlusIcon className="size-3" />
                                Add lecture
                            </button>
                        )}
                    </div>
                </div>
            ))}

            <form onSubmit={addSection} className="flex items-center gap-2">
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} maxLength={150} placeholder="New section title (e.g. Introduction)" className="composer-input flex-1" />
                <button type="submit" disabled={busy || !newTitle.trim()} className="btn-primary-sm disabled:opacity-50">
                    Add section
                </button>
            </form>
        </div>
    );
};

export default CurriculumEditor;