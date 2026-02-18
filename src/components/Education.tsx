import { GraduationCap, Calendar, BookOpen } from "lucide-react";

const courses = [
  "Operating Systems",
  "Data Structures",
  "Analysis Of Algorithms",
  "Blockchain",
  "Networking",
  "Databases",
  "Artificial Intelligence",
];

export const Education = () => {
  return (
    <section id="education" className="section-padding relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">ACADEMIC BACKGROUND</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              <span className="text-gradient">Education</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="glass-card rounded-2xl p-6 md:p-10 hover-lift">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-10 h-10 text-primary" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-1">K L University</h3>
                    <p className="text-primary font-medium">Bachelor of Technology - Computer Science and Engineering</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 md:mt-0">
                    <div className="glass-card px-4 py-2 rounded-lg">
                      <p className="text-2xl font-bold text-gradient">8.3</p>
                      <p className="text-xs text-muted-foreground">CGPA</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">August 2022 - 2026</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <h4 className="font-heading font-semibold">Key Courses</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {courses.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1.5 text-sm rounded-full bg-secondary text-secondary-foreground"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
