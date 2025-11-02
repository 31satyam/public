import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/90 z-10" />
        <img 
          src={heroBg} 
          alt="Hero background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-20 text-center animate-fade-in-up">
        <div className="inline-block mb-4 px-4 py-2 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm">
          <span className="text-sm text-muted-foreground">👋 Welcome to my portfolio</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-200% animate-gradient-shift bg-clip-text text-transparent">
          {/* Full Stack Developer */}
          Software Developer
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          {/* Crafting exceptional digital experiences with modern technologies */}
              Building scalable systems with Python, Django, FastAPI, and modern DevOps
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="group bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all duration-300"
            onClick={() => scrollToSection('projects')}
          >
            View Projects
            <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50"
            onClick={() => scrollToSection('contact')}
          >
            Get in Touch
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 justify-center">
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-110 transition-all"
            asChild
          >
            <a href="https://github.com/31satyam" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-110 transition-all"
            asChild
          >
            <a href="https://www.linkedin.com/in/satyam-singh-5891a9249/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-110 transition-all"
            asChild
          >
            <a href="mailto:satyamsingh.data.2002@gmail.com " aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-float">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
