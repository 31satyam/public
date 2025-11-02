import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

const certificates = [
  {
    title: "Python",
    issuer: "SoftPro India",
    date: "April 2024",
    description: "Learning basic to Advance concept with OOP",
  },
  {
    title: "Core Java & OOP",
    issuer: "ABESIT",
    date: "June 2023",
    description: "Learning basic concept with OOP",
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Certificates & Achievements
          </h2>
          <p className="text-muted-foreground text-lg">
            Professional certifications and recognitions
          </p>
        </div>

        {/* Center the single certificate using flex */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <Card
              key={index}
              className="group p-6 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-105 hover:shadow-glow transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex-shrink-0">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-secondary text-sm font-medium mb-2">
                    {cert.issuer} • {cert.date}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {cert.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

          {/* Optional: Add a note about your AutoCAD certificate from resume */}
        {/* <div className="mt-8 p-4 rounded-lg bg-muted/20 max-w-2xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> Also completed AutoCAD & SolidWorks training at NSIC Delhi (2022)
          </p>
        </div> */}

      </div>
    </section>
  );
};

export default Certificates;
