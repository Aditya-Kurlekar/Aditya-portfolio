"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { Loader2, CheckCircle, AlertCircle, Mail, User, FileText, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  from_name: z.string().min(2, "Name must be at least 2 characters"),
  from_email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      const response = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        data,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      if (response.status === 200) {
        setSubmitStatus("success");
        setIsSubmitted(true);
        reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Failed to send message. Please try again.");
    }
  };

  const handleTryAgain = () => {
    setSubmitStatus("idle");
    setErrorMessage("");
  };

  if (isSubmitted && submitStatus === "success") {
    return (
      <div className="w-full max-w-xl mx-auto">
        <div className="relative p-8 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
            <CheckCircle className="h-8 w-8 text-emerald-500" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
          <p className="text-muted-foreground mb-6">
            Thank you for reaching out. I&apos;ll get back to you within 1-2 business days.
          </p>
          <button
            onClick={handleTryAgain}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl mx-auto" noValidate>
      <div className="relative p-8 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50">
        <div className="mb-6 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">Send a Message</h3>
          <p className="text-sm text-muted-foreground">I&apos;ll respond within 1-2 business days.</p>
        </div>

        {submitStatus === "error" && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center gap-3" role="alert">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" aria-hidden="true" />
            <div className="text-sm text-destructive">{errorMessage}</div>
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label htmlFor="from_name" className="block text-sm font-medium text-foreground mb-1.5">
              Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <input
                {...register("from_name")}
                id="from_name"
                type="text"
                placeholder="Your name"
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-xl bg-background border transition-colors",
                  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                  "placeholder:text-muted-foreground/50",
                  errors.from_name ? "border-destructive/50 focus:border-destructive focus:ring-destructive/50" : "border-border/50 hover:border-border"
                )}
                disabled={submitStatus === "loading"}
                aria-invalid={errors.from_name ? "true" : "false"}
                aria-describedby={errors.from_name ? "from_name-error" : undefined}
              />
            </div>
            {errors.from_name && (
              <p id="from_name-error" className="mt-1.5 text-sm text-destructive" role="alert">
                {errors.from_name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="from_email" className="block text-sm font-medium text-foreground mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <input
                {...register("from_email")}
                id="from_email"
                type="email"
                placeholder="your@email.com"
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-xl bg-background border transition-colors",
                  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                  "placeholder:text-muted-foreground/50",
                  errors.from_email ? "border-destructive/50 focus:border-destructive focus:ring-destructive/50" : "border-border/50 hover:border-border"
                )}
                disabled={submitStatus === "loading"}
                aria-invalid={errors.from_email ? "true" : "false"}
                aria-describedby={errors.from_email ? "from_email-error" : undefined}
              />
            </div>
            {errors.from_email && (
              <p id="from_email-error" className="mt-1.5 text-sm text-destructive" role="alert">
                {errors.from_email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1.5">
              Subject
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <input
                {...register("subject")}
                id="subject"
                type="text"
                placeholder="What&apos;s this about?"
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-xl bg-background border transition-colors",
                  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                  "placeholder:text-muted-foreground/50",
                  errors.subject ? "border-destructive/50 focus:border-destructive focus:ring-destructive/50" : "border-border/50 hover:border-border"
                )}
                disabled={submitStatus === "loading"}
                aria-invalid={errors.subject ? "true" : "false"}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
            </div>
            {errors.subject && (
              <p id="subject-error" className="mt-1.5 text-sm text-destructive" role="alert">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
              Message
            </label>
            <textarea
              {...register("message")}
              id="message"
              rows={5}
              placeholder="Tell me about your project, opportunity, or question..."
              className={cn(
                "w-full px-4 py-3 rounded-xl bg-background border transition-colors resize-none",
                "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                "placeholder:text-muted-foreground/50",
                errors.message ? "border-destructive/50 focus:border-destructive focus:ring-destructive/50" : "border-border/50 hover:border-border"
              )}
              disabled={submitStatus === "loading"}
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-sm text-destructive" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitStatus === "loading"}
            className={cn(
              "w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              submitStatus === "loading"
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg"
            )}
          >
            {submitStatus === "loading" && (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            )}
            {submitStatus !== "loading" && <Send className="h-5 w-5" aria-hidden="true" />}
            <span>
              {submitStatus === "loading" ? "Sending..." : "Send Message"}
            </span>
          </button>

          <p className="text-center text-xs text-muted-foreground/60">
            By submitting this form, you agree to your data being processed in accordance with EmailJS&apos;s privacy policy.
          </p>
        </div>
      </div>
    </form>
  );
}