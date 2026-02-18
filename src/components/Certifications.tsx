import { Award, Cloud, Bot, Workflow } from "lucide-react";

const certifications = [
  {
    title: "Salesforce AI Associate",
    issuer: "Salesforce",
    icon: Bot,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Multi-Cloud Network Associate",
    issuer: "Aviatrix",
    icon: Cloud,
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "Certified Essentials Automation Developer",
    issuer: "Automation Anywhere",
    icon: Workflow,
    color: "from-orange-500 to-amber-500",
  },
];

export const Certifications = () => {
  return (
    <section id="certifications" className="section-padding relative bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">CREDENTIALS</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              <span className="text-gradient">Certifications</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={cert.title}
                className="glass-card rounded-2xl p-6 text-center hover-lift group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <cert.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading font-bold mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
