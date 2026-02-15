"use client";

import { getGsap } from "@/components/animations/gsapClient";

type EnterExitOptions = {
  y?: number;
  duration?: number;
  ease?: string;
};

export async function animateIn(el: HTMLElement, opts: EnterExitOptions = {}) {
  const { gsap } = await getGsap();
  const y = opts.y ?? 10;
  const duration = opts.duration ?? 0.18;
  const ease = opts.ease ?? "power2.out";

  return new Promise<void>((resolve) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y },
      {
        autoAlpha: 1,
        y: 0,
        duration,
        ease,
        overwrite: "auto",
        onComplete: () => resolve(),
      }
    );
  });
}

export async function animateOut(el: HTMLElement, opts: EnterExitOptions = {}) {
  const { gsap } = await getGsap();
  const y = opts.y ?? 10;
  const duration = opts.duration ?? 0.14;
  const ease = opts.ease ?? "power2.in";

  return new Promise<void>((resolve) => {
    gsap.to(el, {
      autoAlpha: 0,
      y,
      duration,
      ease,
      overwrite: "auto",
      onComplete: () => resolve(),
    });
  });
}

