"use client";

import { useMemo, useState } from "react";
import Container from "@/components/ui/Container";
import {
  MessageCircle,
  PhoneCall,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const WHATSAPP_PHONE = "5521999999999"; // TODO: troque pelo seu número no formato 55DDDNÚMERO

const SERVICES = [
  { value: "troca-tela", label: "Troca de tela" },
  { value: "troca-bateria", label: "Troca de bateria" },
  { value: "conector", label: "Conector de carga" },
  { value: "software", label: "Software / Formatação" },
  { value: "dados", label: "Recuperação de dados" },
  { value: "outro", label: "Outro" },
];

export default function QuickContact() {
  const [name, setName] = useState("");
  const [device, setDevice] = useState("");
  const [service, setService] = useState(SERVICES[0]?.value ?? "troca-tela");
  const [problem, setProblem] = useState("");

  const serviceLabel = useMemo(() => {
    return (
      SERVICES.find((s) => s.value === service)?.label ?? "Assistência técnica"
    );
  }, [service]);

  const message = useMemo(() => {
    const parts = [
      "Olá! Quero um orçamento 😊",
      name?.trim() ? `Nome: ${name.trim()}` : "",
      device?.trim() ? `Aparelho: ${device.trim()}` : "",
      serviceLabel ? `Serviço: ${serviceLabel}` : "",
      problem?.trim() ? `Problema: ${problem.trim()}` : "",
      "Pode me ajudar com valores e prazo?",
    ].filter(Boolean);

    return parts.join("\n");
  }, [name, device, serviceLabel, problem]);

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
  }, [message]);

  const openWhatsApp = () => {
    if (typeof window === "undefined") return;
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="w-full bg-white py-14">
      <div className="relative w-full overflow-hidden">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#12b8b6]/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-28 -bottom-28 h-96 w-96 rounded-full bg-[#072634]/10"
          aria-hidden="true"
        />

        <Container>
          <div className="rounded-[28px] bg-[#072634] px-6 py-10 text-white shadow-soft ring-1 ring-white/10 sm:px-10">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              {/* Left */}
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-white/70">
                  <span
                    className="h-2 w-2 rounded-full bg-[#12b8b6]"
                    aria-hidden="true"
                  />
                  CONTATO RÁPIDO
                </div>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Fale agora no WhatsApp e{" "}
                  <span className="text-[#12b8b6]">receba um orçamento</span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Envie as informações do seu aparelho e do problema. A gente responde
                  com valores, prazo e disponibilidade — tudo de forma rápida e
                  transparente.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#12b8b6]/20 ring-1 ring-[#12b8b6]/25">
                      <Clock
                        className="h-5 w-5 text-[#7df1ef]"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold">Resposta rápida</div>
                      <div className="text-sm text-white/70">
                        Atendimento no horário comercial.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#12b8b6]/20 ring-1 ring-[#12b8b6]/25">
                      <ShieldCheck
                        className="h-5 w-5 text-[#7df1ef]"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold">Diagnóstico claro</div>
                      <div className="text-sm text-white/70">
                        Sem surpresas no orçamento.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12b8b6] px-6 py-3 text-sm font-extrabold text-white shadow-card hover:brightness-[0.98] active:scale-[0.99] cursor-pointer"
                    aria-label="Abrir conversa no WhatsApp"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Falar no WhatsApp
                  </button>

                  <a
                    href={`tel:+${WHATSAPP_PHONE}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-extrabold text-white ring-1 ring-white/20 hover:bg-white/15 active:scale-[0.99] cursor-pointer"
                    aria-label="Ligar agora"
                  >
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    Ligar agora
                  </a>

                  <a
                    href="#planos"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-extrabold text-white ring-1 ring-white/20 hover:bg-white/15 active:scale-[0.99] cursor-pointer"
                    aria-label="Ver planos"
                  >
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                    Ver planos
                  </a>
                </div>

                <p className="mt-4 text-xs font-semibold text-white/55">
                  Dica: quanto mais detalhes você enviar, mais rápido sai o orçamento.
                </p>
              </div>

              {/* Right: Quick form */}
              <div className="rounded-[26px] bg-white p-6 text-slate-900 shadow-card ring-1 ring-black/5">
                <div className="text-sm font-extrabold">Montar mensagem automática</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Preencha o básico e clique em{" "}
                  <span className="font-extrabold text-slate-900">
                    Enviar no WhatsApp
                  </span>
                  .
                </p>

                <div className="mt-5 grid gap-3">
                  <label className="grid gap-1">
                    <span className="text-xs font-extrabold text-slate-700">
                      Seu nome
                    </span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Guilherme"
                      aria-label="Seu nome"
                      className="h-11 w-full rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 placeholder:text-slate-400 ring-1 ring-black/10 focus:ring-2 focus:ring-[#12b8b6]"
                    />
                  </label>

                  <label className="grid gap-1">
                    <span className="text-xs font-extrabold text-slate-700">
                      Aparelho
                    </span>
                    <input
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
                      placeholder="Ex.: iPhone 13 / Galaxy S22"
                      aria-label="Modelo do aparelho"
                      className="h-11 w-full rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 placeholder:text-slate-400 ring-1 ring-black/10 focus:ring-2 focus:ring-[#12b8b6]"
                    />
                  </label>

                  <label className="grid gap-1">
                    <span className="text-xs font-extrabold text-slate-700">
                      Serviço
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      aria-label="Selecione o serviço"
                      className="h-11 w-full rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 ring-1 ring-black/10 focus:ring-2 focus:ring-[#12b8b6]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="grid gap-1">
                    <span className="text-xs font-extrabold text-slate-700">
                      Descreva o problema
                    </span>
                    <textarea
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder="Ex.: tela trincada e touch falhando"
                      aria-label="Descreva o problema"
                      rows={4}
                      className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 placeholder:text-slate-400 ring-1 ring-black/10 focus:ring-2 focus:ring-[#12b8b6]"
                    />
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={openWhatsApp}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#12b8b6] px-5 text-sm font-extrabold text-white shadow-card hover:brightness-[0.98] active:scale-[0.99] cursor-pointer"
                      aria-label="Enviar mensagem no WhatsApp"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      Enviar no WhatsApp
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center rounded-xl bg-slate-950/5 px-5 text-sm font-extrabold text-slate-900 hover:bg-slate-950/10 active:scale-[0.99] cursor-pointer"
                      aria-label="Abrir WhatsApp em nova aba"
                    >
                      Abrir link direto →
                    </a>
                  </div>

                  <p className="text-xs font-semibold text-slate-500">
                    Ao clicar em <span className="font-extrabold">Enviar no WhatsApp</span>, a
                    mensagem será montada automaticamente e aberta em uma nova aba.
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href="#contato"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#072634] px-6 text-sm font-extrabold text-white shadow-card hover:brightness-[1.05] active:scale-[0.99] cursor-pointer"
                    aria-label="Ver outros canais de contato"
                  >
                    Ver outros canais de contato <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
