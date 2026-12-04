import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import type { CourseDetailData } from "../components/course/CourseEnrollCard";

interface Lecture {
    _id: string;
    title: string;
    videoUrl: string;
    duration?: string;
    freePreview: boolean;
};

interface CourseData {
    _id: string;
    title: string;
    description: string;
    category: string;
    instructorName: string;
    thumbnail: string;
    lectures: Lecture[];
}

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

const CoursePlayer = () => {

    const { id } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate();
    const [user] = useState({
        _id: "1",
        name: "John Doe",
        email: "john@example.com",
        role: "instructor",
    });
    const [course, setCourse] = useState<CourseData | null>(null);
    const [currentLectureIndex, setCurrentLectureIndex] = useState(0);
    const [completedLectures, setcompletedLectures] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    useEffect(() => {
        if (!user) {
            return;
        }

        const fetchCourseAndProgress = async () => {
            setCourse(DUMMY_COURSES[0])
            setLoading(false)
        }

        if (id) fetchCourseAndProgress()

    }, [id, user])

    const activeLecture = course?.lectures?.[currentLectureIndex];

    return (
        <div>
            CoursePlayer
        </div>
    )
}

export default CoursePlayer
