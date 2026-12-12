"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GitBranch, User, Download, ArrowRight, Mail } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { HeroBackground } from "@/components/ui/hero-background";
import { GradientText } from "@/components/ui/gradient-text";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const springEasing = [0.34, 1.56, 0.64, 1] as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: springEasing,
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: 0.5 + i * 0.1,
        ease: springEasing,
      },
    }),
    hover: {
      scale: 1.02,
      y: -2,
      transition: { duration: 0.2, ease: "easeOut" as const },
    },
    tap: { scale: 0.98 },
  };

  const socialVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: 0.8 + i * 0.08,
        ease: springEasing,
      },
    }),
    hover: {
      scale: 1.15,
      y: -4,
      transition: { duration: 0.2, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 px-4 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <HeroBackground />

      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"
        aria-hidden="true"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[70vh]"
        >
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border mb-6" role="status" aria-label="Currently open to opportunities">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-75" aria-hidden="true" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-foreground">Open to opportunities</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]"
            >
              <GradientText variant="default">{personalInfo.name}</GradientText>
            </h1>

            <p className="text-xl lg:text-2xl xl:text-3xl font-medium mb-8 leading-tight">
              <GradientText variant="subtle">{personalInfo.headline}</GradientText>
            </p>

            <p className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {personalInfo.bio}
            </p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <motion.button
                variants={buttonVariants}
                custom={0}
                whileHover="hover"
                whileTap="tap"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 h-12 px-8 text-base font-semibold rounded-xl bg-primary text-primary-foreground shadow-sm hover:shadow-md hover:bg-primary/90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                Explore Projects
              </motion.button>

              {personalInfo.resume && (
                <motion.a
                  variants={buttonVariants}
                  custom={1}
                  whileHover="hover"
                  whileTap="tap"
                  href={personalInfo.resume}
                  download="Aditya_Kurlekar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 h-12 px-8 text-base font-semibold rounded-xl border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  Download Resume
                </motion.a>
              )}

              <motion.button
                variants={buttonVariants}
                custom={2}
                whileHover="hover"
                whileTap="tap"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 h-12 px-8 text-base font-semibold rounded-xl bg-transparent text-foreground hover:bg-muted transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                Contact Me
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-6" role="list" aria-label="Social links">
              {personalInfo.github && (
                <motion.a
                  variants={socialVariants}
                  custom={0}
                  whileHover="hover"
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-2"
                  aria-label="GitHub"
                  role="listitem"
                >
                  <GitBranch className="h-6 w-6" aria-hidden="true" />
                </motion.a>
              )}
              {personalInfo.linkedin && (
                <motion.a
                  variants={socialVariants}
                  custom={1}
                  whileHover="hover"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-2"
                  aria-label="LinkedIn"
                  role="listitem"
                >
                  <User className="h-6 w-6" aria-hidden="true" />
                </motion.a>
              )}
              {personalInfo.email && (
                <motion.a
                  variants={socialVariants}
                  custom={2}
                  whileHover="hover"
                  href={`mailto:${personalInfo.email}`}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-2"
                  aria-label="Email"
                  role="listitem"
                >
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </motion.a>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-end relative"
            style={{ perspective: "1000px" }}
          >
            <div className="relative w-56 h-56 lg:w-72 lg:h-72 xl:w-80 xl:h-80">
              <div
                className="absolute inset-0 rounded-3xl bg-muted/50 border border-border blur-2xl opacity-50 animate-float"
                aria-hidden="true"
              />
              <div
                className="relative w-full h-full rounded-3xl bg-card/50 backdrop-blur-xl border border-border overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-muted/50 via-transparent to-muted/50" aria-hidden="true" />

                <div className="relative h-full flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 lg:w-32 lg:h-32 rounded-2xl bg-muted border border-border mb-6 mx-auto" aria-hidden="true">
                      <svg className="w-12 h-12 lg:w-16 lg:h-16 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" aria-hidden="true">
                        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12 3v18" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Data Analytics Portfolio</h3>
                    <p className="text-sm text-muted-foreground">3 Featured Projects • 30+ Skills • Live Demos</p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-card/80 to-transparent" aria-hidden="true" />
              </div>

              <div
                className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-muted/50 border border-border blur-xl animate-float"
                style={{ animationDelay: "1s" }}
                aria-hidden="true"
              />
              <div
                className="absolute -top-4 -left-4 w-16 h-16 rounded-xl bg-muted/50 border border-border blur-xl animate-float"
                style={{ animationDelay: "2s" }}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={false}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50"
        aria-hidden="true"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}