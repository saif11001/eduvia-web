import { useEffect, useState } from "react";
import type { CourseData } from "../CourseCard";
import CourseCard from "../CourseCard";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";

const FeaturedCourses = () => {
    const [user, setUser] = useState({
        _id: "1",
        name: "John Doe",
        email: "john@example.com",
        role: "instructor",
    });

    const [courses, setCourses] = useState<CourseData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeaturedCourses = async () => {
            try {
                const mockCourses: CourseData[] = [
                    {
                        _id: "1",
                        title: "React for Beginners",
                        description:
                            "Learn React from scratch and build modern web applications.",
                        category: "Web Development",
                        level: "Beginner",
                        price: 49.99,
                        thumbnail:
                            "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
                        instructorName: "John Doe",
                        lectures: [
                            {
                                _id: "lecture-1",
                                title: "Introduction to React",
                                duration: "10:30",
                            },
                            {
                                _id: "lecture-2",
                                title: "Components and Props",
                                duration: "15:20",
                            },
                        ],
                        enrolledStudents: ["1"],
                        progressPercentage: 40,
                        completedLecturesCount: 2,
                    },

                    {
                        _id: "2",
                        title: "TypeScript Masterclass",
                        description:
                            "Master TypeScript and write safer, scalable JavaScript applications.",
                        category: "Programming",
                        level: "Intermediate",
                        price: 69.99,
                        thumbnail:
                            "https://images.unsplash.com/photo-1516116216624-53e697fedbea",
                        instructorName: "Jane Smith",
                        lectures: [
                            {
                                _id: "lecture-3",
                                title: "TypeScript Basics",
                                duration: "12:15",
                            },
                            {
                                _id: "lecture-4",
                                title: "Interfaces and Types",
                                duration: "18:40",
                            },
                        ],
                        enrolledStudents: [],
                        progressPercentage: 0,
                        completedLecturesCount: 0,
                    },

                    {
                        _id: "3",
                        title: "Advanced JavaScript",
                        description:
                            "Take your JavaScript skills to the next level with advanced concepts.",
                        category: "Web Development",
                        level: "Advanced",
                        price: 79.99,
                        thumbnail:
                            "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
                        instructorName: "Mike Johnson",
                        lectures: [
                            {
                                _id: "lecture-5",
                                title: "Advanced Functions",
                                duration: "20:10",
                            },
                            {
                                _id: "lecture-6",
                                title: "Async JavaScript",
                                duration: "25:30",
                            },
                        ],
                        enrolledStudents: [],
                        progressPercentage: 0,
                        completedLecturesCount: 0,
                    },
                ];

                setCourses(mockCourses);
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedCourses();
    }, []);

    const featuredCourses = courses.slice(0, 3);

    if (loading || featuredCourses.length === 0) return null;

    return (
        <div>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="mb-8">
                    <h2 className="text-xl sm:text-2xl font-medium tracking-tight">
                        Featured Courses
                    </h2>

                    <p className="text-xs sm:text-sm text-secondary/80 mt-1">
                        Curated masterclasses taught by top instructors
                    </p>
                </div>

                {featuredCourses.length > 0 && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {featuredCourses.map((course) => (
                                <CourseCard
                                    key={course._id}
                                    course={course}
                                    isEnrolled={Boolean(
                                        user &&
                                        course.enrolledStudents?.includes(
                                            user._id
                                        )
                                    )}
                                />
                            ))}
                        </div>

                        <div className="text-center pt-2">
                            <Link
                                to={"/courses"}
                                className="btn-browse-all"
                            >
                                <span>Browse All Courses</span>

                                <ArrowRightIcon className="w-3.5 h-3.5 text-primary" />
                            </Link>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};

export default FeaturedCourses;
