"use client";

import { useState, type FormEvent } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";

export default function Hero() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();

    const message = `Olá! Gostaria de um orçamento.\n\nNome: ${name || "-"}\nEmail: ${
      email || "-"
    }\nServiço: ${service || "-"}`;

    setSending(true);
    try {
      window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    } finally {
      // Give the UI a chance to render the loading state before reverting.
      window.setTimeout(() => setSending(false), 300);
    }
  };

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative isolate overflow-hidden bg-[#061f2b]">
        <Image
          src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80"
          alt="Técnico realizando reparo em placa eletrônica"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061f2b]/95 via-[#061f2b]/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(900px_500px_at_10%_0%,rgba(18,184,182,0.22),transparent_60%)]"
          aria-hidden="true"
        />

        <Container className="relative py-20 md:py-24 lg:py-28">
          <div className="max-w-3xl text-white">
            <div
              data-animate="reveal"
              data-animate-once="true"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-extrabold tracking-widest text-white ring-1 ring-white/15"
            >
              <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
              ORÇAMENTO RÁPIDO
            </div>

            <h1
              data-animate="reveal"
              data-animate-once="true"
              className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Reparo de celulares e computadores com padrão técnico e garantia.
            </h1>

            <p
              data-animate="reveal"
              data-animate-once="true"
              className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              Diagnóstico claro, peças de qualidade e testes completos. Atendimento ágil e transparente do início ao fim.
            </p>

            <div
              data-animate="reveal"
              data-animate-once="true"
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                href="#contato"
                variant="primary"
                withArrow
                ariaLabel="Solicitar orçamento"
                className="px-7 py-3.5 text-base"
              >
                Solicitar orçamento
              </Button>
              <Button
                href="#servicos"
                variant="outline"
                withArrow
                ariaLabel="Ver serviços"
                className="px-7 py-3.5 text-base"
              >
                Ver serviços
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative -mt-10 pb-16 md:-mt-14 md:pb-20">
        <div
          data-animate="reveal"
          data-animate-once="true"
          className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-sm font-extrabold tracking-wide text-slate-900">
                Agende pelo WhatsApp
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Preencha abaixo e envie. Respondemos com valores e disponibilidade.
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="mt-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:items-end">
              <div>
                <label
                  htmlFor="hero-name"
                  className="text-xs font-extrabold tracking-wide text-slate-700"
                >
                  Seu nome
                </label>
                <input
                  id="hero-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Digite seu nome"
                  className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#12b8b6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="hero-email"
                  className="text-xs font-extrabold tracking-wide text-slate-700"
                >
                  Seu email
                </label>
                <input
                  id="hero-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="email@exemplo.com"
                  className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#12b8b6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="hero-service"
                  className="text-xs font-extrabold tracking-wide text-slate-700"
                >
                  Serviço
                </label>
                <select
                  id="hero-service"
                  name="service"
                  className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 focus-visible:ring-2 focus-visible:ring-[#12b8b6] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Selecione…
                  </option>
                  <option value="Reparo de Smartphone">Reparo de Smartphone</option>
                  <option value="Manutenção de PC/Laptop">Manutenção de PC/Laptop</option>
                  <option value="Troca de Tela">Troca de Tela</option>
                  <option value="Recuperação de Dados">Recuperação de Dados</option>
                </select>
              </div>

              <div className="pt-2 lg:pt-0">
                <Button
                  type="submit"
                  disabled={sending}
                  variant="dark"
                  withArrow
                  ariaLabel="Enviar para WhatsApp"
                  className="w-full justify-center py-3.5"
                >
                  {sending ? (
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-4 w-4 rounded-full border-2 border-white/25 border-t-white animate-spin"
                        aria-hidden="true"
                      />
                      Enviando…
                    </span>
                  ) : (
                    "Enviar"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
