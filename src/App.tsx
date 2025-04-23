import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Footer } from "./components/Footer";

import Hero from "./pages/Hero";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { Courses } from "./components/Courses";
import Profile from "./pages/Profile";

import EducareGuidance from "./pages/EducareGuidance";
import EducareAcademy from "./pages/EducareAcademy";

function App() {
  return (
    <>
      <Routes>
       
        <Route path="/academy" element={<EducareAcademy />} />
       
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/profile" element={<Profile />} />
       
        <Route path="/guidance" element={<EducareGuidance />} />
        
      </Routes>
      <Footer />
     
    </>
  );
}

export default App;
