import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "./1694923961719.jpeg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-10"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-30 animate-glow" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
              <img
                src={profilePhoto}
                alt="Shasapu Diwakar Naidu"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-card px-4 py-2 rounded-full">
              <span className="text-primary text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Available for opportunities
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-primary font-medium tracking-wide uppercase text-sm">
                  Welcome to my portfolio
                </p>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
                  Hi, I'm{" "}
                  <span className="gradient-text">Sai Bhagav Chlemati</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                  AI & ML Engineer | Full-Stack Developer | Automation Enthusiast
                </p>
              </div>

              <p className="text-muted-foreground text-lg max-w-xl mx-auto lg:mx-0">
                Detail-oriented Computer Science (AI & ML) student passionate about
                building intelligent systems, automation workflows, and scalable
                systems.
              </p>

              {/* Quick highlights */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {["AI/ML Developer", "Workflow Automation", "Full-Stack Developer"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="glass-card px-4 py-2 rounded-full text-sm text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Button variant="hero" size="lg" asChild>
                  <a href="#projects">
                    View Projects
                    <ArrowDown className="ml-1" size={18} />
                  </a>
                </Button>
                <Button variant="neon" size="lg" asChild>
                  <a href="#contact">Contact Me</a>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <a href="/resume.pdf" download>
                    <Download size={18} />
                    Resume
                  </a>
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="https://www.linkedin.com/in/bhargav-chlemati-683054259/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-3 rounded-full hover:bg-primary/20 transition-colors"
                >
                  <Linkedin size={20} className="text-primary" />
                </a>
                <a
                  href="https://github.com/BhargavK18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-3 rounded-full hover:bg-primary/20 transition-colors"
                >
                  <Github size={20} className="text-primary" />
                </a>
                <a
                  href="mailto:saibhargav1824@gmail.com"
                  className="glass-card p-3 rounded-full hover:bg-primary/20 transition-colors"
                >
                  <Mail size={20} className="text-primary" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown size={20} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
