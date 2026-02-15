"use client";

import { useRef, type ReactNode } from "react";
import { useRevealOnScroll } from "@/components/animations/useRevealOnScroll";

export default function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useRevealOnScroll(ref);

  return <div ref={ref}>{children}</div>;
}

