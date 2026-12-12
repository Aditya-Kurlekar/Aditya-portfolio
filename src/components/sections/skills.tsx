"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Easing } from "framer-motion";
import { skills, skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.34, 1.56, 0.64, 1] as Easing,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: 0.1 + i * 0.08,
        ease: [0.34, 1.56, 0.64, 1] as Easing,
      },
    }),
  };

  const skillVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.3,
        delay: 0.05 + i * 0.03,
        ease: [0.34, 1.56, 0.64, 1] as Easing,
      },
    }),
  };

  const grouped = skillCategories
    .map(({ key, label, description }) => ({
      key,
      label,
      description,
      items: skills.filter((s) => s.category === key),
    }))
    .filter((g) => g.items.length > 0);

  if (grouped.length === 0) {
    return (
      <section id="skills" className="py-20 lg:py-32 px-4" aria-labelledby="skills-heading">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 id="skills-heading" className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4">
            Technical Skills
          </h2>
          <p className="text-muted-foreground">
            No skills added yet. Update <code className="bg-muted px-1.5 py-0.5 rounded text-sm">src/data/skills.ts</code> to add your skills.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-20 lg:py-32 px-4" aria-labelledby="skills-heading">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          <header className="text-center max-w-3xl mx-auto">
            <h2 id="skills-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              Technical Skills
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Technologies and tools I use to explore data, build analytical solutions and develop applications.
            </p>
          </header>

          <motion.div
            variants={categoryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {grouped.map(({ key, label, description, items }, categoryIndex) => (
              <motion.section
                key={key}
                variants={categoryVariants}
                custom={categoryIndex}
                className="space-y-5"
                aria-labelledby={`skills-${key}-heading`}
              >
                <header className="pb-3 border-b border-border/50">
                  <h3 id={`skills-${key}-heading`} className="text-lg font-semibold text-foreground tracking-wide uppercase">
                    {label}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1.5">{description}</p>
                </header>

                <div
                  className="flex flex-wrap gap-2.5 sm:gap-3"
                  role="list"
                  aria-label={`${label} skills`}
                >
                  {items.map((skill, skillIndex) => (
                    <motion.span
                      key={`${key}-${skillIndex}`}
                      variants={skillVariants}
                      custom={skillIndex}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-50px" }}
                      className={cn(
                        "inline-flex items-center px-3.5 py-1.5 rounded-lg",
                        "bg-card border border-border/50",
                        "text-sm font-medium text-foreground",
                        "transition-all duration-200 ease-out",
                        "hover:border-border hover:bg-muted/50",
                        "cursor-default"
                      )}
                      role="listitem"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.section>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}