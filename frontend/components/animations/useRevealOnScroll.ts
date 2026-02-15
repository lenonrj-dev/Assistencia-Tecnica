"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { getGsap } from "@/components/animations/gsapClient";
import { usePrefersReducedMotion } from "@/components/animations/usePrefersReducedMotion";

type Options = {
  selector?: string;
  start?: string;
  y?: number;
  duration?: number;
  ease?: string;
  stagger?: number;
};

function num(value: string | undefined, fallback: number) {
  if (!value) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function markRevealReady() {
  const root = document.documentElement;
  root.dataset.revealReady = "true";
  delete root.dataset.revealInit;
}

export function useRevealOnScroll(
  scopeRef: RefObject<HTMLElement | null>,
  options: Options = {}
) {
  const reduce = usePrefersReducedMotion();
  const selector = options.selector ?? '[data-animate="reveal"], [data-reveal]';
  const start = options.start ?? "top 85%";
  const yDefault = options.y ?? 24;
  const durationDefault = options.duration ?? 0.7;
  const easeDefault = options.ease ?? "power2.out";
  const staggerDefault = options.stagger ?? 0.1;

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    (async () => {
      const { gsap, ScrollTrigger } = await getGsap();
      if (cancelled) return;

      if (reduce) {
        // Don't keep content hidden when the user prefers reduced motion.
        markRevealReady();
        return;
      }

      ctx = gsap.context(() => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, scope);
        if (targets.length === 0) {
          markRevealReady();
          return;
        }

        const staggerGroups = gsap.utils.toArray<HTMLElement>("[data-animate-stagger]", scope);
        const grouped = new Set<HTMLElement>();

        // Grouped reveals: animate children with stagger when the group enters.
        staggerGroups.forEach((group) => {
          const items = gsap
            .utils
            .toArray<HTMLElement>(selector, group)
            .filter((el) => el.closest("[data-animate-stagger]") === group);

          if (items.length === 0) return;
          items.forEach((el) => grouped.add(el));

          const y = num(group.dataset.animateY, yDefault);
          const duration = num(group.dataset.animateDuration, durationDefault);
          const ease = group.dataset.animateEase ?? easeDefault;
          const startLocal = group.dataset.animateStart ?? start;
          const stagger = num(group.dataset.animateStagger, staggerDefault);
          const once = group.dataset.animateOnce !== "false";

          gsap.set(items, { autoAlpha: 0, y, willChange: "transform,opacity" });

          const tl = gsap.timeline({ paused: true });
          tl.to(items, {
            autoAlpha: 1,
            y: 0,
            duration,
            ease,
            stagger: { each: stagger, from: "start" },
            overwrite: "auto",
          }).set(items, { clearProps: "will-change" });

          ScrollTrigger.create({
            trigger: group,
            start: startLocal,
            onEnter: () => tl.play(0),
            onEnterBack: () => tl.play(0),
            onLeaveBack: () => {
              if (once) return;
              tl.reverse();
            },
          });
        });

        // Single reveals: animate each element individually.
        const singles = targets.filter((el) => !grouped.has(el));
        singles.forEach((el) => {
          const y = num(el.dataset.animateY, yDefault);
          const duration = num(el.dataset.animateDuration, durationDefault);
          const ease = el.dataset.animateEase ?? easeDefault;
          const startLocal = el.dataset.animateStart ?? start;
          const once = el.dataset.animateOnce !== "false";

          gsap.set(el, { autoAlpha: 0, y, willChange: "transform,opacity" });

          const tween = gsap.to(el, {
            autoAlpha: 1,
            y: 0,
            duration,
            ease,
            paused: true,
            overwrite: "auto",
            onComplete: () => {
              gsap.set(el, { clearProps: "will-change" });
            },
          });

          ScrollTrigger.create({
            trigger: el,
            start: startLocal,
            onEnter: () => tween.play(0),
            onEnterBack: () => tween.play(0),
            onLeaveBack: () => {
              if (once) return;
              tween.reverse();
            },
          });
        });

        // GSAP took over; stop initial CSS hiding.
        markRevealReady();

        // Refresh ScrollTrigger after layout-affecting resources load.
        let refreshTimer: number | null = null;
        const scheduleRefresh = () => {
          if (refreshTimer) window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
        };

        const imgs = Array.from(scope.querySelectorAll<HTMLImageElement>("img"));
        imgs.forEach((img) => {
          if (img.complete) return;
          img.addEventListener("load", scheduleRefresh, { once: true });
          img.addEventListener("error", scheduleRefresh, { once: true });
        });

        if ("fonts" in document) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (document as any).fonts?.ready?.then?.(scheduleRefresh).catch?.(() => {});
        }

        // One extra refresh after the first frame.
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, scope);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
      ctx = null;
    };
  }, [scopeRef, reduce, selector, start, yDefault, durationDefault, easeDefault, staggerDefault]);
}
