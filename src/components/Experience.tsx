// import { Briefcase } from "lucide-react";

// const experiences = [
//   {
//     role: "Associate Software Developer",
//     company: "CSG Technosol Pvt. Ltd.",
//     period: "Sept 2024 - Present",
//     // description: "Leading development of scalable web applications using React, Node.js, and cloud technologies.",  
//     description: "Architected and led the development of scalable backend systems using Python, FastAPI, and PostgreSQL. Spearheaded the adoption of Docker and Kong API Gateway, which reduced setup time by 60% and streamlined deployment pipelines to enable daily releases. Owned the design of secure, high-performance RESTful APIs and implemented JWT-based authentication with RBAC to enhance application security.",
//   },
//   {
//     role: "Software Developer Intern",
//     company: "CSG Technosol Pvt. Ltd.",
//     period: "Jun 2020 - Sept 2022",
//     // description: "Built and maintained multiple client projects using modern JavaScript frameworks and APIs.",
//     description: "Designed and developed end-to-end backend systems using Python, FastAPI, and SQLAlchemy. Gained hands-on experience with both monolithic and microservices architectures. Successfully containerized services with Docker, reducing environment setup time by 60%, and contributed to API management and security by integrating Kong API Gateway and implementing JWT authentication.",
//   },
//   {
//     role: "Software Development Engineer-1 Intern",
//     company: "Savatarr Technologies Pvt. Ltd.",
//     period: "Sept 2024 - Nov 2024",
//     // description: "Developed responsive websites and interactive user interfaces for various clients.",
//     description: "Developed and maintained clean, scalable codebases using FastAPI and Flask. Integrated RESTful APIs for seamless data exchange and conducted rigorous debugging to ensure high-quality, reliable applications. Managed version control with Git and GitHub, promoting collaboration and streamlining the development workflow.",
//   },
// ];

// const Experience = () => {
//   return (
//     <section id="experience" className="py-20 relative">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16 animate-fade-in">
//           <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//             Experience
//           </h2>
//           <p className="text-muted-foreground text-lg">
//             My professional journey
//           </p>
//         </div>

//         <div className="max-w-3xl mx-auto relative">
//           {/* Timeline line */}
//           <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

//           <div className="space-y-12">
//             {experiences.map((exp, index) => (
//               <div
//                 key={index}
//                 className="relative animate-fade-in-up"
//                 style={{ animationDelay: `${index * 150}ms` }}
//               >
//                 <div className="flex items-start gap-6 md:gap-8">
//                   {/* Timeline dot */}
//                   <div className="relative flex-shrink-0 w-16 md:w-auto md:flex-1 md:text-right">
//                     <div className="absolute left-5 md:left-auto md:right-[-2.5rem] top-2 w-5 h-5 rounded-full bg-gradient-to-r from-primary to-secondary animate-glow" />
//                     <span className="hidden md:inline-block text-muted-foreground font-medium">
//                       {exp.period}
//                     </span>
//                   </div>

//                   {/* Content */}
//                   <div className="flex-1 group">
//                     <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-[1.02] transition-all duration-300">
//                       <div className="flex items-start gap-3 mb-3">
//                         <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
//                           <Briefcase className="h-5 w-5 text-primary" />
//                         </div>
//                         <div className="flex-1">
//                           <h3 className="font-display font-semibold text-lg group-hover:text-primary transition-colors">
//                             {exp.role}
//                           </h3>
//                           <p className="text-secondary font-medium">{exp.company}</p>
//                           <p className="md:hidden text-sm text-muted-foreground mt-1">{exp.period}</p>
//                         </div>
//                       </div>
//                       <p className="text-muted-foreground">{exp.description}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;

import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Associate Python Developer",
    company: "CSG Technosol Pvt. Ltd.",
    period: "January 2025 – Present",
    description: (
      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
        <li>Engineered and deployed<strong> 3 full-scale backend systems from scratch and 1 is existing project</strong>,handled end-to-end API development and database design.</li>
        <li><strong>Travel Booking System : </strong>Developed comprehensive B2B travel booking platform using Django REST Framework with <strong> secure payment processing, commission management, </strong> and <strong>role-based access control.</strong></li>
        <li><strong>Payment Gateway Integration: </strong>Specialized in secure banking payment gateway integration with RSA-256 encryption and AES-CBC encryption achieving to <strong>optimized 500+ lines of code into a concise 200-line secure module.</strong></li>
        <li><strong>CRM System: </strong> Built real-time <strong>customer support platform </strong>using <strong> FastAPI</strong> and <strong> PostgreSQL,</strong> featuring WebSocket-based communication and automated workflow processing.</li>
      </ul>
    ),
  },
  {
    role: "Software Development Engineer-1",
    company: "Savatarr Technologies Pvt. Ltd.",
    period: "September 2024 – January 2025",
    description: (
      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
        <li>Developed APIs focused on mobile app tracking and user analytics similar to AppsFlyer platforms</li>
        <li>Created Python scripts for user activity tracking, event analysis, and game user engagement metrics across multiple levels</li>
      </ul>
    ),
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Experience
          </h2>
          <p className="text-muted-foreground text-lg">
            My professional journey
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start gap-6 md:gap-8">
                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0 w-16 md:w-auto md:flex-1 md:text-right">
                    <div className="absolute left-5 md:left-auto md:right-[-2.5rem] top-2 w-5 h-5 rounded-full bg-gradient-to-r from-primary to-secondary animate-glow" />
                    <span className="hidden md:inline-block text-muted-foreground font-medium">
                      {exp.period}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 group">
                    <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:scale-[1.02] transition-all duration-300">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                          <Briefcase className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display font-semibold text-lg group-hover:text-primary transition-colors">
                            {exp.role}
                          </h3>
                          <p className="text-secondary font-medium">{exp.company}</p>
                          <p className="md:hidden text-sm text-muted-foreground mt-1">{exp.period}</p>
                        </div>
                      </div>
                      {/* This will now render the bullet points */}
                      {exp.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;