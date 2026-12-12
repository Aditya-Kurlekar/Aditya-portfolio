"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { GitBranch, ExternalLink, Database, Zap, ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const springEasing = [0.34, 1.56, 0.64, 1] as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: springEasing,
      },
    },
    hover: {
      y: -8,
      scale: 1.01,
      transition: { duration: 0.3, ease: springEasing },
    },
  };

  const imageVariants = {
    hidden: { scale: 1.05 },
    visible: {
      scale: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      whileHover="hover"
      className={cn(
        "group relative rounded-2xl overflow-hidden transition-all duration-500",
        "bg-card/50 backdrop-blur-xl border",
        featured
          ? "border-[1.5px] border-foreground/10 shadow-[0_0_40px_currentColor/0.02]"
          : "border-border/50 hover:border-border",
        "hover:shadow-xl"
      )}
      role="listitem"
      aria-labelledby={`project-${project.id}-title`}
    >
      {project.image && (
        <div className="relative h-56 w-full overflow-hidden bg-muted">
          <motion.div variants={imageVariants} initial="hidden" animate="visible" className="absolute inset-0">
            <Image
              src={project.image}
              alt=""
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" aria-hidden="true" />

          <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
            {featured && (
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-muted border border-border backdrop-blur"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-muted-foreground opacity-75" aria-hidden="true" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-muted-foreground" aria-hidden="true" />
                </span>
                Featured
              </motion.span>
            )}

            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-background/80 text-foreground border border-border/50 backdrop-blur"
            >
              {project.category.replace("-", " ")}
            </span>
          </div>
        </div>
      )}

      <div className="p-6 space-y-5">
        <header>
          <h3
            id={`project-${project.id}-title`}
            className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-base text-muted-foreground leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </header>

        {project.problemStatement && (
          <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Database className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">Problem Statement</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.problemStatement}</p>
          </div>
        )}

        {project.technologies.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">Tech Stack</span>
            </div>
            <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
              {project.technologies.map((tech, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-default bg-muted border border-border/50 text-foreground"
                  role="listitem"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        {project.keyInsights && project.keyInsights.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">Key Highlights</span>
            </div>
            <ul className="space-y-1.5" role="list">
              {project.keyInsights.slice(0, 3).map((insight, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                  <span className="flex-shrink-0 mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground" aria-hidden="true" />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="px-6 pb-6 pt-2 border-t border-border/50">
        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{
                background: "var(--muted)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              }}
              aria-label={`View ${project.title} on GitHub`}
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span>Code</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                boxShadow: "0 4px 14px var(--primary)/0.3",
              }}
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <span className="text-sm text-muted-foreground/60 px-4 py-2.5">Links coming soon</span>
          )}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "var(--foreground)" }}
        aria-hidden="true"
      />
    </motion.article>
  );
}