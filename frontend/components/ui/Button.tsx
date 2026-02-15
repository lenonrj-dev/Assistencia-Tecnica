"use client";

import { ArrowRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

type Variant = "primary" | "dark" | "ghost" | "outline";

function base(variant: Variant) {
  const common =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-60";
  if (variant === "primary")
    return `${common} bg-[#12b8b6] text-white hover:brightness-[0.98] shadow-card`;
  if (variant === "dark")
    return `${common} bg-[#072634] text-white hover:brightness-[1.03] shadow-card`;
  if (variant === "outline")
    return `${common} bg-white/10 text-white ring-1 ring-white/35 hover:bg-white/15`;
  return `${common} bg-transparent text-slate-900 hover:bg-slate-950/5`;
}

export default function Button({
  children,
  href,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  withArrow = false,
  className = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();
  const staticMotion = reduce || disabled;
  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <m.span
          aria-hidden="true"
          className="-mr-0.5 inline-flex"
          variants={{
            rest: { x: 0 },
            hover: { x: staticMotion ? 0 : 4 },
            tap: { x: staticMotion ? 0 : 2 },
          }}
          transition={
            staticMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 520, damping: 34 }
          }
        >
          <ArrowRight className="h-4 w-4" />
        </m.span>
      ) : null}
    </>
  );

  const cls = `${base(variant)} ${className}`;
  const transition = staticMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 520, damping: 34, mass: 0.55 };

  const variants = {
    rest: { scale: 1, y: 0 },
    hover: { scale: staticMotion ? 1 : 1.02, y: staticMotion ? 0 : -1 },
    tap: { scale: staticMotion ? 1 : 0.98, y: 0 },
  };

  if (href) {
    return (
      <m.a
        href={href}
        target={target}
        rel={rel}
        className={cls}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap="tap"
        variants={variants}
        transition={transition}
      >
        {content}
      </m.a>
    );
  }

  return (
    <m.button
      type={type}
      onClick={onClick}
      className={cls}
      aria-label={ariaLabel}
      disabled={disabled}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      variants={variants}
      transition={transition}
    >
      {content}
    </m.button>
  );
}
