import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"
import type { CourseDetailData } from "../components/course/CourseEnrollCard";
import { ArrowLeftIcon, BookOpenIcon, UsersIcon } from "lucide-react";
import CourseCurriculumList from "../components/course/CourseCurriculumList";
import CourseEnrollCard from "../components/course/CourseEnrollCard";
import CoursePreviewModal from "../components/course/CoursePreviewModal";
import { useAuthStore } from "../stores/useAuthStore";

const DUMMY_COURSES: CourseDetailData[] = [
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
            {
                _id: "lecture-1",
                title: "Introduction to React",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "10:30",
                freePreview: true,
            },
            {
                _id: "lecture-2",
                title: "Components and Props",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "15:20",
                freePreview: true,
            },
        ],
        enrolledStudents: ["1"],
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
            {
                _id: "lecture-3",
                title: "TypeScript Basics",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "12:15",
                freePreview: true,
            },
            {
                _id: "lecture-4",
                title: "Interfaces and Types",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "18:40",
                freePreview: false,
            },
        ],
        enrolledStudents: [],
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
            {
                _id: "lecture-5",
                title: "Advanced Functions",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "20:10",
                freePreview: true,
            },
            {
                _id: "lecture-6",
                title: "Async JavaScript",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "25:30",
                freePreview: false,
            },
        ],
        enrolledStudents: [],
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
            {
                _id: "lecture-7",
                title: "Setting up Express",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "14:05",
                freePreview: true,
            },
            {
                _id: "lecture-8",
                title: "Routes and Middleware",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "22:45",
                freePreview: false,
            },
        ],
        enrolledStudents: [],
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
            {
                _id: "lecture-9",
                title: "Relational Modeling",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "16:30",
                freePreview: true,
            },
            {
                _id: "lecture-10",
                title: "Prisma Migrations",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "19:10",
                freePreview: true,
            },
        ],
        enrolledStudents: ["1"],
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
            {
                _id: "lecture-11",
                title: "Color and Typography",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "11:20",
                freePreview: true,
            },
            {
                _id: "lecture-12",
                title: "Layout and Spacing",
                videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                duration: "13:55",
                freePreview: false,
            },
        ],
        enrolledStudents: [],
    },
];

const CourseDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const user = useAuthStore((s) => s.user);
    const openModal = useAuthStore((s) => s.openModal);
    const [course, setCourse] = useState<CourseDetailData | null>(null);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [previewVideo, setPreviewVideo] = useState<{ title: string; url: string } | null>(null);

    useEffect(() => {
        const fetchCourse = async () => {
            const found = DUMMY_COURSES.find((c) => c._id === id) as CourseDetailData | undefined;
            setCourse(found ?? null);
            setIsEnrolled(Boolean(user && found?.enrolledStudents?.includes(user.id)));
            setLoading(false);
        };

        if (id) fetchCourse();
    }, [id, user]);

    const handleEnroll = async () => {
        if (!user) {
            openModal("login");
            return;
        }

        if (isEnrolled) {
            navigate(`/learn/${id}`)
            return;
        }

        setEnrolling(true);
        setTimeout(() => {
            setIsEnrolled(true);
            setEnrolling(false);
            navigate(`/learn/${id}`);
        }, 1000);
    }

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-secondary/45 text-xs">Loading course details...</p>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-lg font-semibold mb-2">Course not found</h2>
                <Link to="/courses" className="text-xs font-medium text-primary hover:underline">
                    Back to Catalog
                </Link>
            </div>
        );
    }

    const totalLectures = course.lectures?.length || 0;

    return (
        <div className="min-h-screen bg-white text-secondary">
            {/* Top Navigation Bar */}
            <div className="border-b border-zinc-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                    <Link to="/courses" className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/65 hover:text-secondary transition" >
                        <ArrowLeftIcon className="w-3.5 h-3.5" />
                        Back to Courses
                    </Link>
                </div>
            </div>

            {/* Course Banner */}
            <div className="border-b border-zinc-100 py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Course Info */}
                        <div className="lg:col-span-2 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="badge-category">{course.category}</span>
                                <span className="badge-level">{course.level}</span>
                            </div>

                            <h1 className="text-2xl sm:text-4xl font-medium tracking-tight leading-tight font-urbanist">
                                {course.title}
                            </h1>
                            <p className="text-xs sm:text-sm text-secondary/80 leading-relaxed max-w-2xl">
                                {course.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-6 pt-3 text-sm text-secondary/80">
                                <div>
                                    Instructor: <span className="text-secondary">{course.instructorName}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <BookOpenIcon className="w-3.5 h-3.5 text-primary" />
                                    <span>{totalLectures} lessons</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <UsersIcon className="w-3.5 h-3.5 text-secondary/80" />
                                    <span>{course.enrolledStudents?.length || 0} enrolled</span>
                                </div>
                            </div>
                            <div className="max-w-3xl pt-15 pb-40">
                                <h2 className="text-xl font-medium mb-1">Curriculum & Syllabus</h2>
                                <p className="text-xs text-secondary/65 mb-6">{totalLectures} lectures</p>

                                <CourseCurriculumList courseId={course._id} lectures={course.lectures} isEnrolled={isEnrolled} onPreview={setPreviewVideo} />
                            </div>
                        </div>

                        {/* Action Card */}
                        <CourseEnrollCard course={course} isEnrolled={isEnrolled} enrolling={enrolling} onEnroll={handleEnroll} onPreview={setPreviewVideo} />
                    </div>
                </div>
            </div>

            {/* Video Preview Modal */}
            <CoursePreviewModal previewVideo={previewVideo} onClose={() => setPreviewVideo(null)} />
        </div>
    )
}

export default CourseDetails
