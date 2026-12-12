"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/experience";
import { Badge } from "@/components/ui/badge";
import { GradientText } from "@/components/ui/gradient-text";
import { cn } from "@/lib/utils";
import { Calendar, MapPin, Building2, Award, CheckCircle } from "lucide-react";

export function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const springEasing = [0.34, 1.56, 0.64, 1] as const;

  if (experience.length === 0) return null;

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
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: i * 0.15,
        ease: springEasing,
      },
    }),
    hover: {
      x: 8,
      transition: { duration: 0.3, ease: springEasing },
    },
  };

  return (
    <section id="experience" className="relative py-20 lg:py-32 px-4" aria-labelledby="experience-heading">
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
              <span className="text-xs font-medium text-foreground uppercase tracking-wider">Professional Journey</span>
            </div>
            <h2 id="experience-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              <GradientText variant="default">Experience</GradientText>
              <br />
              <GradientText variant="subtle">Timeline</GradientText>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Real-world experience applying data science and analytics in production environments.
            </p>
          </header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="absolute left-6 lg:left-[calc(50%-1px)] top-0 bottom-0 w-0.5 border-l border-border" aria-hidden="true" />
            <div className="absolute left-6 lg:left-[calc(50%-1px)] top-0 w-2.5 h-2.5 rounded-full bg-foreground border-4 border-background" aria-hidden="true" />
            <div className="absolute left-6 lg:left-[calc(50%-1px)] bottom-0 w-2.5 h-2.5 rounded-full bg-foreground border-4 border-background" aria-hidden="true" />

            <div className="space-y-10 lg:space-y-12" role="list" aria-label="Experience">
              {experience.map((exp, index) => (
                <motion.article
                  key={exp.id}
                  variants={itemVariants}
                  custom={index}
                  whileHover="hover"
                  className={cn(
                    "relative lg:w-1/2",
                    index % 2 === 0 ? "lg:pl-16 lg:pr-4" : "lg:pl-4 lg:pr-16 lg:ml-auto"
                  )}
                  role="listitem"
                >
                  <div className="relative z-10">
                    <div className="absolute left-6 lg:left-[calc(50%-1px)] top-4 -translate-x-1/2 z-20">
                      <div className="w-4 h-4 rounded-full border-4 border-background bg-foreground shadow-lg" aria-hidden="true" />
                    </div>

                    <div
                      className={cn(
                        "p-6 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 transition-all duration-300 hover:border-border hover:shadow-xl",
                        index % 2 === 0 ? "border-r-2 border-border lg:border-r-0 lg:border-b-2" : "border-l-2 border-border lg:border-l-0 lg:border-b-2"
                      )}
                    >
                      <div className="flex items-start gap-3 mb-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                          <Building2 className="h-5 w-5 text-foreground" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                            {exp.current && (
                              <Badge variant="default" size="sm" className="bg-muted border border-border text-foreground">
                                <CheckCircle className="h-3 w-3 mr-1" aria-hidden="true" />
                                Present
                              </Badge>
                            )}
                          </div>
                          <p className="text-foreground font-medium">{exp.company}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          {new Date(exp.startDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                          {exp.endDate ? (
                            <> – {new Date(exp.endDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</>
                          ) : (
                            <> – Present</>
                          )}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-medium text-foreground flex items-center gap-2">
                          <Award className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2.5 text-muted-foreground" role="list">
                          {exp.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-3 relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-muted-foreground">
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.technologies.length > 0 && (
                          <div>
                            <h4 className="font-medium text-foreground flex items-center gap-2 mb-2">
                              <Building2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                              Technologies & Tools
                            </h4>
                            <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                              {exp.technologies.map((tech, i) => (
                                <Badge key={i} variant="outline" size="sm" role="listitem" className="border-border text-foreground hover:bg-muted">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}