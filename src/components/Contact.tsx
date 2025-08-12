import React, { useState, useEffect, useRef } from "react";
import emailjs from "emailjs-com";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Send,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "nareshmks2006@gmail.com",
    href: "mailto:nareshmks2006@gmail.com",
    target: "_blank",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8754276530",
    href: "tel:+91 8754276530",
    target: "_blank",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hosur, TamilNadu",
    href: "https://www.google.com/maps/place/Hosur,+Tamil+Nadu",
    target: "_blank",
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nareshmks10062006/",
    color: "hover:text-blue-600",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/NareshMKS",
    color: "hover:text-gray-900 dark:hover:text-gray-100",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://x.com/Naresh_MKS",
    color: "hover:text-blue-400",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/peacebro_naresh/",
    color: "hover:text-pink-500",
  },
];

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const SERVICE_ID = "service_4jeadje"; // replace with your EmailJS service ID
      const TEMPLATE_ID = "template_aslum9s"; // replace with your EmailJS template ID
      const USER_ID = "UjbviSmd_L9oYzbDV"; // replace with your EmailJS public key

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      };

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, USER_ID);

      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      // Optionally handle errors here
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <>
    <section
      ref={sectionRef}
      id="contact"
      className="section px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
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
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-accent/20 rounded-full blur-3xl animate-bounce-gentle" />

      {/* Content wrapper */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 scroll-fade-in">
          <h2 className="heading-lg mb-4">Get In Touch</h2>
          <p className="text-body max-w-2xl mx-auto text-sm sm:text-base">
            Ready to start your next project? Let's create something amazing
            together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left Side: Form or Thank You Message */}
          <div className="scroll-slide-in">
            {isSubmitted ? (
              <div className="card-premium p-8 sm:p-16 animate-scale-in relative overflow-hidden rounded-lg shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-success/10 via-accent/10 to-success/10" />
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-success/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 shadow-xl">
                    <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-success animate-glow" />
                  </div>
                  <h2 className="heading-lg mb-4 sm:mb-6">Thank You!</h2>
                  <p className="text-body mb-6 sm:mb-8 text-base sm:text-lg">
                    Your message has been sent successfully. I'll get back to you
                    as soon as possible!
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-primary px-6 py-3 rounded-md text-sm sm:text-base hover:bg-primary-dark focus:outline-none focus:ring-4 focus:ring-primary/50 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <div className="card-glass p-6 sm:p-10 rounded-lg shadow-md">
                <h3 className="heading-sm mb-4 sm:mb-6">Send Me a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-text-primary font-medium mb-1 sm:mb-2 text-sm sm:text-base"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-surface-elevated border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200 text-sm sm:text-base ${
                        errors.name ? "border-destructive" : "border-border"
                      }`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs sm:text-sm text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-text-primary font-medium mb-1 sm:mb-2 text-sm sm:text-base"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-surface-elevated border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200 text-sm sm:text-base ${
                        errors.email ? "border-destructive" : "border-border"
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs sm:text-sm text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-text-primary font-medium mb-1 sm:mb-2 text-sm sm:text-base"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-surface-elevated border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200 resize-none text-sm sm:text-base ${
                        errors.message ? "border-destructive" : "border-border"
                      }`}
                      placeholder="Tell me about your project or just say hello!"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs sm:text-sm text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base px-4 py-3 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-4 focus:ring-primary/50 transition"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Side: Contact Info & Social Links */}
          <div className="scroll-fade-in space-y-8">
            <div>
              <h3 className="heading-sm mb-6">Let’s Build Something Amazing</h3>
              <p className="text-body mb-8 text-sm sm:text-base">
                My inbox is always open — for project ideas, tech banter, or even
                the occasional meme. Let’s make something cool together!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.target}
                  rel={
                    info.target === "_blank" ? "noopener noreferrer" : undefined
                  }
                  className="flex items-center gap-4 p-4 rounded-lg bg-surface-elevated hover:bg-surface-hover transition-colors duration-200 group focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-200">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-text-muted text-sm sm:text-base">
                      {info.label}
                    </div>
                    <div className="text-text-primary font-medium text-sm sm:text-base">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-text-primary font-medium mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-surface-elevated hover:bg-surface-hover rounded-lg transition-all duration-200 ${social.color} group focus:outline-none focus:ring-2 focus:ring-primary`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="card p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                <span className="text-text-primary font-medium text-sm sm:text-base">
                  Available for Work
                </span>
              </div>
              <p className="text-body text-xs sm:text-sm">
                Open for freelance and full-time roles where innovation and design
                take center stage.
              </p>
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

export default Contact;
