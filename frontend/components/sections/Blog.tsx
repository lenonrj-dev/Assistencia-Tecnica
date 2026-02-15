import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Image from "next/image";

const POSTS = [
  {
    title: "Como evitar que a bateria do celular vicie",
    desc: "Boas práticas de carregamento, calor e hábitos que prolongam a vida útil.",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Tela trincada: quando vale trocar só o vidro?",
    desc: "Entenda diferenças entre vidro, touch e display para decidir com segurança.",
    img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Seu celular está lento? 7 ajustes que ajudam",
    desc: "Limpeza, armazenamento, apps e configurações para melhorar desempenho.",
    img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Blog() {
  return (
    <section className="w-full bg-white py-14">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div data-animate="reveal">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-slate-500">
              <span className="h-2 w-2 rounded-full bg-[#12b8b6]" aria-hidden="true" />
              BLOG
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Dicas e conteúdo técnico
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Conteúdo direto para você cuidar melhor do aparelho e evitar problemas recorrentes.
            </p>
          </div>

          <div data-animate="reveal">
            <Button href="#contato" variant="ghost" withArrow ariaLabel="Falar com a assistência">
              Ver tudo
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3" data-animate-stagger="0.1">
          {POSTS.map((p) => (
            <article
              key={p.title}
              data-animate="reveal"
              className="overflow-hidden rounded-[26px] bg-white ring-1 ring-black/5 shadow-soft transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-base font-extrabold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
                <a
                  href="https://www.instagram.com/gracessoriosloja01/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#0e8f8d] hover:underline cursor-pointer"
                  aria-label={`Ler matéria: ${p.title}`}
                >
                  Ler matéria <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
