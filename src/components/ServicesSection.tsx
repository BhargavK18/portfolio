import { 
  Brain, 
  Workflow, 
  Globe, 
  Bot, 
  Bug 
} from "lucide-react";

const services = [
  {
    title: "AI/ML Model Development",
    description: "Building intelligent models for classification, NLP, and computer vision tasks.",
    icon: Brain,
  },
  {
    title: "Workflow Automation",
    description: "Creating backend pipelines and automated workflows to streamline processes.",
    icon: Workflow,
  },
  {
    title: "Full-Stack Web Development",
    description: "Developing responsive, scalable web applications with modern frameworks.",
    icon: Globe,
  },
  {
    title: "AI Agent & Prompt Engineering",
    description: "Designing AI agents and crafting effective prompts for optimal AI outputs.",
    icon: Bot,
  },
  {
    title: "Application Testing & Debugging",
    description: "Testing modules and debugging applications for reliable performance.",
    icon: Bug,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">WHAT I CAN DO FOR YOU</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            My <span className="gradient-text">Services</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`glass-card p-6 rounded-2xl hover:border-primary/30 transition-all duration-300 group ${
                index === 4 ? "lg:col-start-2" : ""
              }`}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
