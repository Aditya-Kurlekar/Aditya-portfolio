"use client";

import { cn } from "@/lib/utils";

interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "subtle";
  children: React.ReactNode;
  className?: string;
}

const gradientVariants = {
  default: "bg-gradient-to-r from-foreground via-muted-foreground to-foreground",
  subtle: "bg-gradient-to-r from-foreground to-muted-foreground",
};

export function GradientText({
  variant = "default",
  children,
  className,
  ...props
}: GradientTextProps) {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text text-transparent",
        gradientVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}