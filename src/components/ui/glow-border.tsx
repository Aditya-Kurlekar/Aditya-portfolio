"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlowBorderProps {
  children: ReactNode;
  className?: string;
}

export function GlowBorder({
  children,
  className,
}: GlowBorderProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden",
        className
      )}
    >
      <div className="relative z-10 rounded-[calc(inherit_-_1px)] bg-card/50 backdrop-blur-xl border border-border/50">
        {children}
      </div>
    </div>
  );
}