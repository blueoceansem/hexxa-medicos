import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CalendarSearch,
  Check,
  CreditCard,
  KeyRound,
  Layers,
  NotebookPen,
  Plus,
  Send,
  Share2,
  UserX,
  type LucideIcon,
} from "lucide-react";

import markAsset from "@/assets/hexxa-mark.png.asset.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { CHECKOUT_URLS, LEGAL_URLS } from "./config";
import { AgendaMock, BookingMock, ConfirmationMock, HeroMock, InboxMock } from "./mocks";
import { Reveal, seq } from "./reveal";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const h2 = "text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]";
const lead = "text-base leading-relaxed text-body sm:text-lg";

function Logo({ onInk = false }: { onInk?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Hexxa">
      <span className={cn("grid place-items-center", onInk && "size-9 rounded-lg bg-ink-foreground")}>
        <img src={markAsset.url} alt="" width={32} height={32} className={onInk ? "size-6" : "size-8"} />
      </span>
      <span
        className={cn(
          "text-xl font-semibold tracking-tight",
          onInk ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Hexxa
      </span>
    </a>
  );
}

function Arrow() {
  return <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />;
}

/** Faint hexagon outline pattern for the dark break sections. */
function HexPattern({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full text-ink-foreground opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
    >
      <defs>
        <pattern id={id} width="84" height="48.5" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
          <path
            d="M21 0 L42 0 L52.5 18.2 L42 36.4 L21 36.4 L10.5 18.2 Z M52.5 18.2 L84 18.2 M0 18.2 L10.5 18.2 M21 36.4 L21 48.5 M42 36.4 L42 48.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* ---------------- Header ---------------- */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#solucao", label: "Como funciona" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      <div className={cn(container, "flex h-[72px] items-center justify-between gap-4")}>
        <Logo />
        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-body transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="hero" className="h-10 px-4 font-semibold">
          <a href="#planos">Ver os planos!</a>
        </Button>
      </div>
    </header>
  );
}

/* ---------------- Seção 1: Hero ---------------- */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid-fade absolute inset-0" />
      <div className={cn(container, "relative pt-14 pb-24 text-center sm:pt-20 lg:pb-32")}>
        <Reveal>
          <h1 className="mx-auto max-w-4xl text-[2.1rem] leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]">
            Sua recepção confirma consulta por consulta e, mesmo assim, o horário fica vazio
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className={cn(lead, "mx-auto mt-6 max-w-2xl")}>
            A Hexxa organiza a agenda do seu consultório e confirma as consultas pelo WhatsApp de
            forma automática. Você vê quem confirmou, quem pediu outro horário e quais horários
            estão livres, em um só lugar.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex justify-center">
            <Button asChild variant="hero" size="xl">
              <a href="#planos">
                Ver os planos!
                <Arrow />
              </a>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={360} variant="scale" className="mt-16 sm:mt-20">
          <HeroMock />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Seção 2: Dor ---------------- */
const PAINS: { icon: LucideIcon; anim: string; text: string }[] = [
  {
    icon: CalendarSearch,
    anim: "anim-float",
    text: "Para marcar um horário, a recepção consulta a agenda, oferece opções e espera o paciente responder.",
  },
  {
    icon: Send,
    anim: "anim-nudge",
    text: "Todo dia alguém precisa mandar mensagem para cada paciente, um por um, para confirmar a consulta.",
  },
  {
    icon: NotebookPen,
    anim: "anim-wiggle",
    text: "A agenda fica dividida entre sistema, caderno e conversas do WhatsApp, e ninguém sabe ao certo quem já confirmou.",
  },
  {
    icon: UserX,
    anim: "anim-shake",
    text: "Quando o paciente falta sem avisar, o consultório perde a consulta e continua pagando pela estrutura reservada.",
  },
];

function IconBadge({ icon: Icon, anim, className }: { icon: LucideIcon; anim: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full border border-primary/20 bg-secondary/70 text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
        className,
      )}
    >
      <Icon className={cn("size-5", anim)} strokeWidth={1.75} />
    </span>
  );
}

