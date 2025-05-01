import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Footer } from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import AdminRoute from "./components/AdminRoute";

import Hero from "./pages/Hero";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Courses from "./pages/Courses"; // Make sure to import the correct component
import Profile from "./pages/Profile";
import { Video } from "./pages/Video";
import EducareGuidance from "./pages/EducareGuidance";
import EducareAcademy from "./pages/EducareAcademy";
import AboutPage from "./pages/About";
import ContactPage from "./pages/ContactUs";
import CourseManagement from "./pages/CourseManagement";
import VideoManagement from "./pages/VideoManagement";
import CourseDetails from './pages/CourseDetails';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<EducareAcademy />} />
        <Route path="/academy" element={<EducareGuidance />} />
        <Route path="/video" element={<Video />} />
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
        {/* Add these two new routes */}
        <Route path="/guidance/courses" element={<Courses />} />
        <Route path="/academy/courses" element={<Courses />} />
        
        {/* Existing routes */}
        <Route path="/courses" element={<Courses />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        {/* Admin Routes */}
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
        <Route path="/guidance" element={< Hero />} />
        <Route path="/about" element={<AboutPage/>} />
        <Route path="/contact" element={<ContactPage/>} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
