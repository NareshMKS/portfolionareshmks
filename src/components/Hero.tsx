import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="section bg-gradient-to-r from-primary/5 to-accent/5 px-4 sm:px-6 md:px-8 pt-28 md:pt-32 pb-12 md:pb-20"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <motion.div
            className="space-y-5 text-center lg:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Hi, I’m Naresh MKS <br />
              <span className="text-primary">Full Stack Developer</span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg text-body max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              I design and develop scalable, user-centric web applications by
              seamlessly integrating modern front-end and back-end technologies.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <a
                href="#projects"
                className="btn-primary inline-flex items-center justify-center gap-2 group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative mt-6 lg:mt-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          >
            <div className="w-[80%] max-w-[500px] aspect-square rounded-3xl bg-gradient-primary shadow-premium">
              <div className="w-full h-full rounded-2xl bg-surface-elevated flex items-center justify-center overflow-hidden">
                <div className="w-[95%] h-[95%] rounded-xl bg-gradient-to-br from-text-muted/10 to-text-muted/5 flex items-center justify-center backdrop-blur-sm overflow-hidden">
                  <img
                    src="profile.jpg"
                    alt="Naresh MKS"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-12 sm:w-20 h-12 sm:h-20 bg-gradient-to-r from-accent/30 to-primary/30 rounded-full blur-3xl animate-float" />
            <div className="absolute -bottom-4 -left-4 w-16 sm:w-28 h-16 sm:h-28 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-3xl animate-bounce-gentle" />
            <div className="absolute top-1/4 -right-3 sm:-right-6 w-2 sm:w-3 h-2 sm:h-3 bg-accent rounded-full animate-pulse" />
            <div className="absolute bottom-1/4 -left-3 sm:-left-6 w-2 sm:w-3 h-2 sm:h-3 bg-primary rounded-full animate-glow" />
          </motion.div>

        </div>
      </section>

      {/* Animated separator line with glow and shimmer */}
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

export default Hero;
