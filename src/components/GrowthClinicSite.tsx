"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  Bot,
  Building2,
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
  MessageSquare,
  Mic,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  UserCheck,
  X,
  Zap,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const PLAN_PRICE = 950;

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

type DemoTab = "reativacao" | "sdr" | "roi" | "seguranca";

const DEMO_TABS: Array<{
  id: DemoTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "reativacao", label: "Reativação 30/60/90d", icon: RefreshCw },
  { id: "sdr", label: "Atendimento IA (Áudio & Pix)", icon: Bot },
  { id: "roi", label: "Painel Executivo de ROI", icon: TrendingUp },
  { id: "seguranca", label: "Segurança & Anti-Bloqueio", icon: ShieldCheck },
];

const HERO_FLOW = [
  {
    id: 0,
    label: "1. Disparo 60d",
    role: "system" as const,
    tag: "Campanha Automática · Meta Cloud API",
    time: "09:14",
    text: "Olá, Dra. Mariana! Tudo bem? Notamos que completou 60 dias desde sua última sessão de Bioestimulador na Clínica Lumina. Posso separar um horário especial para seu retorno?",
  },
  {
    id: 1,
    label: "2. Áudio Paciente",
    role: "audio" as const,
    tag: "Áudio 0:14 · Transcrito automaticamente",
    time: "09:16",
    text: "“Oi! Que bom que lembraram. Quero agendar sim na quinta à tarde! Qual está o valor e como faço pra garantir a vaga?”",
  },
  {
    id: 2,
    label: "3. IA + Pix Sinal",
    role: "ai" as const,
    tag: "SDR IA 24/7 · Tabela Oficial Verificada",
    time: "09:16",
    text: "Perfeito, Mariana! Pela tabela oficial, o Bioestimulador está R$ 2.200 com sinal de R$ 300 para reservar quinta às 15h. Segue nossa Chave Pix oficial e o link da agenda:",
    pix: "Chave Pix: pix@clinicalumina.com.br · Sinal R$ 300,00",
  },
  {
    id: 3,
    label: "4. Pix no Caixa",
    role: "receipt" as const,
    tag: "Comprovante Pix Lido · Alerta enviado à Gestora",
    time: "09:19",
    text: "Comprovante de R$ 300,00 identificado pela IA. Recepção avisada no WhatsApp e receita de R$ 2.200,00 creditada no Painel de ROI.",
  },
];

const SPECIALTIES = [
  {
    name: "Odontologia & Implantes",
    ticket: "Ticket R$ 1.200 – R$ 6.500",
    detail:
      "Recupera orçamentos de implantes, lentes e ortodontia que esfriaram após a avaliação.",
    payback: "1 paciente recuperado paga até 5 meses do sistema.",
  },
  {
    name: "Estética & Harmonização",
    ticket: "Ticket R$ 900 – R$ 3.200",
    detail:
      "Ativa automaticamente retornos de toxina, bioestimuladores e laser nos ciclos de 60 e 90 dias.",
    payback: "Reativa recorrência sem investir 1 real a mais em anúncios.",
  },
  {
    name: "Clínicas Médicas Particulares",
    ticket: "Ticket R$ 450 – R$ 1.800",
    detail:
      "Reduz no-show com sinal via Pix direto no WhatsApp e tira o peso operacional da recepção.",
    payback: "Agenda mais cheia com menos faltas de última hora.",
  },
  {
    name: "Dermatologia & Nutrologia",
    ticket: "Ticket R$ 650 – R$ 2.800",
    detail:
      "Mantém pacientes em protocolos contínuos com acompanhamento cordial e link direto da agenda.",
    payback: "Aumenta o LTV da base que a clínica já conquistou.",
  },
];

const PLAN_FEATURES = [
  "Reativação ilimitada de pacientes inativos (30, 60 e 90+ dias)",
  "Recuperação automática de orçamentos em aberto (24h, 3d e 7d)",
  "SDR IA 24/7 com transcrição de áudios e leitura de comprovante Pix",
  "Trava anti-alucinação com Catálogo Oficial de Serviços e Preços",
  "Alerta imediato no WhatsApp da gestora em handoff e comprovantes",
  "Cobrança Pix direta na conversa (Chave da clínica ou Asaas)",
  "Painel Executivo de ROI auditável paciente por paciente",
  "API Oficial Meta Cloud API + Cota diária anti-bloqueio + LGPD",
  "Importador CSV compatível com Clinicorp, Feegow, Doctoralia e Excel",
  "Implantação assistida em 15 min · Zero comissão · Sem fidelidade",
];

