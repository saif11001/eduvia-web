import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="w-full bg-primary-dark text-white/70 px-6 md:px-16 lg:px-24 xl:px-32 pt-12">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-white/10 pb-10">
                <div className="md:max-w-96">
                    <Link to="/" className="flex items-center gap-3 text-2xl font-semibold text-white font-heading">
                        <img src="/logo.svg" alt="" className="h-7" />
                        <p>Eduvia</p>
                    </Link>
                    <p className="mt-6 text-sm leading-relaxed">
                        A learning platform where instructors share what they know and students
                        build real skills, one lesson at a time.
                    </p>
                </div>

                <div className="flex-1 flex items-start md:justify-end gap-20">
                    <div>
                        <h2 className="font-semibold mb-5 text-white text-sm uppercase tracking-wider">Explore</h2>
                        <ul className="text-sm space-y-2">
                            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link to="/courses" className="hover:text-accent transition-colors">Courses</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            <p className="py-5 text-center text-xs md:text-sm">
                © 2026 Eduvia. Built as a portfolio project.
            </p>
        </footer>
    );
}