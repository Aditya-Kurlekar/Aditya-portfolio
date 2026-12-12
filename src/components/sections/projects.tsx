"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Easing } from "framer-motion";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { GradientText } from "@/components/ui/gradient-text";
import { Star, Code, ExternalLink } from "lucide-react";

export function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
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
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: 0.15 + i * 0.1,
        ease: [0.34, 1.56, 0.64, 1] as Easing,
      },
    }),
  };

  const renderEmptyState = () => (
    <div className="text-center py-16 lg:py-24">
      <div className="mx-auto w-24 h-24 rounded-2xl bg-muted flex items-center justify-center mb-6">
        <Code className="h-12 w-12 text-muted-foreground/50" aria-hidden="true" />
      </div>
      <h3 className="text-2xl font-semibold text-foreground mb-2">No Projects Yet</h3>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
        Add your projects to <code className="bg-muted px-1.5 py-0.5 rounded text-sm">src/data/projects.ts</code> to showcase your work.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Code className="h-4 w-4" aria-hidden="true" />
          <span>Project title, description, problem, dataset</span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4" aria-hidden="true" />
          <span>Featured flag for highlight</span>
        </div>
        <div className="flex items-center gap-2">
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>GitHub & live demo links</span>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="relative py-20 lg:py-32 px-4" aria-labelledby="projects-heading">
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16 lg:space-y-20"
        >
          <header className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border mb-6" role="status">
              <span className="text-xs font-medium text-foreground uppercase tracking-wider">Featured Work</span>
            </div>
            <h2 id="projects-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              <GradientText variant="default">Data Projects</GradientText>
              <br />
              <GradientText variant="subtle">Portfolio</GradientText>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              End-to-end data projects demonstrating analysis, visualization, and modeling workflows.
              Each project includes live demos and public source code.
            </p>
          </header>

          {projects.length === 0 ? (
            renderEmptyState()
          ) : (
            <>
              {featuredProjects.length > 0 && (
                <motion.section
                  variants={categoryVariants}
                  custom={0}
                  aria-labelledby="featured-heading"
                  className="space-y-8"
                >
                  <header className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                      <Star className="h-5 w-5 text-foreground" aria-hidden="true" />
                    </div>
                    <h3 id="featured-heading" className="text-2xl font-bold text-foreground">
                      Featured Projects
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden="true" />
                    <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{featuredProjects.length} projects</span>
                  </header>

                  <div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2"
                    role="list"
                    aria-label="Featured projects"
                  >
                    {featuredProjects.map((project) => (
                      <ProjectCard key={project.id} project={project} featured />
                    ))}
                  </div>
                </motion.section>
              )}

              {otherProjects.length > 0 && (
                <motion.section
                  variants={categoryVariants}
                  custom={featuredProjects.length > 0 ? 1 : 0}
                  aria-labelledby="all-heading"
                  className="space-y-8"
                >
                  <header className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                      <Code className="h-5 w-5 text-foreground" aria-hidden="true" />
                    </div>
                    <h3 id="all-heading" className="text-2xl font-bold text-foreground">
                      All Projects
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden="true" />
                    <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{otherProjects.length} project{otherProjects.length !== 1 ? "s" : ""}</span>
                  </header>

                  <div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    role="list"
                    aria-label="Projects"
                  >
                    {otherProjects.map((project) => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                </motion.section>
              )}

              {featuredProjects.length === 0 && otherProjects.length === 0 && renderEmptyState()}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}