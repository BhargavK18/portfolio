import { Briefcase, CheckCircle } from "lucide-react";

const experiences = [
  {
    title: "Web Developer",
    company: "Nonu Care",
    period: "August 2024 – March 2025",
    current: false,
    responsibilities: [
      "Developed and maintained scalable web solutions.",
      "Collaborated with cross-functional teams to deliver high-quality software.",
      "Implemented responsive user interfaces and optimized performance.",
    ],
  },
  {
    title: "Freelance Project",
    company: "EasySevas",
    period: "January 2026",
    current: false,
    responsibilities: [
      "Developed a comprehensive government service aggregation platform.",
      "Built role-based admin dashboards and status tracking systems.",
      "Designed user-friendly application forms for various services.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">WHERE I'VE WORKED</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-2xl relative overflow-hidden"
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-blue-500" />

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-display text-xl font-semibold">
                      {exp.title}
                    </h3>
                    {exp.current && (
                      <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-muted-foreground text-sm">{exp.period}</p>
                </div>
              </div>

              <div className="space-y-3 pl-16">
                {exp.responsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={16} />
                    <p className="text-muted-foreground">{resp}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
