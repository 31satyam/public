import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/50 bg-card/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card hover:scale-110 transition-all"
              asChild
            >
              <a href="https://github.com/31satyam" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card hover:scale-110 transition-all"
              asChild
            >
              <a href="https://www.linkedin.com/in/satyam-singh-5891a9249/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card hover:scale-110 transition-all"
              asChild
            >
              <a href="mailto:satyamsingh.data.2002@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              © {currentYear} Portfolio. Made with{" "}
              <Heart className="h-4 w-4 text-primary fill-primary animate-pulse" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
