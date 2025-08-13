import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  // Scroll listener for highlighting active section
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          const sections = navItems.map((item) =>
            document.getElementById(item.id)
          );
          const scrollPosition = window.scrollY + 100;
          for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (section && section.offsetTop <= scrollPosition) {
              setActiveSection(navItems[i].id);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-visible ${
        isScrolled
          ? `${
              theme === "light"
                ? "md:bg-navbar-bg md:bg-opacity-60 md:backdrop-blur-lg bg-white border-b border-gray-300 shadow-md"
                : "md:bg-navbar-bg md:bg-opacity-50 md:backdrop-blur-lg bg-gray-900 border-b border-gray-700 shadow-lg"
            } py-3`
          : "py-6 bg-transparent md:bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Naresh MKS
          </h1>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-link ${
                  activeSection === item.id ? "active" : ""
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-surface-elevated hover:bg-surface-hover transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5 text-text-secondary" />
              ) : (
                <Sun className="w-5 h-5 text-text-secondary" />
              )}
            </button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center space-x-3 flex-shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-surface-elevated hover:bg-surface-hover transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5 text-text-secondary" />
              ) : (
                <Sun className="w-5 h-5 text-text-secondary" />
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-surface-elevated hover:bg-surface-hover transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-text-secondary" />
              ) : (
                <Menu className="w-6 h-6 text-text-secondary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Items */}
{isMobileMenuOpen && (
  <div
    className={`md:hidden mt-4 rounded-lg shadow-lg border transition-colors duration-300 ${
      theme === "light"
        ? "bg-blue-50 border-blue-200"
        : "bg-gray-900 border-gray-700"
    }`}
  >
    <ul className="flex flex-col p-4 space-y-3">
      {navItems.map((item) => (
        <li key={item.id}>
          <button
            onClick={() => scrollToSection(item.id)}
            className={`block w-full text-left px-3 py-2 rounded-lg font-medium transition-colors duration-200 ${
              activeSection === item.id
                ? theme === "light"
                  ? "text-blue-700 bg-blue-100"
                  : "text-yellow-300 bg-yellow-900/30"
                : theme === "light"
                ? "text-gray-700 hover:bg-blue-100 hover:text-blue-800"
                : "text-gray-300 hover:bg-yellow-900/30 hover:text-yellow-200"
            }`}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  </div>
)}


      </div>
    </nav>
  );
};

export default Navbar;
