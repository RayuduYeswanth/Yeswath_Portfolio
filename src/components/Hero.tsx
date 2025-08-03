import { ChevronDown, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';
import resumePreview from '@/assets/resume-preview.png';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/95"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Profile Photo */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative group">
              <img 
  src="/uploads/WhatsApp Image 2025-07-23 at 6.07.43 PM.jpeg" 
  alt="Rayudu Yeswanth Chandra Sekhar" 
  className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover shadow-2xl border-4 border-primary/30 transition-all duration-500 group-hover:scale-105"
/>

              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 to-transparent group-hover:from-primary/40 transition-all duration-500"></div>
              <div className="absolute inset-0 rounded-full shadow-elegant animate-pulse opacity-50"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6 animate-fade-in order-1 lg:order-2">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
  <span className="whitespace-nowrap">Rayudu Yeswanth</span><br />
  <span className="whitespace-nowrap text-primary">Chandra Sekhar</span>
</h1>

            
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              VLSI Design Enthusiast & ECE Student
            </p>
            
            <p className="text-lg text-muted-foreground max-w-2xl lg:max-w-none">
              Passionate about digital electronics, embedded systems, and creating innovative solutions 
              through cutting-edge VLSI design and semiconductor technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-6">
              <Button 
                variant="hero" 
                size="hero"
                onClick={scrollToAbout}
                className="group"
              >
                Explore My Work
                <ChevronDown className="ml-2 group-hover:translate-y-1 transition-transform duration-300" />
              </Button>
              
              <a 
  href="/resume.pdf" 
  download="Rayudu_Yeswanth_Resume.pdf" 
  className="group relative overflow-hidden inline-flex items-center justify-center border rounded-lg px-6 py-3 text-base font-medium text-primary hover:bg-primary hover:text-white transition duration-300"
>
  <div className="flex items-center relative z-10">
    <FileText className="mr-2 group-hover:scale-110 transition-transform duration-300" />
    Download Resume
  </div>
  <div 
    className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-300"
    style={{ backgroundImage: `url(${resumePreview})` }}
  />
</a>

            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-primary" size={32} />
      </div>
    </section>
  );
};

export default Hero;