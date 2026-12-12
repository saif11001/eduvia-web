import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { StarIcon } from "lucide-react";
import Stars from "../Stars";
import { api, getApiError } from "../../lib/api";
import { useAuthStore } from "../../stores/useAuthStore";
import type { RatingSummary, ReviewsData } from "../../types/course";

const REVIEWS_PREVIEW = 5;

interface CourseReviewsProps {
    courseId: string;
    onSummaryChange: (summary: RatingSummary) => void;
}

const CourseReviews = ({ courseId, onSummaryChange }: CourseReviewsProps) => {
    const userId = useAuthStore((s) => s.user?.id);
    const authLoading = useAuthStore((s) => s.isLoading);
    const [data, setData] = useState<ReviewsData | null>(null);
    const [draftRating, setDraftRating] = useState(0);
    const [comment, setComment] = useState("");
    const [saving, setSaving] = useState(false);
    const [showAll, setShowAll] = useState(false);

    const applyData = (next: ReviewsData) => {
        setData(next);
        setDraftRating(next.myReview?.rating ?? 0);
        setComment(next.myReview?.comment ?? "");
        onSummaryChange({ averageRating: next.averageRating, reviewsCount: next.reviewsCount });
    };

    const fetchReviews = async () => (await api.get<ReviewsData>(`/courses/${courseId}/reviews`)).data;

    useEffect(() => {
        if (authLoading) return;
        let cancelled = false;

        fetchReviews()
            .then((next) => {
                if (!cancelled) applyData(next);
            })
            .catch((error) => {
                if (!cancelled) toast.error(getApiError(error).message);
            });

        return () => {
            cancelled = true;
        };
    }, [courseId, authLoading, userId]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (draftRating < 1) {
            toast.error("Please choose a star rating");
            return;
        }

        setSaving(true);
        try {
            await api.put(`/courses/${courseId}/reviews`, { rating: draftRating, comment });
            toast.success(data?.myReview ? "Review updated" : "Thanks for your review!");
            applyData(await fetchReviews());
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Delete your review?")) return;

        setSaving(true);
        try {
            await api.delete(`/courses/${courseId}/reviews`);
            toast.success("Review deleted");
            applyData(await fetchReviews());
        } catch (error) {
            toast.error(getApiError(error).message);
        } finally {
            setSaving(false);
        }
    };

    if (!data) {
        return <div className="h-32 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200" />;
    }

    return (
        <div>
            <h2 className="text-xl font-medium mb-4">Student Reviews</h2>

            {data.reviewsCount > 0 && data.averageRating !== null ? (
                <div className="flex flex-col sm:flex-row gap-6 sm:items-center mb-6">
                    <div className="text-center sm:w-32 shrink-0">
                        <p className="text-4xl font-medium tabular-nums">{data.averageRating.toFixed(1)}</p>
                        <div className="flex justify-center mt-1">
                            <Stars value={data.averageRating} />
                        </div>
                        <p className="text-xs text-secondary/65 mt-1">
                            {data.reviewsCount} {data.reviewsCount === 1 ? "review" : "reviews"}
                        </p>
                    </div>

                    <div className="flex-1 space-y-1.5">
                        {[5, 4, 3, 2, 1].map((star) => {
                            const count = data.distribution[star] ?? 0;
                            const percent = Math.round((count / data.reviewsCount) * 100);

                            return (
                                <div key={star} className="flex items-center gap-2 text-xs">
                                    <span className="w-3 tabular-nums">{star}</span>
                                    <StarIcon className="size-3 fill-amber-400 text-amber-400" />
                                    <div className="flex-1 h-1.5 bg-secondary/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percent}%` }} />
                                    </div>
                                    <span className="w-8 text-right text-secondary/45 tabular-nums">{percent}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <p className="text-xs text-secondary/45 mb-6">No reviews yet.</p>
            )}

            {data.canReview ? (
                <form onSubmit={handleSubmit} className="rounded-xl border border-zinc-200 p-4 mb-6 space-y-3">
                    <p className="text-sm font-medium">{data.myReview ? "Your review" : "Leave a review"}</p>

                    <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((n) => (
                            <button key={n} type="button" onClick={() => setDraftRating(n)} aria-label={`${n} stars`} className="p-0.5">
                                <StarIcon
                                    className={`size-6 transition ${n <= draftRating ? "fill-amber-400 text-amber-400" : "text-zinc-300 hover:text-amber-300"}`}
                                />
                            </button>
                        ))}
                    </div>

                    <textarea
                        rows={3}
                        maxLength={1000}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience with this course (optional)"
                        className="field-textarea"
                    />

                    <div className="flex justify-end gap-2">
                        {data.myReview && (
                            <button type="button" onClick={handleDelete} disabled={saving} className="btn-cancel">
                                Delete
                            </button>
                        )}
                        <button type="submit" disabled={saving} className="btn-save">
                            {saving ? "Saving..." : data.myReview ? "Update review" : "Submit review"}
                        </button>
                    </div>
                </form>
            ) : (
                !userId && <p className="text-xs text-secondary/45 mb-6">Sign in and enroll to leave a review.</p>
            )}

            <div className="space-y-5">
                {(showAll ? data.reviews : data.reviews.slice(0, REVIEWS_PREVIEW)).map((review) => (
                    <div key={review.id} className="flex gap-3">
                        <div className="size-9 rounded-full overflow-hidden bg-primary/5 border border-primary/15 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
                            {review.avatar ? (
                                <img src={review.avatar} alt="" className="w-full h-full object-cover" />
                            ) : (
                                review.userName.charAt(0).toUpperCase()
                            )}
                        </div>

                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium">{review.userName}</span>
                                {review.isMine && (
                                    <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-medium">
                                        You
                                    </span>
                                )}
                                <span className="text-xs text-secondary/45">{new Date(review.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="mt-0.5">
                                <Stars value={review.rating} className="size-3" />
                            </div>
                            {review.comment && (
                                <p className="text-xs text-secondary/80 leading-relaxed mt-1.5 whitespace-pre-line">{review.comment}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {data.reviews.length > REVIEWS_PREVIEW && (
                <button
                    type="button"
                    onClick={() => setShowAll((v) => !v)}
                    className="mt-5 mx-auto flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                    {showAll ? "Show less" : `Read more (${data.reviews.length - REVIEWS_PREVIEW} more)`}
                </button>
            )}
        </div>
    );
};

export default CourseReviews;