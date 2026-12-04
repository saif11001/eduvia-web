import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { CourseData } from "../components/CourseCard";
import { BookOpenIcon, SearchIcon } from "lucide-react";
import CourseCard from "../components/CourseCard";

const Courses = () => {
    const [user] = useState({
        _id: "1",
        name: "John Doe",
        email: "john@example.com",
        role: "instructor",
    });
    const [searchParams, setSearchParams] = useSearchParams();
    const [courses, setCourses] = useState<CourseData[]>([]);
    const [allCourses, setAllCourses] = useState<CourseData[]>([]);
    const [isLoading, setLoading] = useState(true);
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [category, setCategory] = useState<string>(searchParams.get("category") || "All");

    useEffect(() => {
        setAllCourses([
            {
                _id: "1",
                title: "React for Beginners",
                description: "Learn React from scratch and build modern web applications.",
                category: "Web Development",
                level: "Beginner",
                price: 49.99,
                thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
                instructorName: "John Doe",
                lectures: [
                    { _id: "lecture-1", title: "Introduction to React", duration: "10:30" },
                    { _id: "lecture-2", title: "Components and Props", duration: "15:20" },
                ],
                enrolledStudents: ["1"],
                progressPercentage: 40,
                completedLecturesCount: 2,
            },
            {
                _id: "2",
                title: "TypeScript Masterclass",
                description: "Master TypeScript and write safer, scalable JavaScript applications.",
                category: "Programming",
                level: "Intermediate",
                price: 69.99,
                thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea",
                instructorName: "Jane Smith",
                lectures: [
                    { _id: "lecture-3", title: "TypeScript Basics", duration: "12:15" },
                    { _id: "lecture-4", title: "Interfaces and Types", duration: "18:40" },
                ],
                enrolledStudents: [],
                progressPercentage: 0,
                completedLecturesCount: 0,
            },
            {
                _id: "3",
                title: "Advanced JavaScript",
                description: "Take your JavaScript skills to the next level with advanced concepts.",
                category: "Web Development",
                level: "Advanced",
                price: 79.99,
                thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
                instructorName: "Mike Johnson",
                lectures: [
                    { _id: "lecture-5", title: "Advanced Functions", duration: "20:10" },
                    { _id: "lecture-6", title: "Async JavaScript", duration: "25:30" },
                ],
                enrolledStudents: [],
                progressPercentage: 0,
                completedLecturesCount: 0,
            },
            {
                _id: "4",
                title: "Node.js and Express",
                description: "Build fast and secure REST APIs with Node.js and Express.",
                category: "Backend",
                level: "Intermediate",
                price: 59.99,
                thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
                instructorName: "Sara Ahmed",
                lectures: [
                    { _id: "lecture-7", title: "Setting up Express", duration: "14:05" },
                    { _id: "lecture-8", title: "Routes and Middleware", duration: "22:45" },
                ],
                enrolledStudents: [],
                progressPercentage: 0,
                completedLecturesCount: 0,
            },
            {
                _id: "5",
                title: "Databases with Prisma and MySQL",
                description: "Design relational schemas and query them with Prisma ORM.",
                category: "Database",
                level: "Beginner",
                price: 0,
                thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
                instructorName: "Omar Hassan",
                lectures: [
                    { _id: "lecture-9", title: "Relational Modeling", duration: "16:30" },
                    { _id: "lecture-10", title: "Prisma Migrations", duration: "19:10" },
                ],
                enrolledStudents: ["1"],
                progressPercentage: 100,
                completedLecturesCount: 2,
            },
            {
                _id: "6",
                title: "UI Design Fundamentals",
                description: "Learn the principles of clean, modern interface design.",
                category: "Design",
                level: "Beginner",
                price: 39.99,
                thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
                instructorName: "Lina Youssef",
                lectures: [
                    { _id: "lecture-11", title: "Color and Typography", duration: "11:20" },
                    { _id: "lecture-12", title: "Layout and Spacing", duration: "13:55" },
                ],
                enrolledStudents: [],
                progressPercentage: 0,
                completedLecturesCount: 0,
            },
        ]);
    }, []);

    const categories = useMemo(() => {
        const set = new Set<string>();
        allCourses.forEach((c) => {
            if (c.category?.trim()) set.add(c.category.trim());
        });
        return ["All", ...Array.from(set)];
    }, [allCourses]);

    useEffect(() => {
        if (allCourses.length === 0) return;

        const timer = setTimeout(() => {
            const query = search.trim().toLowerCase();

            const filtered = allCourses.filter((c) => {
                const matchesCategory = category === "All" || c.category === category;
                const matchesSearch =
                    !query ||
                    c.title.toLowerCase().includes(query) ||
                    c.description.toLowerCase().includes(query) ||
                    c.instructorName.toLowerCase().includes(query) ||
                    c.category.toLowerCase().includes(query);
                return matchesCategory && matchesSearch;
            });

            setCourses(filtered);
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [search, category, allCourses]);

    const handleReset = () => {
        setSearch("");
        setCategory("All");
        setSearchParams({});
    };

    return (
        <div className="min-h-screen bg-white mb-20">
            {/* Page Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
                <h1 className="text-2xl font-medium tracking-tight text-secondary">
                    All Courses & Curriculums
                </h1>
                <p className="mt-1.5 text-sm text-secondary/65">
                    Explore our catalog of courses and curriculums.
                </p>
            </div>

            {/* Filter, courses */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                {/* Search */}
                <div className="relative flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between mb-5 max-w-md">
                    <SearchIcon className="absolute left-3 top-2.5 size-4 text-secondary/45" />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses, instructors, topics..." className="search-input" />
                </div>

                {/* Category list */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
                    {categories.map((cat) => {
                        const count = cat === "All" ? allCourses.length : allCourses.filter((c) => c.category === cat).length;
                        const isSelected = category === cat;

                        return (
                            <button key={cat} type="button" onClick={() => setCategory(cat)} className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer ${isSelected ? "bg-primary text-white" : "bg-zinc-50 text-secondary/80 hover:bg-secondary/5 hover:text-secondary border border-zinc-200"}`}>
                                <span>{cat}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${isSelected ? "bg-white/20 text-white" : "bg-secondary/15 text-secondary/80"}`}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Course Grid */}
                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-72 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200" />
                        ))}
                    </div>
                ) : courses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <CourseCard key={course._id} course={course} isEnrolled={Boolean(user && course.enrolledStudents?.includes(user._id))} />
                        ))}
                    </div>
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