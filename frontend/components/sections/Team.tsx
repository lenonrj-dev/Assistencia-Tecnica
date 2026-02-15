import Container from "@/components/ui/Container";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

const TEAM = [
  { name: "Rafael Lima", role: "Técnico em Celulares", img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=900&q=80" },
  { name: "Marina Souza", role: "Diagnóstico & Qualidade", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80" },
  { name: "Bruno Alves", role: "Software & Dados", img: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=900&q=80" },
];

function Social() {
  const base =
    "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer";
  return (
    <div className="mt-4 flex items-center gap-2">
      <a className={base} href="https://facebook.com" target="_blank" rel="noreferrer noopener" aria-label="Facebook">
        <Facebook className="h-4 w-4 text-white" aria-hidden="true" />
      </a>
      <a className={base} href="https://instagram.com" target="_blank" rel="noreferrer noopener" aria-label="Instagram">
        <Instagram className="h-4 w-4 text-white" aria-hidden="true" />
      </a>
      <a className={base} href="https://linkedin.com" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
        <Linkedin className="h-4 w-4 text-white" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Team() {
  return (
    <section id="equipe" className="w-full bg-white py-14">
      <Container>
        <div className="text-center" data-animate="reveal">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-slate-500">
            <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
            NOSSA EQUIPE
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Técnicos especialistas para seu aparelho
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Profissionais com rotina de testes e padrão de qualidade em cada reparo.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3" data-animate-stagger="0.1">
          {TEAM.map((member) => (
            <article
              key={member.name}
              data-animate="reveal"
              className="group overflow-hidden rounded-[26px] bg-[#072634] text-white shadow-card ring-1 ring-white/10 transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={member.img}
                  alt={`Foto de ${member.name}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover motion-safe:transition motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#072634]/85 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-white/75">{member.role}</p>
                <Social />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
