"use client";

import { motion, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/data/personal";
import { GradientText } from "@/components/ui/gradient-text";
import { cn } from "@/lib/utils";
import {
  Search,
  Database,
  BarChart3,
  Brain,
  Sparkles,
  Code,
  Zap,
  BarChart,
} from "lucide-react";

const focusAreas = [
  {
    icon: Search,
    title: "Exploratory Data Analysis",
    description: "Uncovering patterns, anomalies, and relationships in raw data through statistical analysis and visualization.",
  },
  {
    icon: Database,
    title: "SQL & Database Analysis",
    description: "Writing complex queries, optimizing performance, and designing data models for analytical workloads.",
  },
  {
    icon: BarChart3,
    title: "Data Visualization & Dashboarding",
    description: "Building interactive dashboards and reports that translate complex metrics into actionable business insights.",
  },
  {
    icon: Brain,
    title: "Machine Learning & Predictive Modeling",
    description: "Developing and deploying ML models for classification, regression, and time-series forecasting problems.",
  },
];

const techStack = [
  { name: "Python", category: "language", icon: Code },
  { name: "SQL", category: "language", icon: Database },
  { name: "Pandas", category: "framework", icon: Zap },
  { name: "NumPy", category: "framework", icon: Zap },
  { name: "Power BI", category: "tool", icon: BarChart3 },
  { name: "Tableau", category: "tool", icon: BarChart3 },
  { name: "TensorFlow", category: "other", icon: Brain },
  { name: "Scikit-learn", category: "other", icon: Brain },
  { name: "Excel", category: "tool", icon: BarChart },
  { name: "Git", category: "tool", icon: Code },
];

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const springEasing = [0.34, 1.56, 0.64, 1] as const;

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: i * 0.1,
        ease: springEasing,
      },
    }),
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: 0.2 + i * 0.06,
        ease: springEasing,
      },
    }),
    hover: {
      y: -4,
      scale: 1.01,
      transition: { duration: 0.3, ease: springEasing },
    },
  };

  return (
    <section
      id="about"
      className="relative py-20 lg:py-32 px-4"
      aria-labelledby="about-heading"
    >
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
              <span className="text-xs font-medium text-foreground uppercase tracking-wider">About Me</span>
            </div>
            <h2 id="about-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              <GradientText variant="default">Turning Data Into</GradientText>
              <br />
              <GradientText variant="subtle">Actionable Intelligence</GradientText>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              {personalInfo.bio}
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div variants={itemVariants} custom={0} className="space-y-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                What I <GradientText variant="subtle">Focus On</GradientText>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                My work sits at the intersection of data engineering, analytics, and machine learning. I build end-to-end solutions
                that move from raw data to deployed models and interactive dashboards — with a focus on reproducibility, clarity,
                and business impact.
              </p>

              <div className="space-y-4" role="list" aria-label="Focus areas">
                {focusAreas.map((area, index) => {
                  const Icon = area.icon;
                  return (
                    <motion.article
                      key={area.title}
                      variants={cardVariants}
                      custom={index}
                      whileHover="hover"
                      className={cn(
                        "group relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-xl transition-all duration-300 hover:border-border hover:shadow-xl"
                      )}
                      role="listitem"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="flex-shrink-0 w-12 h-12 rounded-xl bg-muted border border-border flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                          aria-hidden="true"
                        >
                          <Icon className="h-6 w-6 text-foreground" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {area.title}
                          </h4>
                          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                            {area.description}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} custom={1} className="space-y-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                Technical <GradientText variant="subtle">Toolkit</GradientText>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Hands-on experience across the modern data stack. Always expanding — currently deepening knowledge in MLOps,
                streaming analytics, and cloud-native data platforms.
              </p>

              <div className="flex flex-wrap gap-3" role="list" aria-label="Technology stack">
                {techStack.map((tech, index) => {
                  return (
                    <motion.span
                      key={tech.name}
                      variants={cardVariants}
                      custom={index}
                      whileHover="hover"
                      className={cn(
                        "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/50 bg-card/50 backdrop-blur-xl text-sm font-medium transition-all duration-300 cursor-default hover:border-border hover:bg-muted/50"
                      )}
                      role="listitem"
                    >
                      <tech.icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      {tech.name}
                    </motion.span>
                  );
                })}
              </div>

              <motion.div
                variants={itemVariants}
                custom={2}
                className="mt-8 p-6 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                    <Sparkles className="h-5 w-5 text-foreground" aria-hidden="true" />
                  </div>
                  <h4 className="font-semibold text-foreground">Currently Exploring</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground" role="list">
                  {[
                    "MLOps & model deployment pipelines (MLflow, Kubeflow)",
                    "Stream processing with Apache Kafka & Flink",
                    "Cloud data warehouses (Snowflake, BigQuery)",
                    "Advanced time-series forecasting techniques",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-muted-foreground" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}