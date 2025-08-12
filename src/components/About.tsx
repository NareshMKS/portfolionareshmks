import React, { useEffect, useRef } from "react";
import { Download, MapPin, Calendar, Coffee } from "lucide-react";
import { motion } from "framer-motion";

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animateElements = entry.target.querySelectorAll(
              ".scroll-fade-in, .scroll-slide-in"
            );
            animateElements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate");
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

  return (
    <>
    <section
      ref={sectionRef}
      id="about"
      className="relative section overflow-hidden px-4 sm:px-6 md:px-8 py-12 md:py-20"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundSize: "200% 200%",
        }}
      />

      {/* Floating shapes */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-accent/20 rounded-full blur-3xl animate-bounce-gentle"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-in">
          <h2 className="heading-lg mb-4 text-2xl sm:text-3xl md:text-4xl">
            About Me
          </h2>
          <p className="text-body max-w-2xl mx-auto text-sm sm:text-base">
            Focused on delivering elegant solutions that transform ideas into
            reality
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 scroll-fade-in">
          {/* Left Column */}
          <div className="space-y-6">
            <h3 className="heading-md mb-4 text-xl sm:text-2xl">
              Hello! I'm Naresh MKS
            </h3>
            <p className="text-sm sm:text-base">
              As a dedicated full-stack developer with over 2 years of
              experience, I create digital experiences that seamlessly
              integrate innovative design with powerful, reliable functionality.
            </p>
            <p className="text-sm sm:text-base">
              I focus on developing scalable, high-performance web applications
              using advanced technologies such as React, Node.js, Express, and
              SQLite.
            </p>
            <p className="text-sm sm:text-base">
              Outside of coding, I enjoy exploring emerging technologies,
              contributing to open-source initiatives, and sharing insights with
              the developer community.
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-4 sm:mx-8 lg:mx-12">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 sm:py-6">
              <div className="text-center p-4 bg-surface-elevated rounded-xl">
                <div className="heading-lg text-primary text-2xl sm:text-3xl">
                  150+
                </div>
                <div className="text-muted text-sm sm:text-lg">
                  Projects Completed
                </div>
              </div>
              <div className="text-center p-4 bg-surface-elevated rounded-xl">
                <div className="heading-lg text-accent text-2xl sm:text-3xl">
                  2+
                </div>
                <div className="text-muted text-sm sm:text-lg">
                  Years Experience
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-text-secondary text-sm sm:text-base">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Hosur, TamilNadu</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-sm sm:text-base">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Available for new opportunities</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-sm sm:text-base">
                <Coffee className="w-5 h-5 text-primary" />
                <span>
                  Learning from setbacks to achieve greater success
                </span>
              </div>
            </div>

            {/* Download Resume Button */}
            <div className="pt-4 sm:pt-6">
              <a
                href="/Naresh_Resume.pdf"
                download
                className="btn-primary inline-flex items-center gap-2 group w-full sm:w-auto justify-center"
              >
                <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-normal" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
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

export default About;
