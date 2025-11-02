import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Travel Booking Platform",
    description:
      "B2B travel booking system with flight and hotel reservations, AES-encrypted payment handling, commission engine, and wallet/credit management.",
    tech: ["Django", "DRF", "MySQL", "AES Encryption", "JWT"],
    // github: "#",
    // demo: "#",
  },
  {
    title: "Secure Payment Gateway & Real-Time Chat System",
    description:
      "Implemented a secure banking payment gateway using RSA-256 and AES encryption, along with an API proxy system in FastAPI to bridge IPv4 servers with IPv6-only bank servers. Additionally, integrated real-time chat support using WebSocket for instant communication between clients and admins.",
    tech: ["Python", "Django", "FastAPI", "RSA/AES", "WebSocket", "API Gateway"],
    // github: "#",
    // demo: "#",
  },
  {
    title: "Real-Time CRM & Messaging System",
    description:
      "CRM platform with real-time WebSocket-based customer support, JWT auth, complaint workflow automation, and Firebase Cloud Messaging.",
    tech: ["FastAPI", "PostgreSQL", "Redis", "WebSocket", "Celery"],
    // github: "#",
    // demo: "#",
  },
  {
    title: "User Analytics & Tracking System",
    description:
      "Developed analytics APIs to track user engagement, in-app events, and gameplay metrics similar to AppsFlyer using Python scripts and backend services.",
    tech: ["Python", "FastAPI", "REST API", "PostgreSQL"],
    // github: "#",
    // demo: "#",
  },
  {
    title: "Fraud Prevention CRM with Dynamic Provider Routing",
    description:
      "Developed a CRM system with user-based routing and admin-controlled provider prioritization. Admins can adjust provider hierarchy and pricing from the UI, dynamically routing users to the best provider based on cost and service availability.",
    tech: ["FastAPI", "Django", "PostgreSQL", "User Routing", "Admin Panel"],
    // github: "#",
    // demo: "#",
  },
  {
    title: "Algorithmic Trading Bot",
    description:
      "Python-based automated trading bot using Alpaca API. Uses RSI, Stochastic Oscillator, and trend analysis to make real-time buy/sell decisions with stop-loss, take-profit, and fully automated order execution.",
    tech: ["Python", "Alpaca API", "Trading Algorithms", "RSI", "Stochastic"],
    github: "https://github.com/31satyam/tradingbot",
    // demo: "#",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Some of my recent work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-[1.02] hover:shadow-glow transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6">
                {/* Project gradient header */}
                <div className="h-40 mb-6 rounded-lg bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/10 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="text-6xl opacity-20 group-hover:scale-110 transition-transform duration-300">
                    {index === 0 ? "🛍️" : index === 1 ? "✅" : index === 2 ? "🤖" : "📊"}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-xl mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full border border-primary/30 bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.github && (
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-border/50 bg-background/50 hover:bg-card"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  {/* <Button
                    size="sm"
                    className="bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all"
                    asChild
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button> */}
                </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
