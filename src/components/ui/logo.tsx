"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const sizeClasses = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export function Logo({ size = "md", className, ariaLabel = "Aditya Kurlekar" }: LogoProps) {
  return (
    <svg
      className={cn(sizeClasses[size], "text-foreground", className)}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={ariaLabel}
      role="img"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="12" fill="url(#logoGradient)" opacity="0.08" />
      <path
        d="M28 72V28M72 72V28M42 28L58 28M42 72L58 72"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M35 50H65M35 50L42 38M35 50L42 62"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.4" />
    </svg>
  );
}