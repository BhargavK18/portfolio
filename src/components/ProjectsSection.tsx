import { ExternalLink, Github, Brain, FileText, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "KriyaAI",
    description: "Advanced AI platform leveraging generative models for creative workflows.",
    icon: Brain,
    tags: ["AI", "Generative AI", "Full Stack"],
    features: [
      "Generative AI integration",
      "Seamless creative workflows",
      "Real-time processing",
    ],
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "RL Based Smart Scaling Agent",
    description: "Reinforcement Learning system for optimized resource scaling and management.",
    icon: Brain,
    tags: ["Reinforcement Learning", "Cloud", "Optimization"],
    features: [
      "Autonomous scaling decisions",
      "Resource optimization algorithms",
      "Live performance monitoring",
    ],
    gradient: "from-purple-500 to-pink-600",
  },
  {
    title: "Doctor Automation",
    description: "Automated utilities to streamline healthcare documentation and administrative tasks.",
    icon: FileText,
    tags: ["Automation", "Healthcare", "Efficiency"],
    features: [
      "Automated documentation",
      "Administrative workflow streamlining",
      "Error reduction systems",
    ],
    gradient: "from-green-500 to-emerald-600",
  },
  {
    title: "EasySevas",
    description: "Comprehensive government service aggregation platform streamlining citizen applications.",
    icon: Globe,
    tags: ["MERN Stack", "Government Services", "Automation"],
    features: [
      "Streamlined application process",
      "Role-based admin dashboards",
      "Automated status tracking",
    ],
    gradient: "from-orange-500 to-red-600",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">MY RECENT WORK</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass-card rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-300"
            >
              {/* Project header */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} p-6 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <project.icon className="text-white/90 relative z-10" size={64} />

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-20 h-20 border border-white/20 rounded-full" />
                <div className="absolute bottom-4 left-4 w-12 h-12 border border-white/20 rounded-full" />
              </div>

              {/* Project content */}
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="text-muted-foreground text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Github size={16} />
                    Code
                  </Button>
                  <Button variant="hero" size="sm" className="flex-1">
                    <ExternalLink size={16} />
                    Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="glass-card p-6 rounded-2xl text-center">
            <h3 className="font-display text-xl font-semibold mb-4">
              Certifications & Achievements
            </h3>
            <div className="space-y-4">
              {[
                "MeePro Level 10 Certified",
                "Microsoft Certified Data Analyst",
                "Amazon ML Internship Certificate",
                "Contributor to Hackpreneur 2025 (Entrepreneurship Cell – HR Support)"
              ].map((cert, index) => (
                <div key={index} className="flex items-center justify-center gap-3 text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <p>{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
