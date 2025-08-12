import React, { useEffect, useRef } from "react";
import { ExternalLink, Github, Monitor, Smartphone, Database } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "./Projects.css";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";


  const projectCategories = [
    {
      title: "Static Websites",
      icon: Monitor,
      description: "Beautiful, fast-loading static websites with modern design",
      projects: [
        {
          name: "Todolist Page",
          description: "Professional landing page for a tech startup with smooth animations.",
          tech: ["HTML5", "CSS3"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/todolistbg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Food Order Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/foodbg.png",
          demoUrl: "#",
          githubUrl: "#"
        },        
        {
          name: "Advanced Technologies Cover Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/arvrbg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "News Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/newsbg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Hotel Booking Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/hotelbg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Cricketer Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://wallpapers.com/images/hd/kl-rahul-ranking-for-batters-a80d7917fmi9qi3d.jpg",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "COVID-19 Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://img.freepik.com/premium-vector/coronavirus-outbreak-covid-19-design-with-falling-virus-cell-dark-background_34645-954.jpg",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Goa Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/goa-c2-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Movie Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://rukminim2.flixcart.com/image/704/844/xif0q/poster/r/w/t/medium-movie-finding-nemo-clownfish-hd-wallpaper-background-fine-original-imah3a9fdwqtgpht.jpeg?q=90&crop=false",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Mobile Specifications Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/iphoneX-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Conference Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/conference-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Quiz Question Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/coding-question-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Podcast Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/podcasts-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Music Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/moon-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Book Store Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://images.unsplash.com/photo-1518373714866-3f1478910cc0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9va3N0b3JlfGVufDB8fDB8fHww",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "My Projects Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-static-website/software-developer-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Foundations Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://assets.ccbp.in/frontend/static-website/foundations-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Favorite Stores Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3RvcmV8ZW58MHx8MHx8fDA%3D",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Yoga Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://m.media-amazon.com/images/I/71GaNbjybXL._UF894,1000_QL80_.jpg",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Flats Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://assets.ccbp.in/frontend/static-website/flats-list-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Articles Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://assets.ccbp.in/frontend/static-website/articles-business-c1-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Animals Page",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          image: "https://assets.ccbp.in/frontend/static-website/animals-lion-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
      ]
    },
    {
      title: "Responsive Websites",
      icon: Smartphone,
      description: "From pocket to desktop — perfect everywhere",
      projects: [
        {
          name: "VR Website",
          description: "Clean, minimal portfolio template for creative professionals.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-responsive-website/vr-banner-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Ecommerce Website",
          description: "Full-featured online store with shopping cart and payment integration.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://d2clawv67efefq.cloudfront.net/ccbp-responsive-website/ecommerce-carousel-3-sm-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Navbar & Banner Section",
          description: "Full-featured online store with shopping cart and payment integration.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://assets.ccbp.in/frontend/responsive-website/landing-section-bg.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Logos Section",
          description: "Full-featured online store with shopping cart and payment integration.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://assets.ccbp.in/frontend/content/responsive-website/used-seen-sm-output-img-v2.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Design and Deliver Section",
          description: "Full-featured online store with shopping cart and payment integration.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://assets.ccbp.in/frontend/content/responsive-website/design-deliver-output-md-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },   
        {
          name: "Tools Section",
          description: "Full-featured online store with shopping cart and payment integration.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://assets.ccbp.in/frontend/responsive-website/features-2-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Features Section",
          description: "Full-featured online store with shopping cart and payment integration.",
          tech: ["HTML5", "CSS3", "Bootstrap","Mobile-First"],
          image: "https://assets.ccbp.in/frontend/content/responsive-website/awsome-features-output-md-img.png",
          demoUrl: "#",
          githubUrl: "#"
        },
      ]
    },
    {
      title: "Dynamic Applications",
      icon: Database,
      description: "Frontend magic that reacts instantly to your every action",
      projects: [
        {
          name: "Color Picker",
          description: "Collaborative task manager with real-time updates and team features.",
          tech: ["HTML5", "CSS3", "JS"],
          image: "https://nkb-backend-media-static-tenxiitian.s3.ap-south-1.amazonaws.com/tenxiitian_prod/programs/Tech+Programs/frontend-content/ccbp/coding-practice-questions/dynamic-webapps/color-switcher-v1.gif",
          demoUrl: "#",
          githubUrl: "#"
        },
        {
          name: "Social Media Dashboard",
          description: "Analytics dashboard for social media management with data visualization.",
          tech: ["React", "Express.js", "Chart.js", "SQLite"],
          image: "https://via.placeholder.com/400x208?text=Social+Media+Dashboard",
          demoUrl: "#",
          githubUrl: "#"
        }
      ]
    }
  ];

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animateElements = entry.target.querySelectorAll(".scroll-fade-in");
            animateElements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate");
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="section relative overflow-hidden p-6 sm:p-8"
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

        {/* Content wrapper */}
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 scroll-fade-in">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-body max-w-2xl mx-auto">
              Projects that exemplify my experience across multiple domains and tools.
            </p>
          </div>

          {/* Categories */}
          {projectCategories.map((category) => (
            <div key={category.title} className="scroll-fade-in mb-12 sm:mb-16">
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="p-2 sm:p-3 bg-primary/10 rounded-lg">
                  <category.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-body">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Swiper Carousel */}
              <Swiper
                modules={[Autoplay]}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                speed={800}
                spaceBetween={15}
                centeredSlides={false}
                breakpoints={{
                  0: { slidesPerView: 1, spaceBetween: 10 },
                  640: { slidesPerView: 2, spaceBetween: 15 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                }}
                className="custom-swiper rounded-xl"
              >
                {category.projects.map((project) => (
                  <SwiperSlide key={project.name}>
                    <div className="card-glass p-4 sm:p-6 shadow-lg rounded-lg group">
                      <div className="w-full h-40 sm:h-48 overflow-hidden rounded-xl mb-3 sm:mb-4">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h4 className="text-base sm:text-lg font-bold mb-1 sm:mb-2">
                        {project.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-body mb-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 sm:px-3 py-1 bg-surface text-text-muted text-xs sm:text-sm rounded-full border border-border-light"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4 text-xs sm:text-sm">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 sm:gap-2 text-primary hover:text-primary-light transition-colors duration-normal"
                        >
                          <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                          Live Demo
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 sm:gap-2 text-text-secondary hover:text-text-primary transition-colors duration-normal"
                        >
                          <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                          Code
                        </a>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          ))}

          {/* All Projects CTA */}
          <div className="text-center mt-12 sm:mt-16 scroll-fade-in">
            <div className="card p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                The journey doesn’t end here
              </h3>
              <p className="text-sm sm:text-base text-body mb-5 sm:mb-6 max-w-2xl mx-auto">
                My GitHub is like a treasure chest of projects, ideas, and open-source magic.
                Come have a look — you might find your next spark of inspiration!
              </p>
              <a
                href="https://github.com/NareshMKS"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-1 sm:gap-2"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">View All Projects</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Wave SVG animation */}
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

export default Projects;