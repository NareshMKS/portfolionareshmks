import React from 'react';
import { Github, Linkedin, Twitter, Mail, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nareshmks10062006/",
      color: "hover:text-blue-600",
      target: "_blank",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/NareshMKS",
      color: "hover:text-gray-900 dark:hover:text-gray-100",
      target: "_blank",
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://x.com/Naresh_MKS",
      color: "hover:text-blue-400",
      target: "_blank",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/peacebro_naresh/",
      color: "hover:text-pink-500",
      target: "_blank",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:nareshmks2006@gmail.com",
      target: "_self",
      color: "hover:text-red-600",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center text-center md:text-left">
          {/* Logo & Brand */}
          <div>
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Scroll to top and go to homepage"
            >
              Naresh MKS
            </button>
            <p className="text-text-secondary mt-2 text-sm sm:text-base">
              Full-Stack Developer
            </p>
          </div>

          {/* Copyright */}
          <div className="text-text-muted text-sm sm:text-base flex justify-center md:justify-center items-center">
            <p>
              © {currentYear} Naresh MKS. All Rights Reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center md:justify-end gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.target}
                rel={social.target === "_blank" ? "noopener noreferrer" : undefined}
                className={`p-2 rounded-md text-text-secondary hover:text-primary transition-colors duration-200 hover:scale-110 transform focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${social.color}`}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Back to Top Button */}
        {/*<div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={scrollToTop}
            className="flex items-center justify-center gap-1 bg-blue-900 text-white px-4 py-4 rounded-full shadow-lg hover:bg-blue-800 hover:scale-110 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500"
            aria-label="Scroll to top"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>*/}
      </div>
    </footer>
  );
};

export default Footer;