const FAQS = [
  {
    q: "Meu número de WhatsApp corre risco de bloqueio?",
    a: "Não. O GrowthClinic utiliza exclusivamente a API Oficial da Meta (WhatsApp Business Cloud API), sem emuladores ou QR Code não oficial. Além disso, aplicamos cota diária por clínica, janela comercial, espaçamento humanizado e respeito automático ao descadastramento (LGPD).",
  },
  {
    q: "A IA pode inventar preços, descontos ou orientações médicas?",
    a: "Não. Você cadastra a tabela oficial de procedimentos e valores nas Configurações. Se o paciente perguntar algo fora do catálogo, demonstrar insatisfação ou trouxer uma dúvida clínica sensível, a IA transfere na hora para a recepção humana e alerta a gestora no WhatsApp.",
  },
  {
    q: "O sistema entende quando o paciente manda áudio ou comprovante Pix?",
    a: "Sim. Utilizamos IA multimodal (Gemini 2.5 Flash) que transcreve áudios automaticamente para responder de forma natural, além de identificar fotos e PDFs de comprovantes Pix com o valor pago para conferência em 1 clique no Painel de ROI.",
  },
  {
    q: "Preciso trocar meu prontuário (Clinicorp, Feegow, Doctoralia, Simples Dental)?",
    a: "Não. Você continua usando seu sistema normalmente. Basta exportar o CSV de pacientes ou orçamentos — o GrowthClinic reconhece as colunas automaticamente e organiza quem está há 30, 60 ou 90+ dias sem retorno em segundos.",
  },
  {
    q: "O dinheiro do Pix dos pacientes passa pela GrowthClinic?",
    a: "Nunca. 100% dos pagamentos vão direto para a conta da sua clínica (via Chave Pix própria ou sua conta Asaas isolada). Não cobramos comissão sobre vendas — apenas a mensalidade fixa de R$ 950/mês.",
  },
  {
    q: "Minha equipe precisa saber configurar API ou tecnologia?",
    a: "Não. Fazemos a implantação assistida ao vivo em uma chamada de 15 minutos: conectamos o WhatsApp oficial, testamos o número na hora, sincronizamos os templates da Meta e colocamos a primeira régua no ar junto com você.",
  },
];

