import Container from "@/components/ui/Container";
import { Shield, Users, Lock } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "Assistência confiável",
    desc: "Processo transparente, diagnóstico claro e reparo com garantia.",
  },
  {
    icon: Users,
    title: "Equipe experiente",
    desc: "Técnicos especializados em iPhone, Android, tablets e notebooks.",
  },
  {
    icon: Lock,
    title: "Segurança nos dados",
    desc: "Cuidado extra com privacidade e manuseio durante o serviço.",
  },
];

export default function FeatureCards() {
  return (
    <section className="w-full bg-white py-10">
      <Container>
        <div className="grid gap-5 md:grid-cols-3" data-animate-stagger="0.09">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              data-animate="reveal"
              className="rounded-2xl bg-[#072634] p-6 text-white shadow-card"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                  <f.icon className="h-6 w-6 text-[#7df1ef]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">
                    {f.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
