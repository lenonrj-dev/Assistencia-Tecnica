import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { CheckCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="sobre" className="w-full bg-[var(--surface)] py-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative" data-animate="reveal">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 w-full overflow-hidden rounded-3xl shadow-soft ring-1 ring-black/5">
                <Image
                  src="https://plus.unsplash.com/premium_photo-1663045633178-69156beda8d8?w=800&auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVwYXJvJTIwY2VsdWxhcmVzfGVufDB8fDB8fHww"
                  alt="Técnico realizando reparo"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 h-64 w-full overflow-hidden rounded-3xl shadow-soft ring-1 ring-black/5">
                <Image
                  src="https://images.unsplash.com/photo-1731391747600-4d0f478b2184?q=80&w=1267&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Placa eletrônica em bancada"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#12b8b6] text-white shadow-soft ring-4 ring-white motion-safe:animate-[pulse_6s_ease-in-out_infinite]">
              <span className="text-3xl font-extrabold">5+</span>
              <span className="text-xs text-center leading-tight font-semibold">Anos de experiência</span>
            </div>

            <div className="absolute -bottom-6 -left-6 text-[#12b8b6] opacity-20" aria-hidden="true">
              <svg width="100" height="100" fill="currentColor" focusable="false" aria-hidden="true">
                <pattern id="aboutDots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="2" />
                </pattern>
                <rect width="100" height="100" fill="url(#aboutDots)" />
              </svg>
            </div>
          </div>

          <div data-animate="reveal">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-slate-500">
              <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
              SOBRE NÓS
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Qualidade, transparência e teste em cada etapa do reparo.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Nosso foco é resolver o problema com segurança: diagnóstico objetivo, execução técnica e entrega com garantia.
            </p>

            <div className="mt-8 grid gap-6">
              <div className="flex gap-4">
                <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-black/5 shadow-card">
                  <CheckCircle className="h-6 w-6 text-[#0e8f8d]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Preço justo e explicação clara</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Você entende o que será feito antes do reparo, sem surpresas e com orçamento transparente.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-black/5 shadow-card">
                  <ShieldCheck className="h-6 w-6 text-[#0e8f8d]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Reparo confiável e garantia</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Trabalhamos com rotina de testes e boas práticas para garantir desempenho e durabilidade.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button href="#servicos" variant="primary" withArrow ariaLabel="Ver serviços">
                Descubra mais
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
