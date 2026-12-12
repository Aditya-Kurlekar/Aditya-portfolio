"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { GitBranch, ExternalLink, ArrowLeft, Database, BarChart, Zap, Calendar, Tag } from "lucide-react";
import { Project } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectDetailProps {
  project: Project;
}

function formatDate(dateString: string): string | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
}

function formatFullDate(dateString: string): string | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;
  return date.toLocaleDateString();
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const shouldReduceMotion = useReducedMotion();

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" as const },
    },
  };

  const createdAtFormatted = formatDate(project.createdAt);
  const updatedAtFormatted = formatFullDate(project.updatedAt);

  return (
    <article className="py-16 lg:py-24 px-4" aria-labelledby="project-title">
      <div className="container mx-auto max-w-4xl">
        <motion.div variants={pageVariants} initial="hidden" animate="visible">
          {/* Back link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          {/* Header */}
          <header className="mb-12">
            {project.featured && (
              <Badge variant="default" size="sm" className="mb-3 inline-block">
                Featured Project
              </Badge>
            )}
            <h1 id="project-title" className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">{project.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {createdAtFormatted && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {createdAtFormatted}
                </span>
              )}
              {project.technologies.length > 0 && (
                <span className="flex items-center gap-1">
                  <Tag className="h-4 w-4" aria-hidden="true" />
                  {project.technologies.length} technologies
                </span>
              )}
            </div>
          </header>

          {/* Image */}
          {project.image && (
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-muted mb-12">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {project.longDescription && (
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4">Overview</h2>
                  <div className="prose prose-muted max-w-none text-muted-foreground">
                    <p>{project.longDescription}</p>
                  </div>
                </section>
              )}

              {project.problemStatement && (
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Database className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    Problem Statement
                  </h2>
                  <p className="text-muted-foreground">{project.problemStatement}</p>
                </section>
              )}

              {project.dataset && (
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <BarChart className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    Dataset
                  </h2>
                  <p className="text-muted-foreground">{project.dataset}</p>
                </section>
              )}

              {project.keyInsights && project.keyInsights.length > 0 && (
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    Key Insights
                  </h2>
                  <ul className="space-y-3 text-muted-foreground">
                    {project.keyInsights.map((insight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Zap className="h-5 w-5 flex-shrink-0 text-muted-foreground/70 mt-0.5" aria-hidden="true" />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.results && (
                <section>
                  <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <BarChart className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    Results & Impact
                  </h2>
                  <p className="text-muted-foreground">{project.results}</p>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <Card variant="outlined" padding="md">
                <h3 className="font-semibold text-foreground mb-4">Technologies</h3>
                <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                  {project.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="outline" size="sm" role="listitem">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card variant="outlined" padding="md">
                <h3 className="font-semibold text-foreground mb-4">Links</h3>
                <div className="space-y-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 w-full justify-center px-4 py-2 text-sm font-medium rounded-lg bg-muted hover:bg-muted/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <GitBranch className="h-4 w-4" aria-hidden="true" />
                      View Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 w-full justify-center px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                  {!project.githubUrl && !project.liveUrl && (
                    <p className="text-sm text-muted-foreground text-center">Links will be added soon.</p>
                  )}
                </div>
              </Card>

              <Card variant="outlined" padding="md">
                <h3 className="font-semibold text-foreground mb-4">Timeline</h3>
                <dl className="space-y-2 text-sm">
                  {createdAtFormatted && (
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Started</dt>
                      <dd className="text-foreground font-medium">{createdAtFormatted}</dd>
                    </div>
                  )}
                  {updatedAtFormatted && (
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Last Updated</dt>
                      <dd className="text-foreground font-medium">{updatedAtFormatted}</dd>
                    </div>
                  )}
                  {!createdAtFormatted && (
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Started</dt>
                      <dd className="text-muted-foreground">Date not specified</dd>
                    </div>
                  )}
                </dl>
              </Card>
            </aside>
          </div>
        </motion.div>
      </div>
    </article>
  );
}