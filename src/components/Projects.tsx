import { ExternalLink, Github, Layers, BarChart3, Bot, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "IPO Management Platform",
    description: "Full-stack system for active/upcoming/closed IPO tracking with React.js frontend and REST APIs. Features role-based authentication (Admin/User) and document fetching (RHP/DRHP PDFs).",
    icon: Layers,
    tags: ["React.js", "Django REST", "PostgreSQL", "Authentication"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    iconColor: "text-cyan-500",
  },
  {
    title: "Super Bowl Analytics Platform",
    description: "Interactive dashboards with React + D3.js/Chart.js for analyzing viewership trends, halftime performance impact, and advertising metrics across multiple years.",
    icon: BarChart3,
    tags: ["React.js", "D3.js", "Chart.js", "Data Analytics"],
    gradient: "from-violet-500/20 to-purple-500/20",
    iconColor: "text-violet-500",
  },
  {
    title: "Gemini AI Clone",
    description: "Real-time generative AI chat application using Google Gemini API with clean React architecture and custom hooks for seamless conversation flow.",
    icon: Bot,
    tags: ["React.js", "Gemini API", "Custom Hooks", "Real-time"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-500",
  },
  {
    title: "Full-Stack Donation Portal",
    description: "Comprehensive donation tracking system with dashboards and secure payments. Achieved 25% faster API responses through optimization techniques.",
    icon: Heart,
    tags: ["Full-Stack", "Payments", "Dashboard", "API Optimization"],
    gradient: "from-rose-500/20 to-pink-500/20",
    iconColor: "text-rose-500",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="section-padding relative bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">WHAT I'VE BUILT</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group glass-card rounded-2xl overflow-hidden hover-lift"
              >
                {/* Gradient Header */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                      <project.icon className={`w-7 h-7 ${project.iconColor}`} />
                    </div>
                    <a
                      href="https://github.com/dronekumarsingh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>

                  <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com/dronekumarsingh" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
                View All Projects on GitHub
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
