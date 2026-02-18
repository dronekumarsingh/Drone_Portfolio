import { Trophy, Code, Target, TrendingUp, ExternalLink } from "lucide-react";

const platforms = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/dronekumar_singh/",
    icon: Code,
    color: "from-amber-500 to-orange-500",
    stats: [
      { label: "Profile", value: "Active" },
      { label: "Focus", value: "DSA" },
    ],
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/Dronekumar_singh",
    icon: TrendingUp,
    color: "from-blue-500 to-cyan-500",
    stats: [
      { label: "Profile", value: "Active" },
      { label: "Focus", value: "Competitive" },
    ],
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/klu_2200033082",
    icon: Target,
    color: "from-emerald-500 to-teal-500",
    stats: [
      { label: "Profile", value: "Active" },
      { label: "Focus", value: "Contests" },
    ],
  },
];

const focusAreas = [
  "Dynamic Programming",
  "Graph Algorithms",
  "Greedy Algorithms",
  "Data Structures",
  "Binary Search",
  "Tree Algorithms",
  "Number Theory",
  "Implementation",
];

export const Competitive = () => {
  return (
    <section id="competitive" className="section-padding relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">PROBLEM SOLVING</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
              Competitive <span className="text-gradient">Programming</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Consistently improving problem-solving skills through daily coding and algorithmic challenges.
            </p>
          </div>

          {/* Platform Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card rounded-2xl p-6 hover-lift"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center mb-4`}>
                  <platform.icon className="w-7 h-7 text-white" />
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">
                    {platform.name}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {platform.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-lg font-bold text-gradient">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </a>
            ))}
          </div>

          {/* Focus Areas */}
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">Areas of Focus</h3>
                <p className="text-sm text-muted-foreground">Topics I frequently practice</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all cursor-default"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
