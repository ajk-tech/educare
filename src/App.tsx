import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Footer } from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import AdminRoute from "./components/AdminRoute";
import PartOfRoute from "./components/PartOfRoute";

import Hero from "./pages/Hero";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Courses from "./pages/Courses";
import Profile from "./pages/Profile";
import { Video } from "./pages/Video";
import EducareGuidance from "./pages/EducareGuidance";
import EducareAcademy from "./pages/EducareAcademy";
import AboutPage from "./pages/About";
import ContactPage from "./pages/ContactUs";
import CourseManagement from "./pages/CourseManagement";
import VideoManagement from "./pages/VideoManagement";
import CourseDetails from './pages/CourseDetails';
import ComingSoonPage from "./pages/Coming-soon";

function App() {
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<EducareAcademy />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        
        {/* Authentication routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        
        {/* Protected routes with partOf check */}
        <Route
          path="/academy"
          element={
            <PartOfRoute requiredPartOf="educareintegratedacademy">
              <EducareGuidance />
            </PartOfRoute>
          }
        />
        <Route
          path="/guidance"
          element={
            <PartOfRoute requiredPartOf="educareguidance">
              <Hero />
            </PartOfRoute>
          }
        />
        <Route
          path="/academy/courses"
          element={
            <PartOfRoute requiredPartOf="educareintegratedacademy">
              <Courses />
            </PartOfRoute>
          }
        />
        <Route
          path="/guidance/courses"
          element={
            <PartOfRoute requiredPartOf="educareguidance">
              <Courses />
            </PartOfRoute>
          }
        />
        
        {/* Other protected routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/video" element={<Video />} />
        
        {/* Admin routes */}
        <Route
          path="/admin/courses"
          element={
            <AdminRoute>
              <CourseManagement />
            </AdminRoute>
          }
        />
        <Route
          path="/courses/:courseId/videos"
          element={
            <AdminRoute>
              <VideoManagement />
            </AdminRoute>
          }
        />
        <Route path="*" element={<ComingSoonPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
