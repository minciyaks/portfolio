import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Journey from '../components/Journey';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

function Bridge({ children }) {
  return (
    <p className="font-serif italic text-center text-muted text-base max-w-md mx-auto px-6 py-2 opacity-80">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Bridge>Here&apos;s where those skills went to work.</Bridge>
      <Projects />
      <Bridge>The technologies behind those projects.</Bridge>
      <Skills />
      <Bridge>How I picked all of this up, one year at a time.</Bridge>
      <Journey />
      <Certificates />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}
