"use client";

import type { gsap as GsapType } from "gsap";

let scrollTriggerRegistered = false;
let scrollTriggerModule: typeof import("gsap/ScrollTrigger") | null = null;

export async function getGsap() {
  const { gsap } = (await import("gsap")) as { gsap: typeof GsapType };

  if (!scrollTriggerRegistered) {
    scrollTriggerModule = (await import("gsap/ScrollTrigger")) as typeof import("gsap/ScrollTrigger");
    gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);
    scrollTriggerRegistered = true;
  }

  if (!scrollTriggerModule) {
    scrollTriggerModule = (await import("gsap/ScrollTrigger")) as typeof import("gsap/ScrollTrigger");
  }

  return { gsap, ScrollTrigger: scrollTriggerModule.ScrollTrigger };
}

