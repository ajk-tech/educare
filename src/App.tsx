import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Footer } from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

import Hero from "./pages/Hero";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { Courses } from "./components/Courses";
import Profile from "./pages/Profile";
import { Video } from "./pages/Video";

import EducareGuidance from "./pages/EducareGuidance";
import EducareAcademy from "./pages/EducareAcademy";
import AboutPage from "./pages/About";
import ContactPage from "./pages/ContactUs";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<EducareAcademy />} />
        <Route path="/academy" element={<Hero />} />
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
        <Route path="/courses" element={<Courses />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/guidance" element={<EducareGuidance />} />
        <Route path="/about" element={<AboutPage/>} />
        <Route path ="/contact" element={<ContactPage/>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
