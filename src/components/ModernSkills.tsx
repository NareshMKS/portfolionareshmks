import React, { useEffect, useRef, useState } from 'react';
import { 
  Code, Server, Database, Palette, Globe, Layers, Terminal, Zap, Box, Monitor
} from 'lucide-react';
import { motion } from "framer-motion";

const ModernSkills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [highlightedStat, setHighlightedStat] = useState<string | null>(null);

  const handleStatTap = (stat: string) => {
    setHighlightedStat((prev) => (prev === stat ? null : stat));
  };

  const skills = [
    {
      category: "Frontend",
      icon: Globe,
      gradient: "from-pink-500 to-yellow-500 sm:from-accent sm:to-accent-light",
      skills: [
        { name: "HTML5", icon: Code, level: "Expert" },
        { name: "CSS3", icon: Palette, level: "Expert" },
        { name: "JavaScript", icon: Zap, level: "Advanced" },
        { name: "React", icon: Layers, level: "Expert" },
        { name: "TailwindCSS", icon: Palette, level: "Intermediate" },
        { name: "Bootstrap", icon: Box, level: "Expert" }
      ]
    },
    {
      category: "Backend",
      icon: Server,
      gradient: "from-green-500 to-teal-500 sm:from-primary sm:to-primary-light",
      skills: [
        { name: "Node.js", icon: Server, level: "Expert" },
        { name: "Express.js", icon: Server, level: "Advanced" },
        { name: "REST APIs", icon: Layers, level: "Expert" },
        { name: "Python", icon: Code, level: "Advanced" },
        { name: "C++", icon: Code, level: "Intermediate" },
        { name: "Java", icon: Code, level: "Intermediate" }
      ]
    },
    {
      category: "Database",
      icon: Database,
      gradient: "from-indigo-500 to-purple-500 sm:from-purple-500 sm:to-pink-500",
      skills: [
        { name: "MySQL", icon: Database, level: "Advanced" },
        { name: "SQLite", icon: Database, level: "Expert" }
      ]
    },
    {
      category: "Tools",
      icon: Terminal,
      gradient: "from-orange-500 to-red-500 sm:from-green-500 sm:to-teal-500",
      skills: [
        { name: "Git", icon: Code, level: "Intermediate" },
        { name: "GitHub", icon: Globe, level: "Intermediate" },
        { name: "VS Code", icon: Monitor, level: "Expert" },
        { name: "Microsoft Office", icon: Box, level: "Advanced" }
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animateElements = entry.target.querySelectorAll('.scroll-fade-in, .skill-card');
            animateElements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'text-accent';
      case 'Advanced': return 'text-primary';
      case 'Intermediate': return 'text-warning';
      default: return 'text-text-muted';
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'Expert': return 'bg-accent/10 text-accent border-accent/20';
      case 'Advanced': return 'bg-primary/10 text-primary border-primary/20';
      case 'Intermediate': return 'bg-warning/10 text-warning border-warning/20';
      default: return 'bg-text-muted/10 text-text-muted border-text-muted/20';
    }
  };

  return (
    <>
    <section ref={sectionRef} id="skills" className="section relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundSize: "200% 200%",
          zIndex: 0,
        }}
      />

      {/* Floating shapes */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-0 w-56 h-56 bg-accent/20 rounded-full blur-3xl animate-bounce-gentle" />

      <motion.div
        className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-20 scroll-fade-in"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
            <div className="p-2 sm:p-3 bg-gradient-to-r from-red-500 to-yellow-500 sm:from-primary sm:to-accent rounded-xl">
              <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h2 className="heading-md sm:heading-lg">Skills & Expertise</h2>
          </div>
          <p className="text-body max-w-2xl mx-auto text-base sm:text-lg">
            A powerful set of modern technologies and tools shaping my development journey
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              className="skill-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: categoryIndex * 0.2, duration: 0.6, ease: "easeOut" }}
            >
              <div
                tabIndex={0}
                className="card-glass p-5 sm:p-8 group hover:scale-105 focus:scale-105 active:scale-105 transition-all duration-500"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between mb-5 sm:mb-8">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={`p-3 sm:p-4 bg-gradient-to-r ${category.gradient} rounded-2xl shadow-lg group-hover:scale-110 group-focus:scale-110 group-active:scale-110 transition-transform duration-300`}
                    >
                      <category.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:heading-sm mb-1">{category.category}</h3>
                      <p className="text-sm sm:text-base text-text-muted">{category.skills.length} Technologies</p>
                    </div>
                  </div>
                  <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      tabIndex={0}
                      className={`group/skill p-3 sm:p-4 rounded-xl bg-surface/50 
                        hover:bg-surface focus:bg-surface active:bg-surface
                        transition-all duration-300 border border-border-light/50
                        hover:border-border-light focus:border-border-light active:border-border-light
                        hover:shadow-lg focus:shadow-lg active:shadow-lg`}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: (categoryIndex * category.skills.length + skillIndex) * 0.1, duration: 0.5 }}
                    >
                      <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                        <skill.icon
                          className={`w-4 h-4 sm:w-5 sm:h-5 ${getLevelColor(skill.level)}
                          group-hover/skill:scale-110 group-focus/skill:scale-110 group-active/skill:scale-110
                          transition-transform duration-200`}
                        />
                        <span
                          className={`font-medium text-sm sm:text-base text-text-primary 
                          group-hover/skill:text-primary group-focus/skill:text-primary group-active/skill:text-primary
                          transition-colors duration-200`}
                        >
                          {skill.name}
                        </span>
                      </div>
                      <span
                        className={`inline-block px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-medium border ${getLevelBadge(skill.level)} transition-all duration-200`}
                      >
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Continuous Learning */}
        <motion.div
          className="scroll-fade-in"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: skills.length * 0.2, duration: 0.6, ease: "easeOut" }}
        >
          <div className="card-premium p-6 sm:p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 opacity-50" />
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="p-3 sm:p-4 bg-gradient-to-r from-purple-500 to-pink-500 sm:from-primary sm:to-accent rounded-2xl shadow-lg animate-glow">
                  <Terminal className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <h3 className="text-lg sm:heading-md">Continuous Learning</h3>
              </div>
              <p className="text-body mb-6 sm:mb-8 max-w-2xl mx-auto text-base sm:text-lg">
                Technology evolves rapidly, and I’m dedicated to staying ahead by continuously exploring and mastering new tools and frameworks.
              </p>           

              {/* Learning Technologies */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6 sm:mb-8">
                {['TypeScript', 'Next.js', 'MongoDB', 'C', 'Bash'].map((tech, index) => (
                  <div
                    key={tech}
                    tabIndex={0}
                    className="px-4 py-2 sm:px-6 sm:py-3 bg-surface-elevated/60 backdrop-blur-sm rounded-full border border-border-light/50
                      hover:border-primary/50 focus:border-primary/50 active:border-primary/50
                      hover:bg-surface-elevated/80 focus:bg-surface-elevated/80 active:bg-surface-elevated/80
                      transition-all duration-300 group cursor-default"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-sm sm:text-base text-text-secondary group-hover:text-primary group-focus:text-primary group-active:text-primary transition-colors duration-300 font-medium">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
                <div className="text-center">
                  <div
                    onClick={() => handleStatTap('tech')}
                    className={`text-base sm:heading-sm mb-1 transition-colors duration-300 cursor-pointer
                      ${highlightedStat === 'tech' ? 'text-yellow-500 sm:text-accent' : 'text-accent sm:text-primary'}`}
                  >
                    20+
                  </div>
                  <div className="text-xs sm:text-sm text-text-muted">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-base sm:heading-sm text-green-500 sm:text-accent mb-1">2+</div>
                  <div className="text-xs sm:text-sm text-text-muted">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-base sm:heading-sm text-purple-500 sm:text-primary mb-1">∞</div>
                  <div className="text-xs sm:text-sm text-text-muted">Learning</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
    <div className="w-full overflow-hidden leading-none">
  <svg
    className="block w-full h-10 md:h-7"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    viewBox="0 0 1440 50"
  >
    <defs>
      <linearGradient id="gradBlueTheme" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(231, 48%, 48%)" stopOpacity="0.15" />
        <stop offset="100%" stopColor="hsl(197, 92%, 61%)" stopOpacity="0.15" />
      </linearGradient>

      <linearGradient id="gradBlueThemeAccent" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(231, 48%, 48%)" stopOpacity="0.3" />
        <stop offset="100%" stopColor="hsl(197, 92%, 61%)" stopOpacity="0.3" />
      </linearGradient>

      <style>{`
        .wavePath {
          animation: waveMove 8s ease-in-out infinite;
        }

        @keyframes waveMove {
          0% { transform: translateX(0); }
          50% { transform: translateX(-10px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </defs>

    <path
      className="wavePath"
      fill="url(#gradBlueTheme)"
      d="M0,30 C360,5 1080,45 1440,30 L1440,0 L0,0 Z"
      style={{ transformOrigin: "center bottom" }}
    />
    <path
      className="wavePath"
      fill="url(#gradBlueThemeAccent)"
      d="M0,35 C360,10 1080,50 1440,35 L1440,0 L0,0 Z"
      style={{ transformOrigin: "center bottom", animationDelay: "4s" }}
    />
  </svg>
</div>

    </>
  );
};

export default ModernSkills;
