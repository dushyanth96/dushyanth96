import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProject from './components/FeaturedProject';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CurrentlyLearning from './components/CurrentlyLearning';
import GitHubFocus from './components/GitHubFocus';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <FeaturedProject />
      <Projects />
      <Skills />
      <CurrentlyLearning />
      <GitHubFocus />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