export default function GrowthClinicSite({
  appLoginHref,
}: {
  appLoginHref?: string;
} = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Hero Step
  const [heroStep, setHeroStep] = useState(3);
  const [autoPlay, setAutoPlay] = useState(true);

  // Product Tabs
  const [activeTab, setActiveTab] = useState<DemoTab>("sdr");

  // ROI Calculator
  const [inactivePatients, setInactivePatients] = useState(650);
  const [avgTicket, setAvgTicket] = useState(950);
  const [recoveryRate, setRecoveryRate] = useState(6);

  // FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Demo Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadClinic, setLeadClinic] = useState("");
  const [leadSpecialty, setLeadSpecialty] = useState("Estética Avançada");
  const [leadWhatsapp, setLeadWhatsapp] = useState("");
  const [leadBase, setLeadBase] = useState("500 a 1.500 pacientes");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const t = window.setInterval(() => {
      setHeroStep((p) => (p + 1) % HERO_FLOW.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, [autoPlay]);

  const recoveredCount = Math.max(
    1,
    Math.round((inactivePatients * recoveryRate) / 100)
  );
  const monthlyRevenue = recoveredCount * avgTicket;
  const roiMultiple = Math.max(1, monthlyRevenue / PLAN_PRICE);
  const patientsToPay = Math.max(1, Math.ceil(PLAN_PRICE / avgTicket));
  const annualRevenue = monthlyRevenue * 12;
  const liveRoiAmount = 14850 + (heroStep === 3 ? 2200 : 0);

  const openModal = () => {
    setSubmitted(false);
    setModalOpen(true);
  };

  const leadSummary = [
    `Diagnóstico GrowthClinic`,
    `• Responsável: ${leadName || "Não informado"}`,
    `• Clínica: ${leadClinic || "Não informada"} (${leadSpecialty})`,
    `• WhatsApp: ${leadWhatsapp || "Não informado"}`,
    `• Base estimada: ${leadBase}`,
    `• Potencial estimado: ${formatBRL(monthlyRevenue)}/mês`,
  ].join("\n");

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(leadSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* =================================================================
          CLEAN CLINICAL EXECUTIVE NAVBAR
         ================================================================= */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/90 bg-white/95 py-3 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(15,23,42,0.12)]"
            : "bg-white/85 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#047857] text-xs font-extrabold tracking-tight text-white shadow-sm">
              GC
            </span>
            <div className="leading-none">
              <span className="text-[17px] font-bold tracking-tight text-slate-900">
                Growth<span className="text-[#047857]">Clinic</span>
              </span>
              <span className="mt-0.5 block text-[10px] font-medium text-slate-500">
                Recuperação de Receita
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-slate-600 lg:flex">
            <a href="#produto" className="transition hover:text-[#047857]">
              Plataforma
            </a>
            <a href="#calculadora" className="transition hover:text-[#047857]">
              Calculadora ROI
            </a>
            <a href="#comparativo" className="transition hover:text-[#047857]">
              Antes vs. Depois
            </a>
            <a href="#plano" className="transition hover:text-[#047857]">
              Plano Único
            </a>
            <a href="#faq" className="transition hover:text-[#047857]">
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {appLoginHref && (
              <a
                href={appLoginHref}
                className="hidden rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:inline-flex"
              >
                Entrar
              </a>
            )}
            <button
              type="button"
              onClick={openModal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#047857] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#065F46]"
            >
              <span className="whitespace-nowrap sm:hidden">Agendar Demo</span>
              <span className="hidden whitespace-nowrap sm:inline">
                Agendar Demonstração
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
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
              className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-3 px-6 py-5 text-sm font-medium text-slate-700">
                <a
                  href="#produto"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-slate-100 pb-2.5"
                >
                  Plataforma na Prática
                </a>
                <a
                  href="#calculadora"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-slate-100 pb-2.5"
                >
                  Calculadora de ROI
                </a>
                <a
                  href="#comparativo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-slate-100 pb-2.5"
                >
                  Antes vs. Depois
                </a>
                <a
                  href="#plano"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-slate-100 pb-2.5"
                >
                  Plano Único (R$ 950/mês)
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="pb-1"
                >
                  Perguntas Frequentes
                </a>
                {appLoginHref && (
                  <a
                    href={appLoginHref}
                    className="rounded-lg border border-slate-300 py-2.5 text-center text-xs font-semibold text-slate-800"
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
          HERO — ULTRA-CLEAN WHITE & CLINICAL GREEN
         ================================================================= */}
      <section
        id="inicio"
        className="bg-clinical-dots relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#F7FAF8] via-white to-white pt-28 pb-20 sm:pt-36 sm:pb-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="min-w-0 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3.5 py-1.5 text-[11px] font-semibold text-[#047857]"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  WhatsApp Oficial Meta Cloud API · Feito para Clínicas
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
                className="mt-6 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-[48px] lg:text-[52px]"
              >
                Recupere pacientes inativos e orçamentos em{" "}
                <span className="text-[#047857]">Pix confirmado no caixa.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="mt-5 max-w-xl text-[15px] leading-[1.75] text-slate-600 sm:text-[17px]"
              >
                O <strong className="font-semibold text-slate-900">GrowthClinic</strong>{" "}
                reativa automaticamente pacientes parados há 30, 60 e 90 dias no
                WhatsApp oficial, responde{" "}
                <strong className="font-semibold text-slate-900">
                  texto e áudio 24/7 com IA
                </strong>
                , cobra o sinal via Pix na conversa e comprova o retorno real no
                painel financeiro.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#047857] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(4,120,87,0.55)] transition hover:bg-[#065F46]"
                >
                  <span>Agendar Demonstração (15 min)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href="#calculadora"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-[#047857]/40 hover:bg-[#F7FAF8] hover:text-[#047857]"
                >
                  <span>Calcular Retorno da Minha Clínica</span>
                </a>
              </motion.div>

              {/* Trust KPI Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32, ease: EASE }}
                className="mt-10 grid grid-cols-3 gap-5 border-t border-slate-200 pt-6"
              >
                <div>
                  <p className="font-mono text-2xl font-bold text-[#047857]">
                    2 a 3
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-500">
                    pacientes já pagam a mensalidade inteira
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-slate-900">
                    0%
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-500">
                    comissão sobre suas vendas e Pix
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-slate-900">
                    15 min
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-500">
                    implantação assistida sem trocar sistema
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive Product Preview (Crisp White Executive Card) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
              className="min-w-0 lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_-24px_rgba(15,23,42,0.16)]">
                {/* Mock App Topbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#F7FAF8] px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#047857] text-white">
                      <MessageSquare className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Fluxo Real · Clínica Lumina
                      </p>
                      <p className="text-[11px] font-medium text-[#047857]">
                        ● WhatsApp Oficial ativo 24/7
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-white px-3.5 py-1.5 text-right shadow-2xs">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      ROI Recuperado no Mês
                    </p>
                    <motion.p
                      key={liveRoiAmount}
                      initial={{ scale: 1.06 }}
                      animate={{ scale: 1 }}
                      className="font-mono text-sm font-bold text-[#047857]"
                    >
                      {formatBRL(liveRoiAmount)}
                    </motion.p>
                  </div>
                </div>

                {/* Step Switcher */}
                <div className="grid grid-cols-2 gap-1.5 border-b border-slate-100 bg-white px-4 py-3 sm:grid-cols-4">
                  {HERO_FLOW.map((step, idx) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setHeroStep(idx);
                      }}
                      className={`cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                        heroStep === idx
                          ? "bg-[#047857] text-white shadow-xs"
                          : idx < heroStep
                            ? "bg-[#ECFDF5] text-[#047857]"
                            : "bg-slate-100 text-slate-500 hover:bg-slate-200/70 hover:text-slate-700"
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>

                {/* Messages Area */}
                <div className="space-y-3 bg-[#FAFDFB] p-4 sm:p-5">
                  {HERO_FLOW.slice(0, heroStep + 1).map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`flex ${
                        item.role === "audio" || item.role === "receipt"
                          ? "justify-start"
                          : "justify-end"
                      }`}
                    >
                      <div
                        className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                          item.role === "system"
                            ? "border border-slate-200 bg-white text-slate-700"
                            : item.role === "audio"
                              ? "border border-slate-200 bg-white text-slate-800"
                              : item.role === "ai"
                                ? "border border-emerald-200 bg-[#ECFDF5] text-slate-800"
                                : "border border-[#047857]/30 bg-[#064E3B] text-white"
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[10px] font-semibold ${
                              item.role === "receipt"
                                ? "text-emerald-200"
                                : "text-[#047857]"
                            }`}
                          >
                            {item.role === "audio" && (
                              <Mic className="h-3 w-3" />
                            )}
                            {item.role === "ai" && <Bot className="h-3 w-3" />}
                            {item.role === "receipt" && (
                              <FileCheck2 className="h-3 w-3" />
                            )}
                            {item.tag}
                          </span>
                          <span
                            className={`font-mono text-[10px] ${
                              item.role === "receipt"
                                ? "text-emerald-200/80"
                                : "text-slate-400"
                            }`}
                          >
                            {item.time}
                          </span>
                        </div>

                        <p>{item.text}</p>

                        {item.pix && (
                          <div className="mt-2 flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 font-mono text-[10px] font-medium text-[#047857] sm:text-[11px]">
                            <QrCode className="h-3.5 w-3.5 shrink-0" />
                            <span className="min-w-0 break-all sm:truncate">
                              {item.pix}
                            </span>
                          </div>
                        )}

                        {item.role === "receipt" && (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2 text-[10px] font-semibold">
                            <span className="inline-flex items-center gap-1 text-emerald-200">
                              <BellRing className="h-3 w-3" />
                              Alerta enviado à recepção
                            </span>
                            <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-white">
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
          TRUST & COMPATIBILITY BAR
         ================================================================= */}
      <section className="border-b border-slate-200/80 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Infraestrutura Profissional
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs font-semibold text-slate-600">
            {[
              "Meta Cloud API Oficial",
              "IA Multimodal (Áudio + Comprovante Pix)",
              "Compatível com Clinicorp, Feegow & Doctoralia",
              "Isolamento RLS + Cofre AES-256 + LGPD",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-[#047857]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          INTERACTIVE PLATFORM SHOWCASE (4 TABS)
         ================================================================= */}
      <section id="produto" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#047857]">
              Por Dentro do GrowthClinic
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Quatro motores integrados trabalhando pela agenda da sua clínica
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Navegue pelas abas abaixo e veja exatamente como o sistema opera do
              primeiro contato até o Pix confirmado no caixa.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-2">
            {DEMO_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`demo-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#047857] text-white shadow-sm"
                      : "border border-slate-200 bg-[#F7FAF8] text-slate-600 hover:border-emerald-300 hover:text-[#047857]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-[#F7FAF8] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {activeTab === "reativacao" && (
                <motion.div
                  key="reativacao"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold text-[#047857]">
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      Réguas 30 / 60 / 90+ dias + Orçamentos
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      Importe sua base e reative pacientes sem esforço manual.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Envie a planilha do Clinicorp, Feegow, Simples Dental ou
                      Excel. O GrowthClinic classifica automaticamente quem está
                      inativo e dispara mensagens personalizadas dentro da janela
                      comercial e da cota diária anti-bloqueio.
                    </p>
                    <ul className="space-y-2.5 text-xs font-medium text-slate-700">
                      {[
                        "Sincronização de templates aprovados na Meta em 1 clique",
                        "Cadência multi-passo que pausa automaticamente quando o paciente responde",
                        "Respeito automático a opt-out LGPD e horário comercial",
                      ].map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <p className="text-xs font-bold text-slate-900">
                        Pacientes Segmentados por Inatividade
                      </p>
                      <div className="flex gap-1.5 font-mono text-[10px] font-semibold">
                        <span className="rounded-md bg-amber-50 px-2 py-0.5 text-amber-700">
                          30d: 142
                        </span>
                        <span className="rounded-md bg-orange-50 px-2 py-0.5 text-orange-700">
                          60d: 218
                        </span>
                        <span className="rounded-md bg-rose-50 px-2 py-0.5 text-rose-700">
                          90+d: 384
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {[
                        {
                          name: "Dra. Mariana Costa",
                          proc: "Bioestimulador de Colágeno · 60+ dias",
                          val: "R$ 2.200",
                          status: "Respondeu · Pix enviado",
                          cls: "bg-[#ECFDF5] text-[#047857]",
                        },
                        {
                          name: "Roberto Almeida",
                          proc: "Orçamento Implante Unitário · 48h",
                          val: "R$ 3.800",
                          status: "Follow-up 2 agendado",
                          cls: "bg-amber-50 text-amber-700",
                        },
                        {
                          name: "Fernanda Oliveira",
                          proc: "Toxina Botulínica · 90+ dias",
                          val: "R$ 1.450",
                          status: "Retorno confirmado",
                          cls: "bg-[#ECFDF5] text-[#047857]",
                        },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-slate-900">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {row.proc}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono font-bold text-slate-900">
                              {row.val}
                            </p>
                            <span
                              className={`mt-0.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${row.cls}`}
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold text-[#047857]">
                      <Mic className="h-3.5 w-3.5" />
                      SDR Multimodal 24/7
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      Entende áudios, lê comprovante Pix e chama a recepção na hora certa.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Se o paciente envia um áudio às 21h30, a IA transcreve e
                      responde em segundos usando apenas os valores oficiais da
                      sua tabela. Quando chega um comprovante Pix ou dúvida
                      sensível, sua gestora recebe alerta imediato no WhatsApp.
                    </p>
                    <ul className="space-y-2.5 text-xs font-medium text-slate-700">
                      {[
                        "Transcrição automática de notas de voz em português",
                        "Detecção de comprovante Pix com valor + confirmação em 1 clique",
                        "Handoff humano instantâneo e link oficial da agenda online",
                      ].map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#047857]" />
                        <span className="text-xs font-bold text-slate-900">
                          Inbox ao Vivo · Camila Nogueira
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700">
                        <UserCheck className="h-3 w-3" />
                        Pronto para confirmação
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 text-xs">
                      <div className="max-w-[88%] rounded-2xl border border-slate-200 bg-slate-50 p-3">
                        <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#047857] shadow-2xs">
                          <Mic className="h-3 w-3" />
                          Áudio transcrito pela IA
                        </span>
                        <p className="text-slate-700">
                          “Oi! Quero agendar a limpeza dental + clareamento que
                          orçamos mês passado. Pode me passar o Pix do sinal?”
                        </p>
                      </div>

                      <div className="ml-auto max-w-[88%] rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-3 text-slate-800">
                        <p className="mb-1 text-[10px] font-bold uppercase text-[#047857]">
                          SDR IA 24/7 · Tabela Oficial
                        </p>
                        <p>
                          Claro, Camila! Reservei sua avaliação com sinal de R$
                          250,00 (abatido no total de R$ 1.350,00). Pode enviar o
                          comprovante por aqui para confirmarmos seu horário!
                        </p>
                        <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] font-medium text-[#047857]">
                          <CheckCheck className="h-3.5 w-3.5" />
                          Lida
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-[#064E3B] p-3 text-white">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <FileCheck2 className="h-4 w-4 text-emerald-300" />
                          Comprovante Pix detectado · R$ 250,00
                        </span>
                        <span className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-[#064E3B]">
                          Confirmar no ROI ✓
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "roi" && (
                <motion.div
                  key="roi"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold text-[#047857]">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Auditoria Financeira Real
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      Saiba exatamente quantos reais voltaram para a clínica.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Nada de métricas de vaidade. O livro-razão do GrowthClinic
                      rastreia cada real recuperado até o paciente, a campanha de
                      origem e o Pix confirmado — mostrando o retorno exato sobre
                      os R$ 950/mês.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                          Recuperado (Mês)
                        </p>
                        <p className="mt-1 font-mono text-xl font-extrabold text-slate-900 sm:text-2xl">
                          R$ 17.050
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Retorno s/ Plano
                        </p>
                        <p className="mt-1 font-mono text-xl font-extrabold text-[#047857] sm:text-2xl">
                          17,9x
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Pix Confirmados
                        </p>
                        <p className="mt-1 font-mono text-xl font-extrabold text-slate-900 sm:text-2xl">
                          14
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-slate-100 bg-[#F7FAF8] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Evolução Semanal de Receita Recuperada
                      </p>
                      <div className="mt-4 flex h-28 items-end gap-3">
                        {[
                          { wk: "Sem 1", pct: 44, val: "R$ 2.9k" },
                          { wk: "Sem 2", pct: 64, val: "R$ 4.1k" },
                          { wk: "Sem 3", pct: 80, val: "R$ 4.8k" },
                          { wk: "Sem 4", pct: 100, val: "R$ 5.2k" },
                        ].map((b) => (
                          <div
                            key={b.wk}
                            className="flex flex-1 flex-col items-center gap-1.5"
                          >
                            <span className="font-mono text-[10px] font-bold text-[#047857]">
                              {b.val}
                            </span>
                            <div className="w-full overflow-hidden rounded-t-lg bg-emerald-100">
                              <div
                                style={{ height: `${Math.round(b.pct * 0.78)}px` }}
                                className="w-full rounded-t-lg bg-[#047857]"
                              />
                            </div>
                            <span className="text-[10px] font-medium text-slate-500">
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold text-[#047857]">
                      <Lock className="h-3.5 w-3.5" />
                      Segurança de Nível Hospitalar & Bancário
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      Seus pacientes e seu número protegidos de ponta a ponta.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Desenvolvido com isolamento rigoroso por clínica (RLS no
                      PostgreSQL), criptografia AES-256-GCM para credenciais e
                      conformidade nativa com a LGPD.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                    {[
                      {
                        icon: ShieldCheck,
                        title: "API Oficial Meta Cloud",
                        desc: "Zero gambiarras de QR Code. Templates aprovados, cota diária real e janela comercial.",
                      },
                      {
                        icon: Database,
                        title: "Isolamento Multi-Tenant RLS",
                        desc: "Cada clínica enxerga exclusivamente seus próprios pacientes e conversas no banco.",
                      },
                      {
                        icon: Lock,
                        title: "Cofre AES-256-GCM",
                        desc: "Tokens da Meta e chaves de pagamento armazenados criptografados no servidor.",
                      },
                      {
                        icon: Zap,
                        title: "LGPD Nativa",
                        desc: "Descadastramento automático por palavra-chave, trilha de auditoria e exportação em 1 clique.",
                      },
                    ].map((sec) => {
                      const SIcon = sec.icon;
                      return (
                        <div
                          key={sec.title}
                          className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                        >
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#047857]">
                            <SIcon className="h-4 w-4" />
                          </span>
                          <h4 className="mt-3 text-sm font-bold text-slate-900">
                            {sec.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
          INTERACTIVE ROI CALCULATOR
         ================================================================= */}
      <section
        id="calculadora"
        className="scroll-mt-20 border-y border-slate-200/80 bg-[#F7FAF8] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#047857]">
              Calculadora de Receita Parada
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Quanto dinheiro está parado hoje na base da sua clínica?
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Simule com os números reais da sua clínica usando uma taxa
              conservadora de retorno.
            </p>
          </div>

          <div className="mt-10 grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.14)] sm:p-10 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="calc-inativos"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Pacientes inativos (30 a 180+ dias sem retorno)
                  </label>
                  <span className="font-mono text-lg font-bold text-[#047857]">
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
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                  <span>100</span>
                  <span>2.500</span>
                  <span>5.000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="calc-ticket"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Ticket médio da consulta / procedimento
                  </label>
                  <span className="font-mono text-lg font-bold text-[#047857]">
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
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                  <span>R$ 250</span>
                  <span>R$ 2.500</span>
                  <span>R$ 5.000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="calc-taxa"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Taxa conservadora de retorno mensal
                  </label>
                  <span className="font-mono text-lg font-bold text-[#047857]">
                    {recoveryRate}% ({recoveredCount} pacientes/mês)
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
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                  <span>3% (conservador)</span>
                  <span>8% (média)</span>
                  <span>15% (otimizado)</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#064E3B] p-7 text-white lg:col-span-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                  Potencial Recuperável / Mês
                </p>
                <p className="mt-2 font-mono text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {formatBRL(monthlyRevenue)}
                </p>
                <p className="mt-2 text-xs text-emerald-100/90">
                  Projeção anual de{" "}
                  <strong className="text-white">
                    {formatBRL(annualRevenue)}/ano
                  </strong>{" "}
                  vinda da base que sua clínica já possui.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                  <div>
                    <p className="text-[11px] text-emerald-200/85">
                      Retorno sobre R$ 950
                    </p>
                    <p className="mt-0.5 font-mono text-2xl font-bold text-white">
                      {roiMultiple.toFixed(1)}x
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-emerald-200/85">
                      Paga o sistema com
                    </p>
                    <p className="mt-0.5 font-mono text-2xl font-bold text-white">
                      {patientsToPay}{" "}
                      <span className="text-xs font-normal text-emerald-200">
                        {patientsToPay === 1 ? "paciente" : "pacientes"}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={openModal}
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#064E3B] shadow-sm transition hover:bg-emerald-50"
              >
                <span>Agendar Diagnóstico Gratuito</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          BEFORE VS. AFTER
         ================================================================= */}
      <section id="comparativo" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#047857]">
              Comparativo Direto
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Operação Manual vs. GrowthClinic 24/7
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Sem o GrowthClinic
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Recepção sobrecarregada e faturamento perdido
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm text-slate-600">
                {[
                  "Centenas de pacientes de 60–90 dias parados no prontuário sem contato",
                  "Orçamentos de alto valor sem follow-up por falta de tempo da equipe",
                  "Paciente manda áudio à noite e fecha na concorrência antes da manhã",
                  "Faltas frequentes por não confirmar sinal via Pix no agendamento",
                  "Nenhuma prova real de quantos reais o WhatsApp recuperou no mês",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#047857] bg-[#F7FAF8] p-7 shadow-[0_16px_44px_-24px_rgba(4,120,87,0.28)]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#047857]">
                Com o GrowthClinic
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Agenda previsível, resposta em segundos e ROI auditável
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                {[
                  "Réguas 30/60/90d ativas todos os dias na API Oficial da Meta",
                  "Follow-up automático de orçamentos em 24h, 3d e 7d sem esquecimento",
                  "IA responde texto e áudio em segundos — inclusive à noite e fins de semana",
                  "Pix do sinal na conversa + leitura de comprovante + alerta à gestora",
                  "Livro-razão em tempo real provando cada paciente e valor recuperado",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SPECIALTIES
         ================================================================= */}
      <section className="border-y border-slate-200/80 bg-[#F7FAF8] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#047857]">
                Especialidades Atendidas
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                Feito para clínicas de alta recorrência e ticket particular
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Stethoscope className="h-4 w-4 text-[#047857]" />
              Terminologia personalizável por especialidade
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALTIES.map((sp) => (
              <div
                key={sp.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:border-emerald-300"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#047857]">
                    {sp.ticket}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {sp.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {sp.detail}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-semibold leading-relaxed text-[#047857]">
                  {sp.payback}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          PRICING — CLEAN EXECUTIVE SINGLE PLAN
         ================================================================= */}
      <section id="plano" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_-28px_rgba(15,23,42,0.16)]">
            <div className="border-b border-emerald-900/15 bg-[#064E3B] p-8 text-white sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-emerald-100">
                    <Building2 className="h-3.5 w-3.5" />
                    Plano Único · Implantação Assistida Inclusa
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold text-white">
                    Simples, previsível e sem comissão
                  </h2>
                  <p className="mt-1.5 max-w-lg text-sm text-emerald-100/90">
                    Todos os módulos liberados, sem cobrança por usuário e sem
                    contrato de fidelidade.
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs font-medium text-emerald-200">
                    Mensalidade fixa
                  </p>
                  <p className="mt-1 font-mono text-5xl font-extrabold text-white">
                    R$ 950
                  </p>
                  <p className="mt-1 text-xs text-emerald-200">
                    por mês · 7 dias de teste
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 sm:p-10">
              <ul className="grid gap-3.5 sm:grid-cols-2">
                {PLAN_FEATURES.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-[#F7FAF8] p-5 sm:flex-row">
                <div className="flex items-center gap-3">
                  <CalendarCheck2 className="h-8 w-8 shrink-0 text-[#047857]" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Implantação guiada em 15 minutos
                    </p>
                    <p className="text-xs text-slate-600">
                      Conectamos seu WhatsApp oficial e deixamos a primeira
                      campanha rodando com você.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#047857] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#065F46] sm:w-auto"
                >
                  <span>Agendar Implantação</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          FAQ
         ================================================================= */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-slate-200/80 bg-[#F7FAF8] py-20"
      >
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#047857]">
              Perguntas Frequentes
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Transparência total antes de começar
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:text-[#047857]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#047857] transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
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
          FOOTER
         ================================================================= */}
      <footer className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-emerald-200 bg-[#F7FAF8] p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Veja o GrowthClinic rodando ao vivo na prática
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Agende uma demonstração direta de 15 minutos focada no potencial
                de recuperação da sua clínica.
              </p>
            </div>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#047857] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#065F46]"
            >
              <span>Agendar Demonstração</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-7 text-xs text-slate-500 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#047857] text-[10px] font-bold text-white">
                GC
              </span>
              <span>
                GrowthClinic © {new Date().getFullYear()} · Plataforma B2B de
                Recuperação de Receita para Clínicas
              </span>
            </div>
            <span className="font-medium text-slate-400">
              Meta Cloud API · Gemini Flash · Conformidade LGPD
            </span>
          </div>
        </div>
      </footer>

      {/* =================================================================
          DEMO & ROI DIAGNOSIS MODAL (WHITE & GREEN)
         ================================================================= */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#047857]">
                    <Clock className="h-3.5 w-3.5" />
                    Demonstração Executiva · 15 Minutos
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-slate-900">
                    Agendar Diagnóstico da Clínica
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Fechar"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!submitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Seu Nome *
                      </label>
                      <input
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Dra. Carla Mendes"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        WhatsApp com DDD *
                      </label>
                      <input
                        required
                        value={leadWhatsapp}
                        onChange={(e) => setLeadWhatsapp(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder-slate-400 focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Nome da Clínica *
                    </label>
                    <input
                      required
                      value={leadClinic}
                      onChange={(e) => setLeadClinic(e.target.value)}
                      placeholder="Ex: Instituto Lumina Odontologia & Estética"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#047857] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Especialidade Principal
                      </label>
                      <select
                        value={leadSpecialty}
                        onChange={(e) => setLeadSpecialty(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs text-slate-800 focus:border-[#047857] focus:outline-none"
                      >
                        <option>Estética Avançada</option>
                        <option>Odontologia / Implantes</option>
                        <option>Clínica Médica Particular</option>
                        <option>Dermatologia / Nutrologia</option>
                        <option>Outro Segmento Recorrente</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Base Estimada de Pacientes
                      </label>
                      <select
                        value={leadBase}
                        onChange={(e) => setLeadBase(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs text-slate-800 focus:border-[#047857] focus:outline-none"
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
                    className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#047857] py-3.5 text-sm font-semibold text-white transition hover:bg-[#065F46]"
                  >
                    <span>Gerar Diagnóstico & Agendar</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-4 text-xs text-slate-800">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#047857]">
                      <CheckCircle2 className="h-4 w-4" />
                      Diagnóstico gerado para {leadClinic}!
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-700">
                      {leadSummary}
                    </pre>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={copySummary}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#047857]" />
                          Copiado!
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
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#047857] px-4 py-3 text-xs font-semibold text-white hover:bg-[#065F46]"
                      >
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
