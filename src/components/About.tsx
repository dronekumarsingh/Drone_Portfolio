import { Code2, Rocket, Target, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "End-to-end development from frontend to backend",
  },
  {
    icon: Rocket,
    title: "Scalable Systems",
    description: "Building applications that grow with your needs",
  },
  {
    icon: Target,
    title: "Problem Solver",
    description: "Competitive programming & algorithmic thinking",
  },
  {
    icon: Zap,
    title: "Fast Learner",
    description: "Continuously exploring new technologies",
  },
];

export const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">GET TO KNOW ME</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Final-year B.Tech Computer Science student at KL University with hands-on experience in{" "}
                <span className="text-foreground font-medium">full-stack development</span>,{" "}
                <span className="text-foreground font-medium">scalable backend systems</span>,{" "}
                <span className="text-foreground font-medium">REST APIs</span>, and{" "}
                <span className="text-foreground font-medium">data-driven applications</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I've worked as an SDE Intern building production-grade web platforms, admin dashboards, 
                and secure API ecosystems. Passionate about clean architecture, performance optimization, 
                and exploring emerging technologies.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me solving algorithmic challenges on competitive programming 
                platforms, pushing my problem-solving skills to new heights.
              </p>
              
              <div className="pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card rounded-xl p-4 text-center hover-lift">
                    <p className="text-3xl font-bold text-gradient">8.3</p>
                    <p className="text-sm text-muted-foreground">CGPA</p>
                  </div>
                  <div className="glass-card rounded-xl p-4 text-center hover-lift">
                    <p className="text-3xl font-bold text-gradient">4+</p>
                    <p className="text-sm text-muted-foreground">Projects</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Highlight Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="glass-card rounded-xl p-6 hover-lift group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