export function Pain() {
  return (
    <section className="border-y bg-card">
      <div className={cn(container, "py-20 sm:py-28")}>
        <Reveal>
          <h2 className={cn(h2, "mx-auto max-w-3xl text-center")}>
            Quanto tempo a sua equipe gasta por dia só para marcar e confirmar consultas?
          </h2>
        </Reveal>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-16">
          <Reveal variant="left">
            <InboxMock />
          </Reveal>
          <div className="grid gap-4">
            {PAINS.map((p, i) => (
              <Reveal key={p.text} delay={i * 110}>
                <article className="group relative flex h-full items-center gap-5 rounded-2xl border bg-background p-5 pr-12 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft sm:p-6 sm:pr-14">
                  <IconBadge icon={p.icon} anim={p.anim} />
                  <p className="text-[15px] leading-relaxed text-body sm:text-base">{p.text}</p>
                  <span className="absolute top-4 right-5 text-xs font-semibold text-muted-foreground/60 tabular-nums">
                    0{i + 1}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Quebra: frase de transição ---------------- */
export function Transition() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <HexPattern id="hex-transition" />
      <div className={cn(container, "relative py-20 text-center sm:py-28")}>
        <Reveal>
          <span aria-hidden="true" className="mx-auto mb-8 block h-px w-14 bg-ink-muted/60" />
          <p className="mx-auto max-w-3xl text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[2.1rem] sm:leading-[1.25]">
            Seu consultório não deveria depender de alguém lembrar de mandar mensagem para cada
            paciente.
          </p>
          <span aria-hidden="true" className="mx-auto mt-8 block h-px w-14 bg-ink-muted/60" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Seção 3: Solução ---------------- */
const PILLARS: { title: string; text: string; mock: ReactNode }[] = [
  {
    title: "Agenda em um só lugar",
    text: "Você e a recepção veem os horários livres e ocupados na mesma agenda, também pelo celular.",
    mock: <AgendaMock />,
  },
  {
    title: "Paciente marca pelo link",
    text: "Você envia um link com os horários disponíveis e o paciente escolhe, sem troca de mensagens.",
    mock: <BookingMock />,
  },
  {
    title: "Confirmação automática",
    text: "A Hexxa confirma a consulta pelo WhatsApp. O paciente confirma ou pede outro horário, e a resposta aparece na agenda.",
    mock: <ConfirmationMock />,
  },
];

export function Solution() {
  return (
    <section id="solucao">
      <div className={cn(container, "pt-20 sm:pt-28")}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className={h2}>
            Feito para o que mais toma tempo da recepção: marcar e confirmar consultas.
          </h2>
          <p className={cn(lead, "mt-6")}>
            A Hexxa junta os agendamentos em uma agenda só, deixa o paciente escolher o horário por
            um link e confirma cada consulta pelo WhatsApp antes do atendimento.
          </p>
        </Reveal>
      </div>

      <div className="mt-8 divide-y">
        {PILLARS.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <div key={p.title}>
              <div
                className={cn(
                  container,
                  "grid items-center gap-12 py-16 sm:py-24 lg:gap-16",
                  flip
                    ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
                    : "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]",
                )}
              >
                <Reveal variant={flip ? "right" : "left"} className={cn(flip && "lg:order-2")}>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-primary tabular-nums">0{i + 1}</span>
                    <span aria-hidden="true" className="line-grow h-px w-16 bg-primary/40" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-[2rem] sm:leading-tight">
                    {p.title}
                  </h3>
                  <p className={cn(lead, "mt-4 max-w-md")}>{p.text}</p>
                </Reveal>
                <Reveal variant={flip ? "left" : "right"} delay={120} className={cn(flip && "lg:order-1")}>
                  {p.mock}
                </Reveal>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Comece em 3 passos ---------------- */
const STEPS: { icon: LucideIcon; anim: string; text: string }[] = [
  { icon: CreditCard, anim: "anim-float", text: "Escolha o plano e faça o pagamento online." },
  {
    icon: KeyRound,
    anim: "anim-wiggle",
    text: "Receba seu acesso logo após a confirmação do pagamento.",
  },
  {
    icon: Share2,
    anim: "anim-beat",
    text: "Compartilhe o link de agendamento com os pacientes e deixe a Hexxa cuidar das confirmações.",
  },
];

export function Steps() {
  return (
    <section className="border-y bg-card">
      <div className={cn(container, "py-20 text-center sm:py-28")}>
        <Reveal>
          <h2 className={h2}>Comece em 3 passos:</h2>
        </Reveal>
        <Reveal className="relative mt-14" delay={100}>
          <span
            aria-hidden="true"
            className="line-grow absolute top-7 right-[16.66%] left-[16.66%] hidden h-px bg-primary/30 md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.text} className="seq group flex flex-col items-center" style={seq(i * 1.2)}>
                <span className="relative">
                  <IconBadge icon={s.icon} anim={s.anim} className="size-14 bg-card" />
                  <span className="absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                </span>
                <p className="mt-6 max-w-[17rem] text-base leading-relaxed text-body">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={150} className="mt-14 flex justify-center">
          <Button asChild variant="hero" size="xl">
            <a href="#planos">
              Escolher meu plano!
              <Arrow />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Seção 4: Planos ---------------- */
type Plan = {
  name: string;
  badge?: string;
  title: string;
  text: string;
  includes: string[];
  price: string;
  cta: string;
  href: string;
  featured: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Básico",
    title: "Agenda",
    text: "Para organizar os horários e deixar o paciente marcar sozinho.",
    includes: [
      "Agenda em um só lugar",
      "Link para o paciente escolher o horário",
      "Acesso para você e a recepção, também pelo celular",
    ],
    price: "R$ 79",
    cta: "Assinar o Básico",
    href: CHECKOUT_URLS.basico || "#planos",
    featured: false,
  },
  {
    name: "Avançado",
    badge: "Mais completo",
    title: "Agenda + Confirmação",
    text: "Para tirar da recepção o trabalho de confirmar cada consulta.",
    includes: [
      "Tudo do Básico",
      "Confirmação automática pelo WhatsApp antes da consulta",
      "Respostas dos pacientes direto na agenda",
      "Pedidos de troca de horário recebidos antes do atendimento",
    ],
    price: "R$ 90",
    cta: "Assinar o Avançado",
    href: CHECKOUT_URLS.avancado || "#planos",
    featured: true,
  },
];

function AnimatedCheck({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-[18px] shrink-0 text-primary" fill="none" aria-hidden="true">
      <path
        className="draw-check"
        style={seq(i)}
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Plans() {
  return (
    <section id="planos">
      <div className={cn(container, "py-20 sm:py-28")}>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className={h2}>Escolha por onde seu consultório começa.</h2>
          <p className={cn(lead, "mt-5")}>
            Comece organizando a agenda ou resolva agenda e confirmação de consultas de uma vez.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 140} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-9",
                  plan.featured
                    ? "border-primary bg-secondary/60 shadow-lift"
                    : "bg-card shadow-soft hover:border-primary/30",
                )}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-primary-foreground uppercase">
                    {plan.badge}
                  </span>
                )}
                <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                  {plan.name}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
                  {plan.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{plan.text}</p>

                <p className="mt-7 flex items-baseline gap-1">
                  <span className="text-[2.6rem] leading-none font-semibold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-base font-medium text-muted-foreground">/mês</span>
                </p>

                <Button
                  asChild
                  variant={plan.featured ? "hero" : "soft"}
                  size="xl"
                  className="mt-7 w-full"
                >
                  <a href={plan.href}>
                    {plan.cta}
                    <Arrow />
                  </a>
                </Button>

                <ul className="mt-8 space-y-3.5 border-t pt-7">
                  {plan.includes.map((item, j) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-snug text-body">
                      <AnimatedCheck i={j + i * 2} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mx-auto mt-8 max-w-4xl">
          <div className="grid gap-5 rounded-2xl border border-primary/15 bg-secondary/60 p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-7">
            <span className="grid size-12 place-items-center rounded-full bg-card text-primary">
              <Layers className="anim-float size-5" strokeWidth={1.75} />
            </span>
            <p className="text-[15px] leading-relaxed text-body">
              <span className="font-semibold text-foreground">
                Pagamento online e acesso liberado logo após a confirmação.
              </span>{" "}
              Precisa também de prontuário, receita digital, nota fiscal ou financeiro? Tudo isso faz
              parte da plataforma completa da Hexxa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Seção 5: FAQ ---------------- */
const FAQ: { q: string; a: string }[] = [
  {
    q: "O que é a Hexxa?",
    a: "Um sistema para médicos e clínicas que organiza a agenda e confirma as consultas pelo WhatsApp. A plataforma completa também tem prontuário, receita digital, nota fiscal e financeiro.",
  },
  {
    q: "Preciso falar com um vendedor para começar?",
    a: "Não. Você escolhe o plano, paga online e recebe o acesso logo depois.",
  },
  {
    q: "Como funciona a confirmação pelo WhatsApp?",
    a: "Antes da consulta, a Hexxa envia uma mensagem ao paciente. Ele confirma ou pede outro horário, e a resposta aparece na sua agenda.",
  },
  {
    q: "Já uso outro sistema. Vou perder meus dados?",
    a: "Não. A Hexxa migra dados de mais de 100 sistemas. No primeiro acesso, você escolhe o seu sistema atual e segue o passo a passo para trazer as informações.",
  },
  {
    q: "Funciona para consultório com um médico só?",
    a: "Sim. Os planos servem tanto para quem atende sozinho quanto para clínicas com equipe.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t bg-card">
      <div className={cn(container, "py-20 sm:py-28")}>
        <Reveal>
          <h2 className={cn(h2, "text-center")}>FAQ</h2>
        </Reveal>
        <Reveal delay={120} className="mx-auto mt-12 max-w-3xl">
          <div className="rounded-2xl border bg-background px-6 sm:px-8">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-semibold transition-colors hover:text-primary sm:text-[17px]"
                    >
                      {item.q}
                      <Plus
                        className={cn(
                          "size-5 shrink-0 text-primary transition-transform duration-300",
                          isOpen && "rotate-45",
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-${i}`}
                    role="region"
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 text-[15px] leading-relaxed text-body sm:pr-10">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Seção 6: CTA final + rodapé ---------------- */
export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <HexPattern id="hex-final" />
      <div className={cn(container, "relative py-24 text-center sm:py-32")}>
        <Reveal>
          <h2 className={cn(h2, "mx-auto max-w-3xl")}>
            Sua recepção não precisa confirmar paciente por paciente todos os dias.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Escolha seu plano, receba o acesso na hora e deixe a Hexxa cuidar da agenda e das
            confirmações.
          </p>
        </Reveal>
        <Reveal delay={150} className="mt-10 flex justify-center">
          <Button asChild variant="hero" size="xl" className="border border-ink-border">
            <a href="#planos">
              Escolher meu plano
              <Arrow />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-muted">
      <div
        className={cn(
          container,
          "flex flex-col items-center justify-between gap-6 py-8 text-[13px] sm:flex-row",
        )}
      >
        <Logo onInk />
        <nav className="flex items-center gap-3" aria-label="Rodapé">
          <a href={LEGAL_URLS.termos} className="transition-colors hover:text-ink-foreground">
            Termos de uso
          </a>
          <span aria-hidden="true">·</span>
          <a href={LEGAL_URLS.privacidade} className="transition-colors hover:text-ink-foreground">
            Política de privacidade
          </a>
        </nav>
      </div>
    </footer>
  );
}
