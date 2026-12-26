import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif-accent",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "GrowthClinic — Recupere Pacientes Inativos e Orçamentos em Pix Confirmado",
  description:
    "Plataforma SaaS B2B de recuperação de receita no WhatsApp oficial (Meta Cloud API) para clínicas médicas, odontológicas e de estética. SDR IA 24/7 que entende áudio, reconhece comprovante Pix e comprova o ROI real no caixa.",
  icons: {
    icon: "./favicon.svg",
  },
  openGraph: {
    title: "GrowthClinic — Transforme Pacientes Parados em Pix Confirmado",
    description:
      "Reativação 30/60/90d, SDR IA 24/7 com transcrição de áudio e leitura de comprovante Pix, cobrança na conversa e Painel Executivo de ROI auditável. Plano único R$ 950/mês.",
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
      className={`${jakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#10B981] selection:text-[#04140E]">
        {children}
      </body>
    </html>
  );
}
