import { Route, Routes } from 'react-router-dom';
import './App.css';
import { Footer } from './components/Footer';
import { RecoilRoot } from "recoil";
import Hero from './pages/Hero';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { Courses } from './components/Courses';
import Profile from './pages/Profile';
import EducareAcademy from './pages/EducareAcademy';
import EducareGuidance from './pages/EducareGuidance';
import PartOfDisplay from './components/check';

function App() {
  return (
    <>
    
     
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/academy" element={<EducareAcademy />} />
        <Route path="/guidance" element={<EducareGuidance />} />
        <Route path="/check" element={<PartOfDisplay />} />
      </Routes>
      <Footer />
     
    </>
  );
}

export default App;
