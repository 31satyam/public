import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, FileText } from "lucide-react";

const Resume = () => {
  // In production, replace with your actual resume PDF URL
  const resumeUrl = "/Satyam_Singh_Resume.pdf";

  return (
    <section id="resume" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Resume
          </h2>
          <p className="text-muted-foreground text-lg">
            Download or preview my resume
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-8 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 animate-fade-in-up">
          <div className="flex flex-col items-center text-center">
            <div className="p-6 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-6">
              <FileText className="h-16 w-16 text-primary" />
            </div>
            
            <h3 className="font-display font-semibold text-2xl mb-2">
              Professional Resume
            </h3>
            
            <p className="text-muted-foreground mb-8">
              Complete overview of my skills, experience, and achievements
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all"
                asChild
              >
                <a href={resumeUrl} download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-border/50 bg-background/50 hover:bg-card"
                asChild
              >
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-5 w-5" />
                  Preview Online
                </a>
              </Button>
            </div>

            <div className="mt-8 p-4 rounded-lg bg-muted/20 w-full">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Note:</strong> PDF includes detailed work history, 
                technical skills, education, and references
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Resume;
