import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import GraduateProfile from './components/GraduateProfile'
import Achievements from './components/Achievements'
import Lecturers from './components/Lecturers'
import News from './components/News'
import Admission from './components/Admission'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Program />
      <GraduateProfile />
      <Achievements />
      <Lecturers />
      <News />
      <Admission />
      <Contact />
      <Footer />
    </>
  )
}
