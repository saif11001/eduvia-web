import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { BookOpenIcon, SearchIcon } from "lucide-react";
import CategoryFilter from "../components/course/CategoryFilter";
import CourseCard from "../components/CourseCard";
import { api, getApiError } from "../lib/api";
import { useAuthStore } from "../stores/useAuthStore";
import type { CourseSummary } from "../types/course";

const PAGE_SIZE = 9;

const Courses = () => {
    const userId = useAuthStore((s) => s.user?.id);
    const authLoading = useAuthStore((s) => s.isLoading);
    const [searchParams, setSearchParams] = useSearchParams();
    const [allCourses, setAllCourses] = useState<CourseSummary[]>([]);
    const [categoryList, setCategoryList] = useState<string[]>([]);
    const [isLoading, setLoading] = useState(true);
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [category, setCategory] = useState<string>(searchParams.get("category") || "All");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const sentinelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (authLoading) return;
        let cancelled = false;

        Promise.all([
            api.get<{ courses: CourseSummary[] }>("/courses"),
            api.get<{ categories: string[] }>("/categories"),
        ])
            .then(([coursesRes, categoriesRes]) => {
                if (cancelled) return;
                setAllCourses(coursesRes.data.courses);
                setCategoryList(categoriesRes.data.categories);
            })
            .catch((error) => {
                if (!cancelled) toast.error(getApiError(error).message);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [authLoading, userId]);

    // عدد الكورسات في كل تصنيف
    const counts = useMemo(() => {
        const result: Record<string, number> = { All: allCourses.length };
        for (const c of allCourses) result[c.category] = (result[c.category] ?? 0) + 1;
        return result;
    }, [allCourses]);

    // بنعرض بس التصنيفات اللي فيها كورسات
    const categories = useMemo(
        () => ["All", ...categoryList.filter((cat) => counts[cat] > 0)],
        [categoryList, counts],
    );

    const courses = useMemo(() => {
        const query = search.trim().toLowerCase();
        return allCourses.filter((c) => {
            const matchesCategory = category === "All" || c.category === category;
            const matchesSearch =
                !query ||
                c.title.toLowerCase().includes(query) ||
                c.description.toLowerCase().includes(query) ||
                c.instructorName.toLowerCase().includes(query) ||
                c.category.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });
    }, [allCourses, search, category]);

    // لما البحث أو التصنيف يتغير نبدأ من أول 9 تاني
    useEffect(() => {
        setVisibleCount(PAGE_SIZE);
    }, [search, category]);

    const visibleCourses = courses.slice(0, visibleCount);
    const hasMore = visibleCount < courses.length;

    // لما المستخدم ينزل لآخر القائمة نحمّل 9 كورسات زيادة
    useEffect(() => {
        const node = sentinelRef.current;
        if (!node || !hasMore) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) setVisibleCount((n) => n + PAGE_SIZE);
            },
            { rootMargin: "300px" },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [hasMore, visibleCount]);

    const handleReset = () => {
        setSearch("");
        setCategory("All");
        setSearchParams({});
    };

    return (
        <div className="min-h-screen bg-white mb-20">
            {/* Page Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
                <h1 className="text-2xl font-medium tracking-tight text-secondary">All Courses & Curriculums</h1>
                <p className="mt-1.5 text-sm text-secondary/65">Explore our catalog of courses and curriculums.</p>
            </div>

            {/* Filter, courses */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                {/* Search */}
                <div className="relative flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between mb-5 max-w-md">
                    <SearchIcon className="absolute left-3 top-2.5 size-4 text-secondary/45" />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses, instructors, topics..." className="search-input" />
                </div>

                {/* Category list */}
                <CategoryFilter categories={categories} selected={category} counts={counts} onSelect={setCategory} />

                {/* Course Grid */}
                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-72 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200" />
                        ))}
                    </div>
                ) : courses.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {visibleCourses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                        {hasMore && (
                            <div ref={sentinelRef} className="flex justify-center py-10">
                                <div className="w-7 h-7 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-16 rounded-xl bg-[#f8fafc] border border-dashed border-zinc-200">
                        <BookOpenIcon className="w-10 h-10 text-secondary/45 mx-auto mb-2" />
                        <h3>No courses match your filters</h3>
                        <p>Try adjusting your search query, or reset the filters to see all available curricula.</p>
                        <button type="button" onClick={handleReset} className="btn-reset-filters">
                            Reset all filters
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Courses;