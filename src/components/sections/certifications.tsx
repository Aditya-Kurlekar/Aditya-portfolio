"use client";

import { motion, useReducedMotion } from "framer-motion";
import { certifications } from "@/data/certifications";
import { GradientText } from "@/components/ui/gradient-text";
import { Award, Calendar, ExternalLink, Shield, Medal } from "lucide-react";

export function Certifications() {
  const shouldReduceMotion = useReducedMotion();
  const springEasing = [0.34, 1.56, 0.64, 1] as const;

  if (certifications.length === 0) return null;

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
      y: -8,
      scale: 1.02,
      transition: { duration: 0.3, ease: springEasing },
    },
  };

  return (
    <section id="certifications" className="relative py-20 lg:py-32 px-4" aria-labelledby="certifications-heading">
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          <header className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border mb-6" role="status">
              <span className="text-xs font-medium text-foreground uppercase tracking-wider">Verified Credentials</span>
            </div>
            <h2 id="certifications-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              <GradientText variant="default">Certifications</GradientText>
              <br />
              <GradientText variant="subtle">& Achievements</GradientText>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Professional certificates and verified credentials demonstrating continuous learning.
            </p>
          </header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
            aria-label="Certifications"
          >
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.id}
                variants={itemVariants}
                custom={index}
                whileHover="hover"
                className="relative group"
                role="listitem"
              >
                <div className="relative h-full p-6 lg:p-8 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 hover:border-border hover:shadow-xl transition-all duration-500">
                  <div className="absolute top-4 right-4 w-16 h-16 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                    <Medal className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-muted border border-border flex items-center justify-center" aria-hidden="true">
                        <Award className="h-6 w-6 text-foreground" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg lg:text-xl font-bold text-foreground">{cert.name}</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">Issued by {cert.issuer}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        <time>{cert.date}</time>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-full bg-muted border border-border text-muted-foreground">
                        <Shield className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </div>
                    </div>

                    {cert.credentialId && (
                      <div className="mb-4 p-3 rounded-xl bg-muted/50 border border-border/50">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                          <span className="font-medium text-foreground">Credential ID</span>
                        </div>
                        <code className="text-sm font-mono text-foreground break-all">{cert.credentialId}</code>
                      </div>
                    )}

                    <div className="mt-auto pt-4 border-t border-border/50">
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full justify-center bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          Verify Certificate
                        </a>
                      )}
                      {!cert.url && (
                        <div className="w-full px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground/60 bg-muted/50 border border-border/50 text-center">
                          Verification link unavailable
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "var(--foreground)" }}
                    aria-hidden="true"
                  />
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
              <Medal className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <span className="font-semibold text-foreground">Grade A • 6-Month Intensive Program</span>
            </div>
            <p className="text-muted-foreground">
              Data Science & Data Analytics certification from Fortune Cloud Technologies Pvt. Ltd.
              Covering Python, ML, Deep Learning, SQL, Tableau, and deployment.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}