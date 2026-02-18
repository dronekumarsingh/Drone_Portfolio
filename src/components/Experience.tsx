import { Building2, Calendar, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    company: "Bluestocks Fintech",
    role: "Software Development Engineer (Intern)",
    duration: "Jun 2025 – Jul 2025",
    highlights: [
      "Built complete IPO Management Web Portal modules with listings, filters & detail pages",
      "Developed secure REST APIs using Django REST Framework",
      "Designed admin dashboard with CRUD, authentication, file uploads (RHP/DRHP PDFs)",
      "Performed thorough API testing with Postman ensuring high reliability",
      "Followed Git-based workflows for version control and collaborative development",
      "Ensured production-grade security and quality checks for data protection",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">WHERE I'VE WORKED</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative pl-8 md:pl-0 pb-12 ${
                  index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:text-left"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 md:-translate-x-1/2 z-10" />

                <div
                  className={`glass-card rounded-2xl p-6 md:p-8 hover-lift ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <div className={index % 2 === 0 ? "md:text-right" : ""}>
                      <h3 className="font-heading font-bold text-lg">{exp.company}</h3>
                      <p className="text-primary font-medium">{exp.role}</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-6 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Calendar className="w-4 h-4" />
                    {exp.duration}
                  </div>

                  <ul className={`space-y-3 ${index % 2 === 0 ? "md:text-left" : ""}`}>
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
