import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GrowthClinic — Recuperação de Receita e Retenção para Clínicas",
  description:
    "Plataforma B2B para clínicas médicas, odontológicas e de estética. Reative pacientes inativos no WhatsApp oficial, atenda texto e áudio 24/7 com IA, receba sinais via Pix e audite o ROI real no caixa.",
  icons: {
    icon: "./favicon.svg",
  },
  openGraph: {
    title: "GrowthClinic — Recupere Pacientes Inativos e Orçamentos em Pix",
    description:
      "Software profissional de recuperação de receita no WhatsApp oficial (Meta Cloud API) feito para clínicas de alto padrão.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-white font-sans text-slate-900 antialiased selection:bg-[#059669] selection:text-white">
        {children}
      </body>
    </html>
  );
}
