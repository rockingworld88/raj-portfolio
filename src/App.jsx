import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Publications from './components/Publications'
import Contact from './components/Contact'
import Footer from './components/Footer'
export default function App() {
  return <div className="portfolio-refresh min-h-screen"><Navbar /><main><Hero /><About /><Projects /><Experience /><Skills /><Education /><Publications /><Certifications /><Contact /></main><Footer /></div>
}
