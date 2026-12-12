"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Menu, X, Download, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/personal";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[var(--z-sticky)] transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
          : "bg-transparent"
      )}
      role="banner"
    >
      <nav
        className="container mx-auto px-4"
        aria-label="Main navigation"
      >
        <div className="flex h-16 lg:h-18 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl lg:text-2xl text-foreground hover:opacity-80 transition-opacity"
            aria-label="Home"
            onClick={closeMenu}
          >
            <span className="text-foreground">
              Aditya Kurlekar
            </span>
          </Link>

          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-foreground after:transition-all hover:after:w-full"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 ml-6">
              <ThemeToggle />
              {personalInfo.resume && (
                <a
                  href={personalInfo.resume}
                  download="Aditya_Kurlekar_Resume.pdf"
                  className="group inline-flex items-center justify-center gap-2 h-10 lg:h-11 px-5 py-2 text-sm font-semibold rounded-xl bg-primary text-primary-foreground shadow-sm hover:shadow-md hover:bg-primary/90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Resume</span>
                  <Download className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-border bg-background/95 backdrop-blur-xl"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 py-2 px-2 rounded-xl hover:bg-muted"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border flex items-center gap-3">
                <ThemeToggle />
                {personalInfo.resume && (
                  <a
                    href={personalInfo.resume}
                    download="Aditya_Kurlekar_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 w-full h-11 px-5 py-2 text-sm font-semibold rounded-xl bg-primary text-primary-foreground shadow-sm hover:shadow-md hover:bg-primary/90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}