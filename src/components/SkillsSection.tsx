import {
  Code,
  Brain,
  Globe,
  Cog,
  Database,
  Wrench,
  Layers
} from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: ["C", "C++", "Python", "Java", "JavaScript", "SQL", "HTML", "Tailwind CSS"],
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Frameworks/Libraries",
    icon: Layers,
    skills: ["React", "Node.js", "FastAPI", "Streamlit", "Pandas", "NumPy", "Mongoose"],
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Firebase", "Supabase"],
    color: "from-green-500 to-emerald-400",
  },
  {
    title: "Technologies",
    icon: Globe,
    skills: ["MERN Stack", "REST APIs", "Nginx", "n8n", "n8n Automations"],
    color: "from-orange-500 to-yellow-400",
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Postman", "Power BI", "Excel", "WordPress", "Shopify"],
    color: "from-indigo-500 to-violet-400",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">WHAT I BRING TO THE TABLE</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            My <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="glass-card p-6 rounded-2xl hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="text-white" size={24} />
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-semibold mb-4">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-secondary/50 text-muted-foreground text-sm rounded-lg hover:bg-primary/20 hover:text-primary transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
