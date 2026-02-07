import { CheckCircle2 } from "lucide-react";

const strengths = [
  "Analytical thinking",
  "Attention to detail",
  "Team collaboration",
  "Quick learner",
  "Strong communication",
  "Problem solving",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">GET TO KNOW ME</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <div className="space-y-6">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="font-display text-2xl font-semibold mb-4">
                Who I Am
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a B.Tech student in Computer Science (AI & ML) at Ace Engineering
                College, Ghatkesar (2022–2026) with a current
                CGPA of 7.2. My passion lies at the intersection of artificial
                intelligence, software development, and automation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I focus on building AI systems, backend pipelines, automation
                workflows, and intelligent applications that solve real-world
                problems. I believe in writing clean, efficient code and
                continuously learning new technologies to stay ahead in this
                rapidly evolving field.
              </p>
            </div>
          </div>

          {/* Strengths */}
          <div className="space-y-6">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="font-display text-2xl font-semibold mb-6">
                Key Strengths
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {strengths.map((strength) => (
                  <div
                    key={strength}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "7.2", label: "CGPA" },
                { value: "9+", label: "Projects" },
                { value: "1+", label: "Internship" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-4 rounded-xl text-center"
                >
                  <p className="font-display text-3xl font-bold gradient-text">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
