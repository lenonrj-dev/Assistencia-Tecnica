import Container from "@/components/ui/Container";
import { Star } from "lucide-react";
import Button from "@/components/ui/Button";

const TESTIMONIALS = [
  {
    name: "Camila R.",
    role: "Troca de tela (iPhone)",
    text: "Atendimento rápido e super claro. Me explicaram tudo, fizeram testes e entregaram com garantia. Recomendo demais.",
  },
  {
    name: "João P.",
    role: "Conector de carga (Android)",
    text: "Achei que era perda total. Resolveram o problema no mesmo dia e o orçamento foi justo. Excelente serviço!",
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-1" aria-label="Avaliação 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 text-[#12b8b6]" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="w-full bg-white py-14">
      <Container>
        <div className="rounded-[28px] bg-[#072634] px-6 py-10 text-white shadow-soft sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div data-animate="reveal">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
                DEPOIMENTOS
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                O que nossos clientes dizem
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Experiência real com manutenção de celulares, do diagnóstico até a entrega.
              </p>
            </div>

            <div data-animate="reveal">
              <Button href="#contato" variant="primary" withArrow ariaLabel="Solicitar atendimento">
              Solicitar atendimento
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2" data-animate-stagger="0.1">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                data-animate="reveal"
                className="rounded-[26px] bg-white/10 p-7 ring-1 ring-white/15 transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
              >
                <Stars />
                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  “{t.text}”
                </p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-extrabold">{t.name}</div>
                    <div className="text-xs font-semibold text-white/70">{t.role}</div>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#12b8b6]/20 ring-1 ring-[#12b8b6]/25">
                    <span className="text-lg font-extrabold text-[#7df1ef]" aria-hidden="true">✓</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
