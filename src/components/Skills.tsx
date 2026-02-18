const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "JavaScript", "C", "SQL", "HTML", "CSS", "Python"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "Frameworks",
    skills: ["React", "Node.js", ".NET"],
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Databases & Tools",
    skills: ["MongoDB", "PostgreSQL", "Git", "GitHub", "IntelliJ", "VS Code"],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Soft Skills",
    skills: ["Teamwork", "Leadership", "Time Management", "Creativity"],
    gradient: "from-amber-500 to-orange-500",
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="section-padding relative bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">WHAT I WORK WITH</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              Skills & <span className="text-gradient">Technologies</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className="glass-card rounded-2xl p-6 hover-lift"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${category.gradient}`} />
                  <h3 className="text-xl font-heading font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="skill-badge"
                      style={{ animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
