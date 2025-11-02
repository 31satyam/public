import { Code2, Database, Globe, Sparkles, Server, Container, Cpu, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

// const skills = [
//   {
//     icon: Code2,
//     title: "Frontend Development",
//     description: "React, TypeScript, Tailwind CSS, Next.js",
//   },
//   {
//     icon: Database,
//     title: "Backend Development",
//     description: "Node.js, Python, PostgreSQL, MongoDB",
//   },
//   {
//     icon: Globe,
//     title: "Full Stack",
//     description: "REST APIs, GraphQL, Microservices",
//   },
//   {
//     icon: Sparkles,
//     title: "Modern Tools",
//     description: "Git, Docker, AWS, CI/CD",
//   },
// ];

const skills = [
  {
    icon: Server,
    title: "Scalable Backend Systems",
    description: "Django, FastAPI, Flask, RESTful APIs, WebSockets, Celery",
  },
  {
    icon: Database,
    title: "Data Management & Optimization",
    description: "PostgreSQL, MySQL, Redis, Query Optimization, SQLAlchemy",
  },
  {
    icon: Container,
    title: "DevOps & Cloud Deployment",
    description: "Docker, Docker Compose, CI/CD, Nginx, API Gateway, Git",
  },
  {
    icon: Cpu,
    title: "System Design & Security",
    description: "Microservices, Monolithic, JWT, OAuth2, RBAC, AES/RSA Encryption",
  },
];


const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-7xl mx-auto">
            Backend Developer with 1+ years of hands-on experience in building scalable, production-ready systems using Django, FastAPI, and PostgreSQL. Specialized in API design, real-time communication
(WebSocket, Celery), and secure payment gateway integration. API architecture, OOP principles, and deployment automation with Docker, Docker Compose and Git.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card
                key={index}
                className="group p-6 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-105 hover:shadow-glow transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 p-3 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 w-fit">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {skill.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
