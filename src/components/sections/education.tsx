"use client";

import { motion, useReducedMotion } from "framer-motion";
import { education } from "@/data/education";
import { GradientText } from "@/components/ui/gradient-text";
import { cn } from "@/lib/utils";
import { GraduationCap, MapPin, Calendar, Award, BookOpen, Code, Database, Brain } from "lucide-react";

export function Education() {
  const shouldReduceMotion = useReducedMotion();
  const springEasing = [0.34, 1.56, 0.64, 1] as const;

  if (education.length === 0) return null;

  const sectionVariants = {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: 0.1 + i * 0.1,
        ease: springEasing,
      },
    }),
    hover: {
      y: -4,
      scale: 1.01,
      transition: { duration: 0.3, ease: springEasing },
    },
  };

  const coursework = [
    { name: "Data Structures & Algorithms", icon: Code },
    { name: "Database Management Systems", icon: Database },
    { name: "Machine Learning Fundamentals", icon: Brain },
    { name: "Statistics & Probability", icon: BookOpen },
    { name: "Operating Systems", icon: Code },
    { name: "Computer Networks", icon: Database },
  ];

  return (
    <section id="education" className="relative py-20 lg:py-32 px-4" aria-labelledby="education-heading">
      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          <header className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border mb-6" role="status">
              <span className="text-xs font-medium text-foreground uppercase tracking-wider">Academic Background</span>
            </div>
            <h2 id="education-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              <GradientText variant="default">Education</GradientText>
              <br />
              <GradientText variant="subtle">Foundation</GradientText>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Formal education providing the theoretical foundation for data science and analytics.
            </p>
          </header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            {education.map((edu, index) => (
              <motion.article
                key={edu.id}
                variants={itemVariants}
                custom={index}
                whileHover="hover"
                className="relative"
                role="listitem"
              >
                <div className="relative p-6 lg:p-8 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 hover:border-border hover:shadow-xl transition-all duration-300">
                  <div className="absolute -top-4 -right-4 w-24 h-24 lg:w-32 lg:h-32 rounded-2xl bg-muted border border-border blur-xl" aria-hidden="true" />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                          <GraduationCap className="h-7 w-7 text-foreground" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-2xl lg:text-3xl font-bold text-foreground">{edu.degree}</h3>
                          <p className="text-foreground font-medium mt-1">{edu.institution}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          {edu.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          {edu.startDate} – {edu.endDate}
                        </span>
                      </div>

                      {edu.description && (
                        <p className="text-muted-foreground leading-relaxed mb-6">{edu.description}</p>
                      )}

                      <div className="flex flex-wrap gap-2" role="list" aria-label="Relevant coursework">
                        {coursework.map((course) => (
                          <motion.span
                            key={course.name}
                            whileHover={{ scale: 1.05 }}
                            className={cn(
                              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-default border border-border/50 bg-card/50 hover:border-border hover:bg-muted/50"
                            )}
                            role="listitem"
                          >
                            <course.icon className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                            {course.name}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-center lg:justify-end">
                      <div className="relative w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-muted border border-border flex items-center justify-center">
                        <span className="text-xs lg:text-sm font-bold text-foreground text-center leading-tight">
                          Completed<br /><span className="font-normal text-muted-foreground">{edu.endDate}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8 p-6 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <Award className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <span className="font-semibold text-foreground">B.Tech Computer Science and Engineering</span>
            </div>
            <p className="text-muted-foreground">
              Graduated 2026 • V.V.P.I.E.T, Solapur • Strong foundation in programming, databases, ML, and statistics
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}