"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, GitBranch, User, ArrowUp, FileText, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/personal";

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/50 bg-muted/30" role="contentinfo">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" aria-hidden="true" />

      <div className="container mx-auto px-4 py-12 lg:py-16 relative z-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl lg:text-2xl text-foreground" aria-label="Home">
              <span className="text-foreground">
                Aditya Kurlekar
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Data Analyst & Data Science professional building end-to-end solutions from raw data to deployed models and interactive dashboards.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {personalInfo.github && (
                <a
                  key="github"
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={cn(
                    "text-muted-foreground hover:text-foreground transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-1"
                  )}
                >
                  <GitBranch className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  key="linkedin"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={cn(
                    "text-muted-foreground hover:text-foreground transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-1"
                  )}
                >
                  <User className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
              {personalInfo.email && (
                <a
                  key="email"
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className={cn(
                    "text-muted-foreground hover:text-foreground transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-1"
                  )}
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="space-y-4">
            <h3 className="font-semibold text-foreground">Navigate</h3>
            <ul className="space-y-3" role="list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-2 group"
                  >
                    {item.label}
                    <ArrowUp className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources" className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <ul className="space-y-3" role="list">
              <li>
                <Link href="#projects" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="#skills" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="#experience" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="#certifications" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                  Certifications
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Connect</h3>
            <address className="not-italic space-y-3 text-sm text-muted-foreground">
              <p>Open to Data Analyst / Data Science roles</p>
              <p>Available for full-time, contract & freelance</p>
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} className="hover:text-foreground transition-colors flex items-center gap-2 group">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {personalInfo.email}
                  <ArrowUp className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" aria-hidden="true" />
                </a>
              )}
              {personalInfo.resume && (
                <a
                  href={personalInfo.resume}
                  download="Aditya_Kurlekar_Resume.pdf"
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background group"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                  <ArrowUp className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" aria-hidden="true" />
                </a>
              )}
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js, Tailwind CSS, and Framer Motion
          </p>
          {showBackToTop && (
            <button
              onClick={scrollToTop}
              className="fixed bottom-6 right-6 md:static p-2 rounded-full bg-muted border border-border text-foreground hover:bg-muted/80 hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];