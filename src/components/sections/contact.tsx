"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, User, GitBranch, Download, Send, ArrowUpRight, FileText } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { GradientText } from "@/components/ui/gradient-text";
import { cn } from "@/lib/utils";
import { ContactForm } from "@/components/ui/contact-form";

export function Contact() {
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

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      description: "Preferred method — typically respond within 1-2 business days",
      actionLabel: "Send Email",
      actionIcon: Send,
    },
    {
      icon: User,
      title: "LinkedIn",
      value: personalInfo.linkedin,
      href: personalInfo.linkedin,
      external: true,
      description: "Connect for professional opportunities and networking",
      actionLabel: "View Profile",
      actionIcon: User,
    },
    {
      icon: GitBranch,
      title: "GitHub",
      value: personalInfo.github,
      href: personalInfo.github,
      external: true,
      description: "Explore repositories, projects, and code samples",
      actionLabel: "View Repos",
      actionIcon: ArrowUpRight,
    },
    {
      icon: FileText,
      title: "Resume",
      value: "Aditya_Kurlekar_Resume.pdf",
      href: personalInfo.resume,
      download: "Aditya_Kurlekar_Resume.pdf",
      description: "Download my complete resume as PDF",
      actionLabel: "Download PDF",
      actionIcon: Download,
    },
  ];

  return (
    <section id="contact" className="relative py-20 lg:py-32 px-4" aria-labelledby="contact-heading">
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          <header className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border mb-6" role="status">
              <span className="text-xs font-medium text-foreground uppercase tracking-wider">Get In Touch</span>
            </div>
            <h2 id="contact-heading" className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.15]">
              Let&apos;s <GradientText variant="default">Build Something</GradientText>
              <br />
              <GradientText variant="subtle">Data-Driven</GradientText>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m always open to discussing new opportunities, collaborations, or interesting data problems.
              Whether you have a project in mind or just want to connect &mdash; feel free to reach out.
            </p>
          </header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            role="list"
            aria-label="Contact methods"
          >
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              const ActionIcon = method.actionIcon;

              return (
                <motion.article
                  key={method.title}
                  variants={itemVariants}
                  custom={index}
                  whileHover="hover"
                  className={cn(
                    "relative group p-6 rounded-2xl backdrop-blur-xl border border-border/50 bg-card/50 transition-all duration-500 hover:border-border hover:shadow-xl"
                  )}
                  role="listitem"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" aria-hidden="true" />
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "var(--foreground)" }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-muted border border-border flex items-center justify-center">
                        <Icon className="h-6 w-6 text-foreground" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{method.title}</h3>
                        <p className="text-xs text-muted-foreground">{method.description}</p>
                      </div>
                    </div>

                    <div className="flex-1 mb-4">
                      <a
                        href={method.href}
                        target={method.external ? "_blank" : undefined}
                        rel={method.external ? "noopener noreferrer" : undefined}
                        download={method.download}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors break-all group-hover:text-foreground"
                      >
                        {method.value}
                      </a>
                    </div>

                    <a
                      href={method.href}
                      target={method.external ? "_blank" : undefined}
                      rel={method.external ? "noopener noreferrer" : undefined}
                      download={method.download}
                      className={cn(
                        "group inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg"
                      )}
                    >
                      <ActionIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      {method.actionLabel}
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.div
            variants={containerVariants}
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8"
          >
            <ContactForm />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8 p-8 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-75" aria-hidden="true" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground" aria-hidden="true" />
              </span>
              <span className="font-semibold text-foreground">Available for opportunities</span>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Currently seeking Data Analyst / Data Science roles. Open to full-time, contract, and freelance engagements.
              Let&apos;s discuss how I can add value to your team.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}