import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Goals from '@/components/Goals';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingChatbot from '@/components/FloatingChatbot';
import FloatingTorchBearerBar from '@/components/FloatingTorchBearerBar';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Goals />
        <Contact />
      </main>
      <Footer />
      <FloatingChatbot />
      <FloatingTorchBearerBar />
    </div>
  );
};

export default Index;
