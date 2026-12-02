import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Education from './components/Education';
import Hideout from './components/Hideout';
import Experience from './components/Experience';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { useScrollReveal } from './lib/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <div className="page" id="top">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Hideout />
        <Contact />
      </main>
      <footer className="footer">
        <span>© 2026 Eunjeong Yang</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
