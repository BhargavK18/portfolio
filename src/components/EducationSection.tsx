import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Tech",
    institution: "Ace Engineering College",
    location: "Ghatkesar",
    period: "2022 – 2026",
    current: true,
  },
  {
    degree: "Intermediate",
    institution: "Sri Chaitanya Junior College",
    location: "Hyderabad",
    period: "2020 – 2022",
    current: false,
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">MY ACADEMIC JOURNEY</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            {/* Timeline items */}
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative pl-20 group"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-6 w-5 h-5 rounded-full border-4 ${edu.current
                      ? "bg-primary border-primary/50 animate-glow"
                      : "bg-secondary border-primary/30"
                    }`} />

                  {/* Content card */}
                  <div className="glass-card p-6 rounded-2xl group-hover:border-primary/30 transition-all duration-300">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <GraduationCap className="text-primary" size={20} />
                          {edu.current && (
                            <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-semibold mb-1">
                          {edu.degree}
                        </h3>
                        <p className="text-muted-foreground">
                          {edu.institution}, {edu.location}
                        </p>
                      </div>
                      <span className="text-primary font-medium text-sm bg-primary/10 px-3 py-1 rounded-full">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
