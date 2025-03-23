import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Footer } from './components/Footer'
import Hero from './pages/Hero'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { Courses } from './components/Courses'

// import Navbar from './components/Navbar'
function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/login" element={<Login />} />
      <Route path='/signup' element={<Signup/>}/> 
      <Route path="/courses" element={<Courses />} />
    </Routes>
   
    <Footer />
    </>
  )
}

export default App
