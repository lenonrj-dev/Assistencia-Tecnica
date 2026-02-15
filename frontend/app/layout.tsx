import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Script from "next/script";
import MotionProvider from "@/components/motion/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Assistência Técnica | Manutenção de Celulares",
  description:
    "Landing page full-width para assistência técnica: manutenção de celulares, tablets e notebooks. Orçamento rápido, diagnóstico e reparo com garantia.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Assistência Técnica | Manutenção de Celulares",
    description:
      "Manutenção de celulares, troca de tela, bateria, conector, software e recuperação de dados. Atendimento rápido e garantia.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen overflow-x-hidden bg-[var(--surface)] text-slate-950 antialiased">
        <Script id="reveal-init" strategy="beforeInteractive">
          {`document.documentElement.dataset.revealInit = "true";
window.setTimeout(function () {
  if (!document.documentElement.dataset.revealReady) {
    delete document.documentElement.dataset.revealInit;
  }
}, 3500);`}
        </Script>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg focus:ring-2 focus:ring-[#12b8b6]"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
