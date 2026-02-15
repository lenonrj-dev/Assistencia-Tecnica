import Container from "@/components/ui/Container";
import { HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Quanto tempo leva um reparo?",
    a: "Depende do serviço e do modelo. Muitos reparos comuns (tela/bateria) podem ser feitos no mesmo dia após a confirmação do orçamento.",
  },
  {
    q: "Tem garantia?",
    a: "Sim. Você recebe garantia do serviço conforme o tipo de reparo e peça utilizada, com registro do atendimento.",
  },
  {
    q: "Vocês fazem orçamento pelo WhatsApp?",
    a: "Sim. Envie o modelo do aparelho e o problema. Se possível, envie fotos/vídeo para uma triagem mais rápida.",
  },
  {
    q: "Meus dados ficam seguros?",
    a: "Tratamos seus dados com cuidado. Quando necessário, orientamos backup antes do reparo e seguimos boas práticas de privacidade.",
  },
];

export default function FAQ() {
  return (
    <section className="w-full bg-white py-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div
            className="relative overflow-hidden rounded-[28px] bg-[#f6fbfb] p-6 ring-1 ring-black/5 shadow-soft"
            data-animate="reveal"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-slate-500">
              <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
              DÚVIDAS FREQUENTES
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Perguntas que todo mundo faz
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Respostas rápidas para você decidir com segurança. Se quiser, chama no WhatsApp e a gente te orienta.
            </p>

            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#12b8b6]/15 ring-1 ring-[#12b8b6]/25">
                <HelpCircle className="h-6 w-6 text-[#0e8f8d]" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-slate-900">Atendimento humanizado</div>
                <div className="text-sm text-slate-600">Você entende o problema antes do reparo.</div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-[#12b8b6]/15" aria-hidden="true" />
          </div>

          <div className="grid gap-4" data-animate-stagger="0.08">
            {FAQS.map((f) => (
              <details
                key={f.q}
                data-animate="reveal"
                className="group rounded-2xl bg-white p-5 ring-1 ring-black/5 shadow-card open:shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-slate-900">
                  <span>{f.q}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/5 text-slate-900 group-open:bg-[#12b8b6] group-open:text-white">
                    <span className="text-lg leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
