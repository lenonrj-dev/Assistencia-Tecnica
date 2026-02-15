import Container from "@/components/ui/Container";
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contato" className="w-full bg-[#061f2b] text-white">
      <Container>
        <div
          className="grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]"
          data-animate="reveal"
          data-animate-once="true"
        >
          <div>
            <div className="text-xl font-extrabold tracking-tight">REPARO</div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Assistência técnica focada em manutenção de celulares: tela, bateria, conector, software e dados.
              Atendimento rápido, garantia e transparência no processo.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/15 cursor-pointer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-sm font-extrabold tracking-wide">Links</div>
            <nav className="mt-4 grid gap-2 text-sm font-semibold text-white/75" aria-label="Links do rodapé">
              <a className="hover:text-white cursor-pointer" href="#sobre">Sobre</a>
              <a className="hover:text-white cursor-pointer" href="#servicos">Serviços</a>
              <a className="hover:text-white cursor-pointer" href="#planos">Planos</a>
              <a className="hover:text-white cursor-pointer" href="#galeria">Galeria</a>
              <a className="hover:text-white cursor-pointer" href="#equipe">Equipe</a>
            </nav>
          </div>

          <div>
            <div className="text-sm font-extrabold tracking-wide">Serviços</div>
            <div className="mt-4 grid gap-2 text-sm font-semibold text-white/75">
              <span>Troca de tela</span>
              <span>Troca de bateria</span>
              <span>Conector de carga</span>
              <span>Software & desempenho</span>
              <span>Recuperação de dados</span>
            </div>
          </div>

          <div>
            <div className="text-sm font-extrabold tracking-wide">Contato</div>
            <div className="mt-4 grid gap-3 text-sm font-semibold text-white/75">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-white/90">+55 (21) 99999-9999</div>
                  <div className="text-xs text-white/55">WhatsApp e ligações</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-white/90">contato@exemplo.com</div>
                  <div className="text-xs text-white/55">Resposta rápida</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-white/90">Centro, sua cidade</div>
                  <div className="text-xs text-white/55">Atendimento presencial</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-xs font-semibold text-white/60" data-animate="reveal" data-animate-once="true">
          © {new Date().getFullYear()} REPARO — Assistência Técnica. Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  );
}
