import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's discuss your next project
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-8 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 animate-fade-in-up">
          <div className="text-center mb-8">
            <div className="inline-block p-6 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-6">
              <MessageSquare className="h-12 w-12 text-primary" />
            </div>
            <p className="text-muted-foreground text-lg">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          <div className="space-y-4">
            <Button
              size="lg"
              className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all justify-start"
              asChild
            >
              <a href="mailto:satyamsingh.data.2002@gmail.com">
                <Mail className="mr-3 h-5 w-5" />
                satyamsingh.data.2002@gmail.com
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-full border-border/50 bg-background/50 hover:bg-card justify-start"
              asChild
            >
              <a href="https://www.linkedin.com/in/satyam-singh-5891a9249/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-3 h-5 w-5" />
                Connect on LinkedIn
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-full border-border/50 bg-background/50 hover:bg-card justify-start"
              asChild
            >
              <a href="https://github.com/31satyam" target="_blank" rel="noopener noreferrer">
                <Github className="mr-3 h-5 w-5" />
                Follow on GitHub
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
