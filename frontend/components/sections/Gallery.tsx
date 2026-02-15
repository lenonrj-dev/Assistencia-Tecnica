"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { getGsap } from "@/components/animations/gsapClient";
import { usePrefersReducedMotion } from "@/components/animations/usePrefersReducedMotion";
import { X } from "lucide-react";
import Image from "next/image";

const IMAGES = [
  "https://images.unsplash.com/photo-1576613109753-27804de2cba8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVwYXJvJTIwY2VsdWxhcmVzfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1731391777974-18f9adb69490?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmVwYXJvJTIwY2VsdWxhcmVzfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1663047430590-f2947119c3f0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmVwYXJvJTIwY2VsdWxhcmVzfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1609529669235-c07e4e1bd6e9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGVsZWZvbmUlMjBxdWVicmFkb3xlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1595428119786-064b38f74cac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJlcGFybyUyMGNlbHVsYXJlc3xlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1746005718004-1f992c399428?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHJlcGFybyUyMGNlbHVsYXJlc3xlbnwwfHwwfHx8MA%3D%3D",
];

export default function Gallery() {
  const reduce = usePrefersReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const modalRootRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const requestClose = useCallback(async () => {
    if (!open) return;
    if (closing) return;

    setClosing(true);

    if (reduce) {
      setOpen(null);
      setClosing(false);
      return;
    }

    const root = modalRootRef.current;
    const overlay = overlayRef.current;
    const dialog = dialogRef.current;

    if (!root || !overlay || !dialog) {
      setOpen(null);
      setClosing(false);
      return;
    }

    const { gsap } = await getGsap();

    gsap.killTweensOf([overlay, dialog]);

    await new Promise<void>((resolve) => {
      gsap.context(() => {
        gsap
          .timeline({
            defaults: { ease: "power2.inOut" },
            onComplete: () => resolve(),
          })
          .to(dialog, { autoAlpha: 0, y: 10, scale: 0.985, duration: 0.18 }, 0)
          .to(overlay, { autoAlpha: 0, duration: 0.16 }, 0);
      }, root);
    });

    setOpen(null);
    setClosing(false);
  }, [closing, open, reduce]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") void requestClose();
    };

    lastFocusRef.current = document.activeElement as HTMLElement | null;
    window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusRef.current?.focus?.();
    };
  }, [open, requestClose]);

  useEffect(() => {
    if (!open) return;
    if (reduce) return;

    const root = modalRootRef.current;
    const overlay = overlayRef.current;
    const dialog = dialogRef.current;
    if (!root || !overlay || !dialog) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    (async () => {
      const { gsap } = await getGsap();
      if (cancelled) return;

      ctx = gsap.context(() => {
        gsap.killTweensOf([overlay, dialog]);
        gsap.set(overlay, { autoAlpha: 0 });
        gsap.set(dialog, { autoAlpha: 0, y: 10, scale: 0.985 });

        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .to(overlay, { autoAlpha: 1, duration: 0.18 }, 0)
          .to(dialog, { autoAlpha: 1, y: 0, scale: 1, duration: 0.22 }, 0.02);
      }, root);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
      ctx = null;
    };
  }, [open, reduce]);

  return (
    <section id="galeria" className="w-full bg-[var(--surface)] py-14">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div data-animate="reveal">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-slate-500">
              <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
              GALERIA
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Veja alguns trabalhos e bastidores
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Reparos reais, bancada organizada e testes pós-serviço. Transparência no processo do início ao fim.
            </p>
          </div>

          <div className="hidden lg:block" data-animate="reveal">
            <Button href="#contato" variant="ghost" withArrow ariaLabel="Agendar atendimento">
              Agendar atendimento
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-animate-stagger="0.09">
          {IMAGES.map((src, idx) => (
            <figure
              key={src}
              data-animate="reveal"
              className="group relative overflow-hidden rounded-[26px] bg-slate-100 ring-1 ring-black/5 shadow-soft"
            >
              <button
                type="button"
                onClick={() => setOpen(src)}
                className="relative block w-full text-left transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 active:scale-[0.99]"
                aria-label={`Abrir imagem ${idx + 1} em tamanho maior`}
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={src}
                    alt={`Foto de reparo ${idx + 1}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 motion-safe:transition motion-safe:duration-300 group-hover:opacity-100" />
              </button>

              <figcaption className="pointer-events-none absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 motion-safe:transition motion-safe:duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-extrabold text-white ring-1 ring-white/20">
                  <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
                  Reparos e manutenção
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {open ? (
          <div
            ref={modalRootRef}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <button
              ref={overlayRef}
              type="button"
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => void requestClose()}
              aria-label="Fechar imagem"
              disabled={closing}
            />

            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Imagem ampliada"
              className="relative w-full max-w-5xl overflow-hidden rounded-[28px] bg-black/30 ring-1 ring-white/15 shadow-2xl"
            >
              <Image
                src={open}
                alt="Imagem ampliada"
                width={1600}
                height={1000}
                sizes="100vw"
                className="h-auto max-h-[82vh] w-full bg-black object-contain"
              />

              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent"
                aria-hidden="true"
              />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => void requestClose()}
                className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15 active:scale-[0.98]"
                aria-label="Fechar"
                disabled={closing}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
