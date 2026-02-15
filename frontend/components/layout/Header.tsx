"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { getGsap } from "@/components/animations/gsapClient";
import { usePrefersReducedMotion } from "@/components/animations/usePrefersReducedMotion";
import { whatsappUrl } from "@/lib/whatsapp";
import {
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  Clock3,
  Search,
  Menu,
  X,
  Wrench,
} from "lucide-react";

const NAV = [
  { label: "Início", href: "#" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Planos", href: "#planos" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

function IconPill({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-white/95">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
        {icon}
      </span>
      <span className="hidden sm:inline">{label}</span>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [renderMobile, setRenderMobile] = useState(false);
  const [closing, setClosing] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const reduce = usePrefersReducedMotion();
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const closeMenu = useCallback(async () => {
    if (!open) return;
    if (closing) return;

    if (reduce) {
      setOpen(false);
      setRenderMobile(false);
      return;
    }

    const el = mobileRef.current;
    if (!el) {
      setOpen(false);
      setRenderMobile(false);
      return;
    }

    setClosing(true);
    const { gsap } = await getGsap();
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-mobile-item]"));

    gsap.killTweensOf([el, ...items]);
    gsap.set(el, { height: el.offsetHeight });

    await new Promise<void>((resolve) => {
      gsap
        .timeline({
          defaults: { ease: "power2.inOut" },
          onComplete: () => resolve(),
        })
        .to(items, { autoAlpha: 0, y: -8, duration: 0.16, stagger: { each: 0.03, from: "end" } }, 0)
        .to(el, { height: 0, autoAlpha: 0, duration: 0.2 }, 0.02);
    });

    setOpen(false);
    setRenderMobile(false);
    setClosing(false);
  }, [closing, open, reduce]);

  const toggleMenu = useCallback(() => {
    if (open) {
      void closeMenu();
      return;
    }
    setRenderMobile(true);
    setOpen(true);
  }, [closeMenu, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") void closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu, open]);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!renderMobile) return;
    if (!open) return;
    if (reduce) return;

    const el = mobileRef.current;
    if (!el) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    (async () => {
      const { gsap } = await getGsap();
      if (cancelled) return;

      ctx = gsap.context(() => {
        const items = Array.from(el.querySelectorAll<HTMLElement>("[data-mobile-item]"));

        gsap.killTweensOf([el, ...items]);
        gsap.set(el, { height: 0, autoAlpha: 0 });
        gsap.set(items, { autoAlpha: 0, y: -8 });

        const targetHeight = el.scrollHeight;
        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .to(el, { height: targetHeight, autoAlpha: 1, duration: 0.22 }, 0)
          .to(items, { autoAlpha: 1, y: 0, duration: 0.26, stagger: 0.06 }, 0.04)
          .add(() => {
            gsap.set(el, { height: "auto" });
          });
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
      ctx = null;
    };
  }, [open, reduce, renderMobile]);

  return (
    <header className="w-full" data-animate="reveal" data-animate-once="true">
      {/* Top bar (monochrome) */}
      <div className="w-full bg-[#072634]">
        <Container className="py-2">
          <div className="flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-wide text-white/90">
                Siga:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-3 md:justify-end">
              <IconPill icon={<Phone className="h-4 w-4" />} label="+55 (21) 99999-9999" />
              <IconPill icon={<Mail className="h-4 w-4" />} label="contato@exemplo.com" />
              <IconPill icon={<Clock3 className="h-4 w-4" />} label="Seg–Sáb (8h–20h)" />
            </div>
          </div>
        </Container>
      </div>

      {/* Main navbar */}
      <div className="w-full bg-white">
        <Container>
          <div className="flex items-center justify-between gap-4 py-4">
            <Link href="#" className="flex items-center gap-2" aria-label="Ir para o início">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#12b8b6]/15 ring-1 ring-[#12b8b6]/25">
                <Wrench className="h-5 w-5 text-[#12b8b6]" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <div className="text-lg font-extrabold tracking-tight text-slate-900">
                  REPARO
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  Assistência Técnica
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
              {NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center">
                {searchOpen ? (
                  <div className="flex items-center gap-2 rounded-full bg-slate-950/5 px-3 py-2 text-slate-700 ring-1 ring-black/10">
                    <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      placeholder="Buscar…"
                      aria-label="Buscar no site"
                      className="w-56 bg-transparent text-sm font-semibold text-slate-800 placeholder:text-slate-500 focus-visible:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-950/10 cursor-pointer"
                      aria-label="Fechar busca"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className="h-10 w-10 items-center justify-center rounded-full bg-slate-950/5 text-slate-700 hover:bg-slate-950/10 lg:inline-flex cursor-pointer"
                    aria-label="Pesquisar"
                  >
                    <Search className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="hidden lg:block">
                <Button
                  href={whatsappUrl("Olá! Quero falar com a assistência e solicitar um orçamento.")}
                  target="_blank"
                  rel="noreferrer noopener"
                  variant="primary"
                  withArrow
                  ariaLabel="Falar com a assistência pelo WhatsApp"
                >
                  Falar agora
                </Button>
              </div>

              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/5 text-slate-800 hover:bg-slate-950/10 lg:hidden cursor-pointer"
                aria-label={open ? "Fechar menu" : "Abrir menu"}
                aria-controls="mobile-menu"
                aria-expanded={open}
                onClick={toggleMenu}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile menu */}
        {renderMobile ? (
          <div
            id="mobile-menu"
            ref={mobileRef}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-3">
                {NAV.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    data-mobile-item
                    onClick={() => void closeMenu()}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-950/5 cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2" data-mobile-item>
                  <Button
                    href="#contato"
                    variant="dark"
                    withArrow
                    ariaLabel="Solicitar orçamento"
                  >
                    Solicitar orçamento
                  </Button>
                </div>
              </div>
            </Container>
          </div>
        ) : null}
      </div>
    </header>
  );
}
