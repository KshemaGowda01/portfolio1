import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/About";
import ProjectsSection from "../components/Projects";
import ContactSection from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </>
  );
}

export default Home;