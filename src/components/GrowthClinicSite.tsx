"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BellRing,
  Bot,
  CalendarCheck2,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Database,
  FileCheck2,
  FileSpreadsheet,
  Lock,
  Menu as MenuIcon,
  MessageSquareText,
  Mic,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserCheck,
  X,
  Zap,
} from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const PLAN_PRICE = 950;

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

/** Kinetic word-by-word masked reveal for headline */
function KineticHeadline({
  text,
  delay = 0,
  className = "",
  wordClassName = "",
}: {
  text: string;
  delay?: number;
  className?: string;
  wordClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={`block ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: delay + idx * 0.055,
              ease: EASE_OUT,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

type DemoTab = "reativacao" | "sdr" | "roi" | "seguranca";

const DEMO_TABS: Array<{
  id: DemoTab;
  tag: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "reativacao", tag: "01", label: "Reativação 30/60/90d", icon: RefreshCw },
  { id: "sdr", tag: "02", label: "SDR IA (Áudio & Pix)", icon: Bot },
  { id: "roi", tag: "03", label: "Painel de ROI Auditável", icon: TrendingUp },
  { id: "seguranca", tag: "04", label: "Segurança & Anti-Bloqueio", icon: ShieldCheck },
];

const HERO_FLOW_STEPS = [
  {
    id: 0,
    badge: "01 · Disparo Inteligente (60d)",
    sender: "system" as const,
    text: "Olá, Dra. Mariana! Tudo bem? Notamos que já faz 60 dias desde sua última sessão de Bioestimulador na Clínica Lumina. Quer ver horários especiais para seu retorno esta semana?",
    time: "09:14",
    roiDelta: 0,
  },
  {
    id: 1,
    badge: "02 · Paciente envia Áudio (0:14) → Transcrito pela IA",
    sender: "patient_audio" as const,
    text: "“Oi! Que bom que lembraram! Quero sim fazer o retorno do bioestimulador na quinta à tarde. Qual o valor e como faço pra garantir o horário?”",
    time: "09:16",
    roiDelta: 0,
  },
  {
    id: 2,
    badge: "03 · SDR IA Consulta Tabela Oficial + Envia Pix do Sinal",
    sender: "ai" as const,
    text: "Perfeito, Mariana! Pela nossa tabela oficial, o Bioestimulador está R$ 2.200 (sinal de R$ 300 para travar quinta às 15h). Segue nossa Chave Pix e o link da agenda para confirmar agora:",
    pixNote: "Chave Pix Oficial: pix@clinicalumina.com.br · Sinal R$ 300,00",
    time: "09:16",
    roiDelta: 0,
  },
  {
    id: 3,
    badge: "04 · Comprovante Pix Lido pela IA + Alerta à Gestora",
    sender: "receipt" as const,
    text: "Comprovante Pix de R$ 300,00 identificado automaticamente · Alerta enviado no WhatsApp da recepção · Receita auditada creditada no Painel de ROI.",
    time: "09:19",
    roiDelta: 2200,
  },
];

const NICHES = [
  {
    title: "Odontologia & Implantes",
    ticket: "Ticket médio R$ 1.200 – R$ 6.500",
    pain: "Orçamentos de lentes, implantes e ortodontia que esfriam depois da avaliação.",
    result: "1 único implante ou lente recuperado paga 3 a 6 meses inteiros do GrowthClinic.",
  },
  {
    title: "Estética Avançada & Harmonização",
    ticket: "Ticket médio R$ 900 – R$ 3.200",
    pain: "Pacientes de toxina, bioestimulador e laser que vencem o ciclo de 90–120 dias e esquecem de retornar.",
    result: "Régua automática traz de volta clientes de alta recorrência sem gastar 1 real em tráfego pago.",
  },
  {
    title: "Clínicas Médicas Particulares",
    ticket: "Ticket médio R$ 450 – R$ 1.800",
    pain: "Recepção sobrecarregada não consegue acompanhar retornos, exames e faltas (no-show).",
    result: "Sinal via Pix na conversa reduz no-show e preenche horários ociosos da agenda.",
  },
  {
    title: "Dermatologia & Nutrologia",
    ticket: "Ticket médio R$ 650 – R$ 2.800",
    pain: "Protocolos contínuos interrompidos por falta de follow-up humanizado após 30 ou 60 dias.",
    result: "IA acolhedora retoma a conversa com histórico do último procedimento e envia o link da agenda.",
  },
];

const FAQS = [
  {
    q: "Meu número de WhatsApp pode ser bloqueado?",
    a: "Não. O GrowthClinic opera exclusivamente via API Oficial da Meta (WhatsApp Business Cloud API) — sem gambiarras de QR Code pirata. Além disso, aplicamos cota diária por clínica, janela comercial configurável, jitter humanizado entre envios e respeito instantâneo ao opt-out (LGPD).",
  },
  {
    q: "E se a IA inventar um preço, desconto ou diagnóstico médico?",
    a: "Impossível pelas nossas travas anti-alucinação. Você cadastra o Catálogo Oficial de Serviços e Preços nas Configurações. Se o paciente perguntar algo fora da tabela, demonstrar irritação ou fizer uma dúvida clínica sensível, o sistema bloqueia a resposta automática, transfere para atendimento humano (handoff) e avisa a gestora no WhatsApp na mesma hora.",
  },
  {
    q: "E quando o paciente manda áudio ou print do comprovante Pix?",
    a: "O GrowthClinic é multimodal nativo (Gemini 2.5 Flash). Ele transcreve notas de voz automaticamente para a IA responder como uma recepcionista experiente — e quando o paciente envia foto ou PDF de comprovante Pix, a IA lê o valor, avisa sua equipe no WhatsApp e deixa pronto o botão de 1 clique para creditar no Painel de ROI.",
  },
  {
    q: "Preciso trocar meu sistema atual (Clinicorp, Feegow, Doctoralia, Simples Dental)?",
    a: "Não! Você continua usando seu prontuário normalmente. Basta exportar sua planilha de pacientes ou orçamentos em CSV (nosso importador já reconhece automaticamente as colunas do Clinicorp, Feegow, Doctoralia, Simples Dental e Excel BR) e o GrowthClinic classifica quem está há 30, 60 ou 90+ dias parado em segundos.",
  },
  {
    q: "O dinheiro do Pix dos meus pacientes passa pela GrowthClinic?",
    a: "Jamais. 100% do dinheiro vai direto para a conta bancária da sua clínica — usando a Chave Pix própria da clínica ou sua conta Asaas isolada. Nós não cobramos nenhuma comissão sobre suas vendas, apenas a mensalidade fixa de R$ 950/mês.",
  },
  {
    q: "Como funciona a implantação? Minha equipe precisa entender de tecnologia?",
    a: "Zero trabalho técnico pra você. No Lote Fundador, fazemos a implantação assistida ao vivo em uma call de 15 minutos: conectamos o WhatsApp oficial com teste ao vivo, sincronizamos os templates da Meta, importamos sua base e deixamos a primeira campanha rodando junto com você.",
  },
];

const PLAN_ITEMS = [
  "Reativação automática ilimitada (30, 60 e 90+ dias)",
  "Recuperação de orçamentos abandonados (24h, 3d e 7d)",
  "SDR IA 24/7 com transcrição de áudio e leitura de comprovante Pix",
  "Trava anti-alucinação com tabela oficial de preços da clínica",
  "Alerta imediato no WhatsApp da gestora em handoff e comprovantes",
  "Cobrança Pix direta na conversa (Chave da clínica ou Asaas) + Agenda",
  "Painel Executivo de ROI 100% auditável paciente por paciente",
  "API Oficial Meta Cloud API + Cota diária anti-bloqueio + LGPD",
  "Importador CSV compatível com Clinicorp, Feegow, Doctoralia e Excel",
  "Implantação assistida em 15 min + zero comissão + sem fidelidade",
];

export default function GrowthClinicSite({
  appLoginHref,
}: {
  appLoginHref?: string;
} = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Hero Live Sequence
  const [heroStep, setHeroStep] = useState(3);
  const [autoPlayHero, setAutoPlayHero] = useState(true);

  // Interactive Product Showcase Tabs
  const [activeTab, setActiveTab] = useState<DemoTab>("sdr");

  // Interactive ROI Calculator
  const [inactivePatients, setInactivePatients] = useState(650);
  const [avgTicket, setAvgTicket] = useState(950);
  const [recoveryRate, setRecoveryRate] = useState(6);

  // FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Demo Booking Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadClinic, setLeadClinic] = useState("");
  const [leadSpecialty, setLeadSpecialty] = useState("Estética Avançada / Harmonização");
  const [leadWhatsapp, setLeadWhatsapp] = useState("");
  const [leadBaseSize, setLeadBaseSize] = useState("500 a 1.500 pacientes");
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Gentle auto-cycling of hero simulation until user clicks
  useEffect(() => {
    if (!autoPlayHero) return;
    const id = window.setInterval(() => {
      setHeroStep((prev) => (prev + 1) % HERO_FLOW_STEPS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [autoPlayHero]);

  const recoveredPatients = Math.max(
    1,
    Math.round((inactivePatients * recoveryRate) / 100)
  );
  const monthlyRevenue = recoveredPatients * avgTicket;
  const roiMultiple = Math.max(1, monthlyRevenue / PLAN_PRICE);
  const patientsToPay = Math.max(1, Math.ceil(PLAN_PRICE / avgTicket));
  const annualRevenue = monthlyRevenue * 12;

  const displayedRoiTotal = 14850 + (heroStep === 3 ? 2200 : 0);

  const buildLeadSummary = () =>
    [
      `Diagnóstico GrowthClinic — Lote Fundador Janeiro`,
      `• Responsável: ${leadName || "Não informado"}`,
      `• Clínica: ${leadClinic || "Não informada"} (${leadSpecialty})`,
      `• WhatsApp: ${leadWhatsapp || "Não informado"}`,
      `• Base estimada: ${leadBaseSize}`,
      `• Potencial estimado na calculadora: ${formatBRL(monthlyRevenue)}/mês`,
    ].join("\n");

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitted(true);
  };

  const handleCopyLeadSummary = async () => {
    try {
      await navigator.clipboard.writeText(buildLeadSummary());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div className="min-h-screen bg-[#05080F] text-slate-100">
      {/* Top Emerald Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#059669] via-[#34D399] to-[#E5C37E]"
      />

      {/* =================================================================
          HEADER NAVIGATION
         ================================================================= */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-800/80 bg-[#05080F]/90 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="group flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#34D399] to-[#059669] text-xs font-extrabold tracking-tight text-[#04140E] shadow-[0_0_24px_rgba(16,185,129,0.38)] transition-transform group-hover:scale-105">
              GC
            </span>
            <div className="leading-none">
              <span className="text-[17px] font-bold tracking-tight text-white">
                Growth<span className="text-[#34D399]">Clinic</span>
              </span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                Revenue Recovery OS
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-300 lg:flex">
            {[
              { href: "#produto", label: "Ver na Prática" },
              { href: "#calculadora", label: "Calculadora ROI" },
              { href: "#comparativo", label: "Antes vs. Depois" },
              { href: "#plano", label: "Plano Único" },
              { href: "#faq", label: "Dúvidas" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#34D399]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {appLoginHref && (
              <a
                href={appLoginHref}
                className="hidden rounded-full border border-slate-700/90 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-white sm:inline-flex"
              >
                Entrar
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setLeadSubmitted(false);
                setModalOpen(true);
              }}
              className="btn-sheen relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#10B981] to-[#34D399] px-5 py-2.5 text-xs font-bold text-[#04140E] shadow-[0_10px_30px_-8px_rgba(16,185,129,0.55)] transition hover:scale-[1.02]"
            >
              <span className="relative z-10 whitespace-nowrap sm:hidden">
                Agendar Demo
              </span>
              <span className="relative z-10 hidden whitespace-nowrap sm:inline">
                Agendar Demo (15 min)
              </span>
              <ArrowRight className="relative z-10 h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label="Abrir menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 text-slate-200 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-slate-800 bg-[#05080F]/98 lg:hidden"
            >
              <div className="flex flex-col gap-3 px-6 py-5 text-sm">
                {[
                  { href: "#produto", label: "Ver o Sistema na Prática" },
                  { href: "#calculadora", label: "Calculadora de ROI" },
                  { href: "#comparativo", label: "Antes vs. Depois" },
                  { href: "#plano", label: "Plano Único (R$ 950/mês)" },
                  { href: "#faq", label: "Perguntas Frequentes" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border-b border-slate-800/80 pb-2.5 text-slate-200"
                  >
                    {item.label}
                  </a>
                ))}
                {appLoginHref && (
                  <a
                    href={appLoginHref}
                    className="rounded-xl border border-slate-700 py-2.5 text-center text-xs font-semibold text-slate-200"
                  >
                    Entrar no Painel
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =================================================================
          HERO SECTION — KINETIC HEADLINE + LIVE MULTIMODAL WHATSAPP DEMO
         ================================================================= */}
      <section
        id="inicio"
        className="bg-clinic-grid relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
      >
        {/* Ambient Clinical Emerald + Gold Radial Glow */}
        <div
          aria-hidden="true"
          className="animate-orb-float pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.22),rgba(229,195,126,0.06)_48%,transparent_72%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Copy */}
            <div className="min-w-0 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-[10px] font-medium text-emerald-300 backdrop-blur-md sm:text-[11px]"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="truncate">
                  API Oficial Meta Cloud · IA Multimodal (Áudio + Pix)
                </span>
              </motion.div>

              <h1 className="mt-6 text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-[52px] lg:text-[58px]">
                <KineticHeadline
                  text="Transforme pacientes parados em"
                  delay={0.12}
                />
                <KineticHeadline
                  text="Pix confirmado no caixa."
                  delay={0.42}
                  className="mt-1 font-serif text-[38px] font-normal italic sm:text-[62px] lg:text-[68px]"
                  wordClassName="text-emerald-shimmer"
                />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.62, ease: EASE_OUT }}
                className="mt-6 max-w-xl text-[15px] leading-[1.75] text-slate-300 sm:text-[17px]"
              >
                Sua clínica já pagou caro para atrair centenas de pacientes que
                estão parados há 30, 60 ou 90 dias. O{" "}
                <strong className="font-semibold text-white">GrowthClinic</strong>{" "}
                reativa sua base no WhatsApp oficial, responde{" "}
                <strong className="font-semibold text-emerald-300">
                  áudios e textos 24/7
                </strong>
                , envia o Pix do sinal, lê o comprovante e prova cada real
                recuperado no painel de ROI.
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.76, ease: EASE_OUT }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLeadSubmitted(false);
                    setModalOpen(true);
                  }}
                  className="btn-sheen relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#10B981] to-[#34D399] px-7 py-4 text-sm font-bold text-[#04140E] shadow-[0_18px_44px_-12px_rgba(16,185,129,0.6)] transition hover:scale-[1.02]"
                >
                  <span className="relative z-10">
                    Quero Testar na Minha Clínica
                  </span>
                  <ArrowRight className="relative z-10 h-4 w-4" />
                </button>

                <a
                  href="#calculadora"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/75 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <span>Calcular Dinheiro Parado</span>
                </a>
              </motion.div>

              {/* High-Trust Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.9, ease: EASE_OUT }}
                className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/90 pt-6"
              >
                <div>
                  <p className="font-mono text-xl font-bold text-[#34D399] sm:text-2xl">
                    2 a 3
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    pacientes já pagam a mensalidade inteira
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-white sm:text-2xl">
                    0%
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    comissão sobre seus agendamentos e Pix
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-[#E5C37E] sm:text-2xl">
                    15 min
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    implantação assistida sem trocar sistema
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive Live Simulation Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: EASE_OUT }}
              className="min-w-0 lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-[#0A101D]/95 p-4 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85),0_0_60px_-24px_rgba(16,185,129,0.28)] backdrop-blur-xl sm:p-6">
                {/* Top Window Bar + Live ROI Counter */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Simulação ao Vivo · SDR Multimodal 24/7
                      </p>
                      <p className="font-mono text-[10px] text-emerald-400">
                        ● Conectado via Meta Cloud API
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-right">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                      ROI Recuperado no Mês
                    </p>
                    <motion.p
                      key={displayedRoiTotal}
                      initial={{ scale: 1.08, color: "#E5C37E" }}
                      animate={{ scale: 1, color: "#34D399" }}
                      transition={{ duration: 0.45 }}
                      className="font-mono text-sm font-bold"
                    >
                      {formatBRL(displayedRoiTotal)}
                    </motion.p>
                  </div>
                </div>

                {/* Step Selector Pills */}
                <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {["1. Disparo", "2. Áudio", "3. IA + Pix", "4. Caixa"].map(
                    (lbl, idx) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => {
                          setAutoPlayHero(false);
                          setHeroStep(idx);
                        }}
                        className={`cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                          heroStep === idx
                            ? "bg-emerald-500 text-[#04140E]"
                            : idx < heroStep
                              ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                              : "border border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {lbl}
                      </button>
                    )
                  )}
                </div>

                {/* Live Chat Messages Feed */}
                <div className="mt-4 space-y-3">
                  {HERO_FLOW_STEPS.slice(0, heroStep + 1).map((st) => (
                    <motion.div
                      key={st.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className={`flex ${
                        st.sender === "patient_audio" || st.sender === "receipt"
                          ? "justify-start"
                          : "justify-end"
                      }`}
                    >
                      <div
                        className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          st.sender === "system"
                            ? "border border-slate-700/80 bg-slate-900/90 text-slate-200"
                            : st.sender === "patient_audio"
                              ? "border border-sky-500/35 bg-sky-950/35 text-slate-100"
                              : st.sender === "ai"
                                ? "border border-emerald-500/35 bg-emerald-950/45 text-emerald-50"
                                : "border border-[#E5C37E]/45 bg-[#1C170D]/90 text-[#FBF3E0]"
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-85">
                            {st.sender === "patient_audio" && (
                              <Mic className="h-3 w-3 text-sky-400" />
                            )}
                            {st.sender === "ai" && (
                              <Sparkles className="h-3 w-3 text-emerald-400" />
                            )}
                            {st.sender === "receipt" && (
                              <FileCheck2 className="h-3 w-3 text-[#E5C37E]" />
                            )}
                            {st.badge}
                          </span>
                          <span className="font-mono text-[10px] opacity-55">
                            {st.time}
                          </span>
                        </div>

                        <p>{st.text}</p>

                        {st.pixNote && (
                          <div className="mt-2 flex items-center gap-2 overflow-hidden rounded-lg border border-emerald-400/30 bg-[#05080F]/75 px-2.5 py-1.5 font-mono text-[10px] text-emerald-300 sm:text-[11px]">
                            <QrCode className="h-3.5 w-3.5 shrink-0" />
                            <span className="min-w-0 break-all sm:truncate">
                              {st.pixNote}
                            </span>
                          </div>
                        )}

                        {st.sender === "receipt" && (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5C37E]/25 pt-2 font-mono text-[10px]">
                            <span className="inline-flex items-center gap-1 text-emerald-300">
                              <BellRing className="h-3 w-3" />
                              Gestora avisada no WhatsApp
                            </span>
                            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                              + R$ 2.200,00 no ROI
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ENTERPRISE TRUST & COMPATIBILITY RIBBON
         ================================================================= */}
      <section className="border-y border-slate-800/80 bg-[#080D18] py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
            Compatível & Blindado com
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs font-semibold text-slate-300">
            {[
              "Meta Cloud API Oficial",
              "Gemini 2.5 Flash Multimodal",
              "Pix Direto & Asaas",
              "Importa de Clinicorp / Feegow / Doctoralia",
              "PostgreSQL RLS + AES-256-GCM",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-emerald-400" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          INTERACTIVE PRODUCT TOUR (4 LIVE WORKSPACE TABS)
         ================================================================= */}
      <section id="produto" className="scroll-mt-20 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
              Por Dentro da Plataforma
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Não é um chatbot genérico. É uma{" "}
              <span className="font-serif font-normal italic text-[#34D399]">
                máquina de recuperação de caixa
              </span>
              .
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Clique nas abas abaixo para explorar os 4 motores que operam juntos
              no piloto automático todos os dias na sua clínica.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {DEMO_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`demo-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-emerald-500 text-[#04140E] shadow-[0_0_28px_rgba(16,185,129,0.4)]"
                      : "border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-emerald-500/40 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] opacity-75">
                    {tab.tag}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Workspace Preview Container */}
          <div className="mt-8 rounded-3xl border border-slate-800 bg-[#0A101D] p-6 shadow-2xl sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === "reativacao" && (
                <motion.div
                  key="reativacao"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      Réguas 30 / 60 / 90+ dias + Orçamentos
                    </span>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      Sua planilha vira receita ativa em 2 minutos.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Suba o CSV exportado do Clinicorp, Feegow, Simples Dental ou
                      Excel. O motor segmenta automaticamente quem sumiu e inicia
                      toques personalizados com nome e último procedimento —
                      respeitando horário comercial e cota diária anti-bloqueio.
                    </p>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {[
                        "Sincroniza templates aprovados na Meta em 1 clique",
                        "Cadência multi-passo que para sozinha quando o paciente responde",
                        "Respeito automático a opt-out (LGPD) e janela comercial",
                      ].map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-[#05080F] p-5 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <p className="text-xs font-semibold text-white">
                        Base Segmentada Automaticamente
                      </p>
                      <div className="flex gap-1.5 font-mono text-[10px]">
                        <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-300">
                          30d: 142
                        </span>
                        <span className="rounded bg-orange-500/15 px-2 py-0.5 text-orange-300">
                          60d: 218
                        </span>
                        <span className="rounded bg-rose-500/15 px-2 py-0.5 text-rose-300">
                          90+d: 384
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {[
                        {
                          name: "Dra. Mariana Costa",
                          proc: "Bioestimulador de Colágeno",
                          bucket: "60+ dias",
                          val: "R$ 2.200",
                          status: "Respondeu · Pix enviado",
                          badgeCls: "text-emerald-300 bg-emerald-500/15",
                        },
                        {
                          name: "Roberto Almeida",
                          proc: "Orçamento Implante Unitário",
                          bucket: "Abandonado 48h",
                          val: "R$ 3.800",
                          status: "Follow-up 2 agendado",
                          badgeCls: "text-amber-300 bg-amber-500/15",
                        },
                        {
                          name: "Fernanda Oliveira",
                          proc: "Toxina Botulínica 3 regiões",
                          bucket: "90+ dias",
                          val: "R$ 1.450",
                          status: "Retorno agendado",
                          badgeCls: "text-emerald-300 bg-emerald-500/15",
                        },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-white">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {row.proc} · {row.bucket}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono font-semibold text-white">
                              {row.val}
                            </p>
                            <span
                              className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${row.badgeCls}`}
                            >
                              {row.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "sdr" && (
                <motion.div
                  key="sdr"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                      <Mic className="h-3.5 w-3.5" />
                      Feito para o WhatsApp Real Brasileiro
                    </span>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      Entende áudios, lê comprovante Pix e avisa sua recepção.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      No Brasil, paciente manda áudio às 21h30 e manda print do
                      comprovante Pix. O SDR IA 24/7 transcreve o áudio, consulta
                      exclusivamente sua tabela oficial de preços, envia o link da
                      agenda e avisa a gestora no WhatsApp quando é hora de um
                      humano entrar.
                    </p>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {[
                        "Transcrição automática de notas de voz via Gemini 2.5 Flash",
                        "Detecção de comprovante Pix com valor + botão 1 clique no ROI",
                        "Handoff humano instantâneo em irritação ou dúvida clínica",
                      ].map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-[#05080F] p-5 lg:col-span-7">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        <span className="text-xs font-semibold text-white">
                          Inbox Tempo Real · Camila Nogueira
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-medium text-amber-200">
                        <UserCheck className="h-3 w-3" />
                        Handoff Pronta p/ Confirmar
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 text-xs">
                      <div className="max-w-[88%] rounded-2xl border border-sky-500/35 bg-sky-950/30 p-3">
                        <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-medium text-sky-300">
                          <Mic className="h-3 w-3" />
                          Áudio transcrito automaticamente (IA)
                        </span>
                        <p className="text-slate-100">
                          “Oi! Quero agendar a limpeza dental + clareamento que
                          orçamos mês passado. Pode me passar o Pix do sinal?”
                        </p>
                      </div>

                      <div className="ml-auto max-w-[88%] rounded-2xl border border-emerald-500/35 bg-emerald-950/40 p-3 text-emerald-50">
                        <p className="mb-1 font-mono text-[10px] uppercase text-emerald-300">
                          SDR IA 24/7 · Tabela Oficial Verificada
                        </p>
                        <p>
                          Claro, Camila! Reservei sua avaliação com sinal de R$
                          250,00 (abatido no valor total de R$ 1.350,00). Pode
                          escolher o horário na nossa agenda e enviar o
                          comprovante por aqui!
                        </p>
                        <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-emerald-300">
                          <CheckCheck className="h-3.5 w-3.5" />
                          Lida
                        </div>
                      </div>

                      <div className="rounded-xl border border-emerald-500/45 bg-emerald-500/15 p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-200">
                            <FileCheck2 className="h-4 w-4 text-emerald-300" />
                            Comprovante Pix detectado · R$ 250,00
                          </span>
                          <span className="rounded-lg bg-emerald-400 px-2.5 py-1 text-[10px] font-bold text-[#04140E]">
                            Confirmar Pix no ROI ✓
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "roi" && (
                <motion.div
                  key="roi"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C37E]/35 bg-[#E5C37E]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E5C37E]">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Livro-Razão Financeiro Auditável
                    </span>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      Chega de “achismo” de agência. Veja cada real no caixa.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Cada centavo mostrado no painel de ROI aponta para o nome do
                      paciente, qual régua o trouxe de volta (30/60/90d ou
                      orçamento) e o Pix confirmado. Você sabe exatamente quantas
                      vezes o GrowthClinic se pagou no mês.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-[#05080F] p-5 lg:col-span-7">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                        <p className="text-[10px] uppercase tracking-wider text-emerald-300">
                          Recuperado (Mês)
                        </p>
                        <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">
                          R$ 17.050
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          Retorno s/ Plano
                        </p>
                        <p className="mt-1 font-mono text-xl font-bold text-[#E5C37E] sm:text-2xl">
                          17,9x
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          Conversões Pix
                        </p>
                        <p className="mt-1 font-mono text-xl font-bold text-emerald-300 sm:text-2xl">
                          14
                        </p>
                      </div>
                    </div>

                    {/* Visual Bar Chart */}
                    <div className="mt-5 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Evolução Semanal de Receita Recuperada
                      </p>
                      <div className="mt-4 flex h-28 items-end gap-3">
                        {[
                          { wk: "Sem 1", pct: 42, val: "R$ 2.9k" },
                          { wk: "Sem 2", pct: 64, val: "R$ 4.1k" },
                          { wk: "Sem 3", pct: 80, val: "R$ 4.8k" },
                          { wk: "Sem 4", pct: 100, val: "R$ 5.2k" },
                        ].map((b) => (
                          <div
                            key={b.wk}
                            className="flex flex-1 flex-col items-center gap-1.5"
                          >
                            <span className="font-mono text-[10px] text-emerald-300">
                              {b.val}
                            </span>
                            <div className="w-full overflow-hidden rounded-t-lg bg-slate-800/80">
                              <div
                                style={{ height: `${Math.round(b.pct * 0.78)}px` }}
                                className="w-full rounded-t-lg bg-gradient-to-t from-[#059669] to-[#34D399]"
                              />
                            </div>
                            <span className="text-[10px] text-slate-400">
                              {b.wk}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "seguranca" && (
                <motion.div
                  key="seguranca"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      <Lock className="h-3.5 w-3.5" />
                      Arquitetura Bancária & LGPD
                    </span>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      Seus pacientes e seu WhatsApp blindados de ponta a ponta.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Construído com os mesmos padrões de isolamento de bancos e
                      fintechs: cada clínica tem dados 100% isolados no banco
                      (RLS), tokens criptografados em cofre AES-256-GCM e trilha
                      de auditoria imutável.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                    {[
                      {
                        icon: ShieldCheck,
                        title: "Meta Cloud API Oficial",
                        desc: "Zero risco de chip bloqueado por emulador pirata. Templates oficiais + cota diária real.",
                      },
                      {
                        icon: Database,
                        title: "Isolamento RLS Multi-Tenant",
                        desc: "Row Level Security forçado em 100% das tabelas PostgreSQL — seus dados nunca se misturam.",
                      },
                      {
                        icon: Lock,
                        title: "Cofre AES-256-GCM",
                        desc: "Credenciais Meta e Asaas criptografadas por clínica e nunca expostas no navegador.",
                      },
                      {
                        icon: Zap,
                        title: "Conformidade LGPD Nativa",
                        desc: "Opt-out automático por palavra-chave, exportação dos dados do paciente em 1 clique e soft delete.",
                      },
                    ].map((sec) => {
                      const SIcon = sec.icon;
                      return (
                        <div
                          key={sec.title}
                          className="rounded-xl border border-slate-800 bg-[#05080F] p-4"
                        >
                          <SIcon className="h-5 w-5 text-emerald-400" />
                          <h4 className="mt-2.5 text-sm font-semibold text-white">
                            {sec.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {sec.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================================
          INTERACTIVE ROI CALCULATOR ("QUANTO VOCÊ ESTÁ DEIXANDO NA MESA?")
         ================================================================= */}
      <section
        id="calculadora"
        className="scroll-mt-20 border-y border-slate-800/80 bg-[#080D18] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#E5C37E]">
              Simulador de Caixa Real
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Quanto dinheiro está{" "}
              <span className="font-serif font-normal italic text-[#34D399]">
                parado hoje
              </span>{" "}
              na sua base?
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Arraste os controles abaixo com os números da sua clínica e veja a
              projeção conservadora de recuperação.
            </p>
          </div>

          <div className="mt-12 grid gap-8 rounded-3xl border border-emerald-500/25 bg-[#05080F] p-6 shadow-2xl sm:p-10 lg:grid-cols-12">
            {/* Sliders */}
            <div className="space-y-7 lg:col-span-7">
              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="calc-inativos"
                    className="text-sm font-medium text-slate-200"
                  >
                    Pacientes inativos (30 a 180+ dias sem retorno)
                  </label>
                  <span className="font-mono text-lg font-bold text-emerald-400">
                    {inactivePatients.toLocaleString("pt-BR")}
                  </span>
                </div>
                <input
                  id="calc-inativos"
                  type="range"
                  min={100}
                  max={5000}
                  step={50}
                  value={inactivePatients}
                  onChange={(e) => setInactivePatients(Number(e.target.value))}
                  className="gc-slider mt-3 w-full"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>100</span>
                  <span>2.500</span>
                  <span>5.000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="calc-ticket"
                    className="text-sm font-medium text-slate-200"
                  >
                    Ticket médio da consulta / procedimento
                  </label>
                  <span className="font-mono text-lg font-bold text-emerald-400">
                    {formatBRL(avgTicket)}
                  </span>
                </div>
                <input
                  id="calc-ticket"
                  type="range"
                  min={250}
                  max={5000}
                  step={50}
                  value={avgTicket}
                  onChange={(e) => setAvgTicket(Number(e.target.value))}
                  className="gc-slider mt-3 w-full"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>R$ 250</span>
                  <span>R$ 2.500</span>
                  <span>R$ 5.000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="calc-taxa"
                    className="text-sm font-medium text-slate-200"
                  >
                    Taxa conservadora de retorno mensal
                  </label>
                  <span className="font-mono text-lg font-bold text-[#E5C37E]">
                    {recoveryRate}% ({recoveredPatients} pacientes/mês)
                  </span>
                </div>
                <input
                  id="calc-taxa"
                  type="range"
                  min={3}
                  max={15}
                  step={1}
                  value={recoveryRate}
                  onChange={(e) => setRecoveryRate(Number(e.target.value))}
                  className="gc-slider mt-3 w-full"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>3% (ultra conservador)</span>
                  <span>8% (média)</span>
                  <span>15% (otimizado)</span>
                </div>
              </div>
            </div>

            {/* Results Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/35 bg-gradient-to-b from-emerald-950/45 to-[#080E1A] p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
                  Potencial Recuperável / Mês
                </p>
                <p className="mt-2 font-mono text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {formatBRL(monthlyRevenue)}
                </p>
                <p className="mt-2 text-xs text-slate-300">
                  Equivalente a{" "}
                  <strong className="text-[#E5C37E]">
                    {formatBRL(annualRevenue)}/ano
                  </strong>{" "}
                  de receita já existente na sua própria base.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-emerald-500/20 pt-5">
                  <div>
                    <p className="text-[11px] text-slate-400">
                      Retorno sobre R$ 950
                    </p>
                    <p className="mt-0.5 font-mono text-2xl font-bold text-[#34D399]">
                      {roiMultiple.toFixed(1)}x
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">
                      Paga o sistema com
                    </p>
                    <p className="mt-0.5 font-mono text-2xl font-bold text-white">
                      {patientsToPay}{" "}
                      <span className="text-xs font-normal text-slate-400">
                        {patientsToPay === 1 ? "paciente" : "pacientes"}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadSubmitted(false);
                  setModalOpen(true);
                }}
                className="btn-sheen relative mt-6 flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-emerald-500 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#04140E] transition hover:bg-emerald-400"
              >
                <span className="relative z-10">
                  Destravar Essa Receita Agora
                </span>
                <ArrowRight className="relative z-10 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          BEFORE VS. AFTER COMPARISON
         ================================================================= */}
      <section id="comparativo" className="scroll-mt-20 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
              Por Que Clínicas Migram Hoje
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Operação Manual vs. GrowthClinic 24/7
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Before */}
            <div className="rounded-3xl border border-rose-500/20 bg-rose-950/10 p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
                ✕ Sem o GrowthClinic
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                Recepção sobrecarregada & dinheiro vazando
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm text-slate-300">
                {[
                  "Centenas de pacientes de 60–90 dias esquecidos na planilha do prontuário",
                  "Orçamentos de R$ 2.000+ sem follow-up porque a recepção não dá conta",
                  "Paciente manda áudio às 20h e fica sem resposta até o dia seguinte (fecha na concorrência)",
                  "Faltas (no-show) frequentes por não cobrar sinal via Pix na hora",
                  "Zero visibilidade real de quantos reais voltaram pelo WhatsApp",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="rounded-3xl border border-emerald-500/35 bg-emerald-950/15 p-7 shadow-[0_24px_60px_-28px_rgba(16,185,129,0.3)]">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                ✓ Com o GrowthClinic
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                Caixa previsível, resposta em segundos & ROI provado
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm text-slate-200">
                {[
                  "Réguas 30/60/90d rodam todos os dias no piloto automático na API oficial Meta",
                  "Follow-up inteligente de orçamentos em 24h, 3d e 7d sem depender de memória",
                  "SDR IA responde texto e áudio em 5 segundos — inclusive à noite e fim de semana",
                  "Pix do sinal enviado na conversa + leitura de comprovante + alerta à gestora",
                  "Livro-razão em tempo real mostrando cada paciente recuperado e o múltiplo de ROI",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          HIGH-TICKET CLINICAL SPECIALTIES
         ================================================================= */}
      <section className="border-y border-slate-800/80 bg-[#080D18] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
                Especialidades de Alta Recorrência
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Desenhado para clínicas onde cada retorno vale alto.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
              <Stethoscope className="h-4 w-4 text-emerald-400" />
              Terminologia adaptável por segmento
            </span>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NICHES.map((niche) => (
              <div
                key={niche.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#05080F] p-6 transition hover:border-emerald-500/40"
              >
                <div>
                  <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300">
                    {niche.ticket}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {niche.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {niche.pain}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-800 pt-4 text-xs font-medium leading-relaxed text-emerald-300">
                  {niche.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          PRICING — SINGLE TRANSPARENT PLAN (FOUNDER BATCH JANUARY)
         ================================================================= */}
      <section id="plano" className="scroll-mt-20 py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/45 bg-gradient-to-b from-[#0E1829] via-[#09111E] to-[#05080F] p-8 shadow-[0_32px_90px_-30px_rgba(16,185,129,0.35)] sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
            />

            <div className="relative flex flex-wrap items-end justify-between gap-6 border-b border-slate-800 pb-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E5C37E]/45 bg-[#E5C37E]/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E5C37E]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Lote Fundador · Implantação Assistida Inclusa
                </span>
                <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                  Plano Único · Tudo Incluso
                </h2>
                <p className="mt-2 max-w-lg text-sm text-slate-300">
                  Sem taxa por usuário, sem surpresa de comissão sobre seus
                  agendamentos e sem contrato de fidelidade.
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Mensalidade Fixa
                </p>
                <p className="mt-1 font-mono text-5xl font-extrabold text-[#34D399]">
                  R$ 950
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  por mês · 7 dias de teste · cancele quando quiser
                </p>
              </div>
            </div>

            <ul className="relative mt-8 grid gap-3.5 sm:grid-cols-2">
              {PLAN_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#05080F]/85 p-5 sm:flex-row">
              <div className="flex items-center gap-3">
                <CalendarCheck2 className="h-8 w-8 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Onboarding White-Glove em 15 minutos
                  </p>
                  <p className="text-xs text-slate-400">
                    Conectamos seu WhatsApp oficial e subimos sua 1ª campanha ao
                    vivo com você.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadSubmitted(false);
                  setModalOpen(true);
                }}
                className="btn-sheen relative inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#10B981] to-[#34D399] px-7 py-3.5 text-sm font-bold text-[#04140E] shadow-[0_14px_34px_-10px_rgba(16,185,129,0.6)] transition hover:scale-[1.02] sm:w-auto"
              >
                <span className="relative z-10">Agendar Implantação</span>
                <ArrowRight className="relative z-10 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          FAQ ACCORDION (OBJECTION CRUSHER)
         ================================================================= */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-slate-800/80 bg-[#080D18] py-24"
      >
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
              Perguntas Frequentes
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Tudo claro antes de começar
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-[#05080F]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition hover:text-emerald-300"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-800/80 px-5 py-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          FINAL CALL-TO-ACTION + FOOTER
         ================================================================= */}
      <footer className="border-t border-slate-800/80 bg-[#05080F] py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald-500/25 bg-[#0A101D] p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-2xl font-extrabold text-white">
                Pronto para reativar o caixa parado da sua clínica?
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Veja o GrowthClinic funcionando ao vivo em uma demonstração
                direta de 15 minutos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLeadSubmitted(false);
                setModalOpen(true);
              }}
              className="btn-sheen relative inline-flex shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-[#04140E] transition hover:bg-emerald-400"
            >
              <span className="relative z-10">Agendar Demonstração</span>
              <ArrowRight className="relative z-10 h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 font-mono text-[11px] font-bold text-emerald-400">
                GC
              </span>
              <span>
                GrowthClinic © {new Date().getFullYear()} · Plataforma SaaS B2B
                de Recuperação de Receita via WhatsApp
              </span>
            </div>
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Activity className="h-3.5 w-3.5 text-emerald-400" />
                Meta Cloud API · Gemini Flash · LGPD
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* =================================================================
          INTERACTIVE DEMO BOOKING & ROI DIAGNOSIS MODAL
         ================================================================= */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-emerald-500/35 bg-[#0A101D] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
                    <Clock className="h-3 w-3" />
                    Demonstração ao Vivo · 15 Minutos
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    Agendar Diagnóstico da Clínica
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Fechar"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-emerald-500/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!leadSubmitted ? (
                <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Seu Nome *
                      </label>
                      <input
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Dra. Carla Mendes"
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05080F] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        WhatsApp com DDD *
                      </label>
                      <input
                        required
                        value={leadWhatsapp}
                        onChange={(e) => setLeadWhatsapp(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05080F] px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Nome da Clínica *
                    </label>
                    <input
                      required
                      value={leadClinic}
                      onChange={(e) => setLeadClinic(e.target.value)}
                      placeholder="Ex: Instituto Lumina Odontologia & Estética"
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05080F] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Especialidade Principal
                      </label>
                      <select
                        value={leadSpecialty}
                        onChange={(e) => setLeadSpecialty(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05080F] px-3 py-2.5 text-xs text-white focus:border-emerald-400 focus:outline-none"
                      >
                        <option>Estética Avançada / Harmonização</option>
                        <option>Odontologia / Implantes / Lentes</option>
                        <option>Clínica Médica Particular</option>
                        <option>Dermatologia / Nutrologia</option>
                        <option>Outro Segmento Recorrente</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Base Estimada de Pacientes
                      </label>
                      <select
                        value={leadBaseSize}
                        onChange={(e) => setLeadBaseSize(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05080F] px-3 py-2.5 text-xs text-white focus:border-emerald-400 focus:outline-none"
                      >
                        <option>Até 500 pacientes</option>
                        <option>500 a 1.500 pacientes</option>
                        <option>1.500 a 5.000 pacientes</option>
                        <option>Mais de 5.000 pacientes</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-sheen relative mt-2 flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-emerald-500 py-3.5 text-sm font-bold text-[#04140E] transition hover:bg-emerald-400"
                  >
                    <span className="relative z-10">
                      Gerar Diagnóstico & Reservar Demonstração
                    </span>
                    <ArrowRight className="relative z-10 h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-100">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Diagnóstico pronto para {leadClinic}!
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-200">
                      {buildLeadSummary()}
                    </pre>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyLeadSummary}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-semibold text-white hover:border-emerald-500/50"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Resumo Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copiar Resumo
                        </>
                      )}
                    </button>
                    {appLoginHref && (
                      <a
                        href={appLoginHref}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-[#04140E] hover:bg-emerald-400"
                      >
                        <MessageSquareText className="h-3.5 w-3.5" />
                        Criar Conta (7d Grátis)
                      </a>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
