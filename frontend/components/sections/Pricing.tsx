import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Diagnóstico",
    price: "R$ 0",
    desc: "Avaliação inicial e orientação do melhor caminho.",
    items: ["Triagem rápida", "Orçamento transparente", "Sem compromisso"],
    featured: false,
  },
  {
    name: "Reparo Premium",
    price: "Sob consulta",
    desc: "Reparo com peças selecionadas e testes completos.",
    items: ["Peças de qualidade", "Testes pós-reparo", "Garantia do serviço"],
    featured: true,
  },
  {
    name: "Manutenção Preventiva",
    price: "A partir de R$ 79",
    desc: "Limpeza, ajustes e otimização para prolongar a vida útil.",
    items: ["Checagem geral", "Otimização", "Recomendações técnicas"],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="planos" className="w-full bg-white py-14">
      <Container>
        <div className="text-center" data-animate="reveal">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-slate-500">
            <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
            NOSSOS PLANOS
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Planos e valores pensados para você
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Você escolhe o nível de atendimento, e nós entregamos com padrão técnico e garantia.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3" data-animate-stagger="0.1">
          {PLANS.map((p) => (
            <div
              key={p.name}
              data-animate="reveal"
              className={`rounded-[26px] p-7 ring-1 shadow-card ${
                p.featured
                  ? "bg-[#072634] text-white ring-white/15"
                  : "bg-white text-slate-900 ring-black/5"
              } transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-extrabold tracking-wide">
                  {p.name}
                </div>
                {p.featured ? (
                  <span className="rounded-full bg-[#12b8b6] px-3 py-1 text-xs font-extrabold text-white">
                    Mais escolhido
                  </span>
                ) : null}
              </div>

              <div className="mt-4 text-3xl font-extrabold">
                {p.price}
              </div>
              <p className={`mt-2 text-sm leading-relaxed ${p.featured ? "text-white/75" : "text-slate-600"}`}>
                {p.desc}
              </p>

              <ul className="mt-6 grid gap-3">
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm font-semibold">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                        p.featured ? "bg-white/10 ring-1 ring-white/15" : "bg-[#12b8b6]/15 ring-1 ring-[#12b8b6]/20"
                      }`}
                      aria-hidden="true"
                    >
                      <Check className={`h-4 w-4 ${p.featured ? "text-[#7df1ef]" : "text-[#0e8f8d]"}`} />
                    </span>
                    <span className={p.featured ? "text-white/90" : "text-slate-700"}>{it}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button
                  href="#contato"
                  variant={p.featured ? "primary" : "primary"}
                  withArrow
                  ariaLabel={`Solicitar ${p.name}`}
                  className="w-full justify-center"
                >
                  Solicitar orçamento
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
