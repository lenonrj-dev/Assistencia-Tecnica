import Container from "@/components/ui/Container";
import { Smartphone, Tablet, Laptop, Database, Usb, Cog } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

const SERVICES = [
  { icon: Smartphone, title: "Troca de Tela", desc: "LCD/OLED, vidro e touch com alinhamento e testes." },
  { icon: Usb, title: "Conector de Carga", desc: "Problemas ao carregar, entrada folgada ou mau contato." },
  { icon: Cog, title: "Software & Desempenho", desc: "Atualização, formatação, otimização e remoção de travamentos." },
  { icon: Database, title: "Recuperação de Dados", desc: "Backup, migração e recuperação em casos possíveis." },
  { icon: Tablet, title: "Tablets & iPads", desc: "Bateria, tela, conectores e diagnósticos avançados." },
  { icon: Laptop, title: "Notebook (Básico)", desc: "Limpeza, SSD, formatação e manutenção preventiva." },
];

export default function Services() {
  return (
    <section id="servicos" className="w-full bg-white py-14">
      <Container>
        <div className="rounded-[28px] bg-[#072634] px-5 py-10 text-white shadow-soft sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.55fr]">
            <div className="max-w-md" data-animate="reveal">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
                SERVIÇOS
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Confira nossos melhores reparos na cidade
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Atendimento ágil, diagnóstico objetivo e execução técnica. Se você precisa
                de manutenção de celular, nós cuidamos do seu aparelho do jeito certo.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
                </span>
                <div className="text-sm font-semibold text-white/80">
                  Orçamento rápido via WhatsApp e agendamento.
                </div>
              </div>
            </div>

            <div className="relative">
              {/* floating plus button like template */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#12b8b6] shadow-card ring-4 ring-[#072634]">
                  <span className="text-2xl font-extrabold leading-none text-white" aria-hidden="true">
                    +
                  </span>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-animate-stagger="0.09">
                {SERVICES.map((s) => (
                  <article
                    key={s.title}
                    data-animate="reveal"
                    className="rounded-2xl bg-white px-6 py-7 text-slate-900 shadow-card ring-1 ring-black/5 transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#12b8b6]/15 ring-1 ring-[#12b8b6]/25">
                      <s.icon className="h-6 w-6 text-[#0e8f8d]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>

                    <a
                      href={whatsappUrl(`Olá! Quero solicitar um orçamento para: ${s.title}.`)}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#0e8f8d] hover:underline cursor-pointer"
                      aria-label={`Solicitar ${s.title}`}
                    >
                      Solicitar agora <span aria-hidden="true">→</span>
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
