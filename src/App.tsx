import { useEffect, useRef } from "react"
import toast, { Toaster } from "react-hot-toast"
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import Home from "./pages/Home"
import Courses from "./pages/Courses"
import CourseDetails from "./pages/CourseDetails"
import CoursePlayer from "./pages/CoursePlayer"
import MyLearning from "./pages/MyLearning"
import InstructorPanel from "./pages/InstructorPanel"
import CourseEditor from "./pages/CourseEditor"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AuthModal from "./components/AuthModal"
import ProtectedRoute from "./components/ProtectedRoute"
import ResetPassword from "./pages/ResetPassword"
import { useAuthStore } from "./stores/useAuthStore"
import Profile from "./pages/Profile"
import ScrollToTop from "./components/ScrollToTop"
import { homeFor, isInstructorAllowed } from "./lib/roleHome"

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const checkAuth = useAuthStore((s) => s.checkAuth);
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);
  const loggingOut = useAuthStore((s) => s.loggingOut);
  const prevUserId = useRef<string | null | undefined>(undefined);
  const googleLogin = useRef(false);
  const isPlayer = location.pathname.startsWith("/learn/");

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    const result = new URLSearchParams(location.search).get("auth");
    if (!result) return;

    if (result === "success") {
      googleLogin.current = true;
      toast.success("Signed in with Google", { id: "google-auth" });
    }
    if (result === "error") toast.error("Google sign-in failed. Please try again.", { id: "google-auth" });
    navigate(location.pathname, { replace: true });
  }, [location.search, location.pathname, navigate]);

  // بعد تسجيل الدخول (عادي أو جوجل) نوديه لصفحته حسب دوره
  useEffect(() => {
    if (isLoading) return;
    const justLoggedIn = prevUserId.current === null && !!user;
    prevUserId.current = user?.id ?? null;

    if (user && (justLoggedIn || googleLogin.current)) {
      googleLogin.current = false;
      navigate(homeFor(user.role), { replace: true });
    }
  }, [user, isLoading, navigate]);

  // المدرس مسموح له بصفحات المدرس والبروفايل بس، أي رابط تاني بيرجّعه للوحة المدرس
  if (!isLoading && !loggingOut && user?.role === "INSTRUCTOR" && !isInstructorAllowed(location.pathname)) {
    return <Navigate to="/instructor" replace />;
  }

  return (
    <div className={`flex flex-col bg-white ${isPlayer ? "h-screen overflow-hidden" : "min-h-screen"}`}>
      <Toaster position="bottom-right" />

      <ScrollToTop />
      <AuthModal />
      <Navbar />
      <main className={`flex-1 ${isPlayer ? "h-full min-h-0 overflow-hidden" : ""}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/learn/:id" element={<ProtectedRoute><CoursePlayer /></ProtectedRoute>} />
          <Route path="/my-learning" element={<ProtectedRoute><MyLearning /></ProtectedRoute>} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/instructor" element={<ProtectedRoute roles={["INSTRUCTOR", "ADMIN"]}><InstructorPanel /></ProtectedRoute>} />
          <Route path="/instructor/editor" element={<ProtectedRoute roles={["INSTRUCTOR", "ADMIN"]}><CourseEditor /></ProtectedRoute>} />
          <Route path="/instructor/editor/:id" element={<ProtectedRoute roles={["INSTRUCTOR", "ADMIN"]}><CourseEditor /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>
      </main>
      {
        !isPlayer && <Footer />
      }

    </div>
  )
}

export default App