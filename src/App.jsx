import About from './components/layout/About';
import Banner from './components/layout/Banner';
import Contact from './components/layout/Contact';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import Projects from './components/layout/Projects';
import Skills from './components/layout/Skills';
import LocomotiveScroll from 'locomotive-scroll';

const App = () => {
  const locomotiveScroll = new LocomotiveScroll();

  return (
    <>
      <Header />
      <Banner />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
};

export default App;
