import type { ReactNode } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  Check,
  CheckCheck,
  Link2,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Plus,
  Search,
  Smile,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { seq } from "./reveal";

/* Illustrative product screens. They are decorative, so each root is aria-hidden. */

type Status = "confirmed" | "reschedule" | "free" | "waiting";

const STATUS: Record<Status, { label: string; className: string }> = {
  confirmed: { label: "Confirmado", className: "bg-success-soft text-primary" },
  reschedule: { label: "Pediu outro horário", className: "bg-warning-soft text-warning" },
  free: { label: "Livre", className: "border border-dashed border-border text-muted-foreground" },
  waiting: { label: "Aguardando", className: "bg-muted text-muted-foreground" },
};

function Pill({ status, className }: { status: Status; className?: string }) {
  const s = STATUS[status];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10px] font-semibold leading-none whitespace-nowrap",
        s.className,
        className,
      )}
    >
      {s.label}
    </span>
  );
}

const DAY: { time: string; name: string; kind: string; status: Status }[] = [
  { time: "09:00", name: "João Ferreira", kind: "Retorno", status: "confirmed" },
  { time: "10:15", name: "Mariana Costa", kind: "Consulta", status: "confirmed" },
  { time: "11:30", name: "Horário livre", kind: "", status: "free" },
  { time: "14:00", name: "Carlos Mendes", kind: "Exames", status: "reschedule" },
  { time: "15:30", name: "Ana Beatriz Silva", kind: "Retorno", status: "confirmed" },
];

function Row({ item, i }: { item: (typeof DAY)[number]; i: number }) {
  return (
    <div
      className="seq grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b py-3 last:border-b-0"
      style={seq(i)}
    >
      <span className="w-10 text-xs text-muted-foreground tabular-nums">{item.time}</span>
      <div className="min-w-0">
        <p
          className={cn(
            "truncate text-[13px] font-medium",
            item.status === "free" ? "text-muted-foreground" : "text-foreground",
          )}
        >
          {item.name}
        </p>
        {item.kind && <p className="text-[11px] text-muted-foreground">{item.kind}</p>}
      </div>
      <Pill status={item.status} />
    </div>
  );
}

/* ---------- WhatsApp phone ---------- */
type Msg = {
  from: "clinic" | "patient";
  text: ReactNode;
  time: string;
  /** stagger position for the entrance */
  i: number;
  buttons?: string[];
  link?: { title: string; url: string };
};

function PhoneFrame({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return (
    <div className={cn("rounded-[2.5rem] bg-foreground p-2 shadow-lift", className)}>
      <div className="relative overflow-hidden rounded-[2rem] bg-wa-wall">{children}</div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between bg-wa-header px-5 pt-2 text-[10px] font-medium text-wa-header-foreground/90">
      <span className="tabular-nums">09:41</span>
      <span className="h-3.5 w-14 rounded-full bg-foreground" />
      <span className="flex items-center gap-1">
        <span className="h-2 w-3 rounded-[2px] border border-current" />
      </span>
    </div>
  );
}

function ChatBubble({ msg }: { msg: Msg }) {
  const incoming = msg.from === "clinic";
  return (
    <div
      className={cn("seq flex flex-col gap-1", incoming ? "items-start" : "items-end")}
      style={seq(msg.i)}
    >
      <div
        className={cn(
          "max-w-[88%] rounded-xl px-2.5 pt-1.5 pb-1 text-[12px] leading-snug text-foreground shadow-xs",
          incoming ? "rounded-tl-none bg-card" : "rounded-tr-none bg-wa-out",
        )}
      >
        {msg.link && (
          <div className="mb-1.5 overflow-hidden rounded-lg bg-muted">
            <div className="flex items-center gap-2 border-l-[3px] border-wa-header px-2.5 py-2">
              <Link2 className="size-3.5 shrink-0 text-wa-header" />
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold">{msg.link.title}</p>
                <p className="truncate text-[10px] text-muted-foreground">{msg.link.url}</p>
              </div>
            </div>
          </div>
        )}
        {msg.text}
        <span className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-muted-foreground tabular-nums">
          {msg.time}
          {!incoming && <CheckCheck className="size-3 text-wa-tick" />}
        </span>
      </div>
      {msg.buttons && (
        <div className="grid w-[88%] gap-1">
          {msg.buttons.map((b) => (
            <span
              key={b}
              className="rounded-xl bg-card py-2 text-center text-[12px] font-medium text-wa-header shadow-xs"
            >
              {b}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function WhatsPhone({
  name,
  initials,
  messages,
  className,
}: {
  name: string;
  initials: string;
  messages: Msg[];
  className?: string;
}) {
  return (
    <PhoneFrame className={className}>
      <StatusBar />
      <div className="flex items-center gap-2 bg-wa-header px-3 pt-2 pb-2.5 text-wa-header-foreground">
        <ArrowLeft className="size-4 shrink-0" />
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-wa-header-foreground/20 text-[11px] font-semibold">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] leading-tight font-semibold">{name}</p>
          <p className="text-[10px] leading-tight opacity-80">online</p>
        </div>
        <Video className="size-4 shrink-0" />
        <Phone className="size-3.5 shrink-0" />
        <MoreVertical className="size-4 shrink-0" />
      </div>

      <div className="flex min-h-[330px] flex-col gap-2 px-2.5 py-3">
        <span className="mx-auto rounded-md bg-card/90 px-2.5 py-1 text-[9px] font-medium tracking-wide text-muted-foreground uppercase shadow-xs">
          Hoje
        </span>
        {messages.map((m) => (
          <ChatBubble key={m.i} msg={m} />
        ))}
      </div>

      <div className="flex items-center gap-1.5 px-2 pb-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-card px-3 py-2 text-[11px] text-muted-foreground shadow-xs">
          <Smile className="size-4 shrink-0" />
          <span className="flex-1 truncate">Mensagem</span>
          <Paperclip className="size-3.5 shrink-0" />
          <Camera className="size-3.5 shrink-0" />
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-wa-header text-wa-header-foreground">
          <Mic className="size-4" />
        </span>
      </div>
    </PhoneFrame>
  );
}

const REPLY_BUTTONS = ["Confirmar", "Pedir outro horário"];

/* ---------- Hero: conversa no WhatsApp + agenda ---------- */
export function HeroMock() {
  const stats = [
    { label: "Confirmadas", value: "3" },
    { label: "Pediram outro horário", value: "1" },
    { label: "Horários livres", value: "1" },
  ];
  const chat: Msg[] = [
    {
      from: "clinic",
      i: 0,
      time: "08:00",
      text: (
        <>
          Olá, Mariana! Sua consulta com a Dra. Helena é <b className="font-semibold">amanhã, às 10:15</b>.
          Você confirma?
        </>
      ),
      buttons: REPLY_BUTTONS,
    },
    { from: "patient", i: 3, time: "08:04", text: "Confirmar" },
    { from: "clinic", i: 5, time: "08:04", text: "Consulta confirmada. Até amanhã, Mariana!" },
  ];
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-[1000px] text-left lg:flex lg:items-center">
      <WhatsPhone
        name="Consultório Dra. Helena"
        initials="HL"
        messages={chat}
        className="relative z-10 mx-auto w-[280px] shrink-0 lg:mx-0 lg:-mr-12"
      />

      <div className="relative mt-8 min-w-0 flex-1 lg:mt-0">
        <div className="overflow-hidden rounded-2xl border bg-card shadow-lift">
          <div className="flex items-center justify-between gap-3 border-b bg-background/60 px-4 py-3 sm:px-5 lg:pl-20">
            <div className="flex min-w-0 items-center gap-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground sm:w-56">
              <Search className="size-3.5 shrink-0" />
              <span className="truncate">Buscar paciente…</span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
              <Plus className="size-3.5" />
              Nova consulta
            </span>
          </div>

          <div className="px-4 pt-5 sm:px-6 lg:pl-20">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4 text-primary" />
              <p className="text-sm font-semibold">Agenda de hoje</p>
              <span className="ml-auto text-xs text-muted-foreground">Ter, 26 de agosto</span>
            </div>
            <div className="mt-4 grid grid-cols-3 divide-x rounded-xl border">
              {stats.map((s) => (
                <div key={s.label} className="px-3 py-3 sm:px-4">
                  <p className="truncate text-[11px] text-muted-foreground">{s.label}</p>
                  <p className="mt-0.5 text-xl font-semibold tabular-nums">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:pl-20">
            <div className="rounded-xl border px-4">
              {DAY.map((item, i) => (
                <Row key={item.time} item={item} i={i + 2} />
              ))}
            </div>
          </div>
        </div>

        <div className="anim-card-float absolute -top-14 right-4 hidden w-48 rounded-xl border bg-card p-3.5 shadow-soft lg:block xl:-right-10">
          <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Horários livres
          </p>
          <div className="mt-2 flex gap-1.5">
            {["11:30", "16:00", "17:15"].map((t) => (
              <span key={t} className="rounded-md border px-2 py-1 text-[11px] font-medium tabular-nums">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="anim-card-float-slow absolute right-6 -bottom-8 hidden w-60 items-center gap-3 rounded-xl border bg-card p-3.5 shadow-soft lg:flex xl:-right-10">
          <span className="anim-ring grid size-9 shrink-0 place-items-center rounded-full bg-success-soft text-primary">
            <CheckCheck className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold">Mariana Costa</p>
            <p className="text-[11px] text-muted-foreground">Confirmado · 10:15</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Dor: o WhatsApp da recepção, um por um ---------- */
const INBOX: { initials: string; name: string; hour: string; time: string; reply?: string }[] = [
  { initials: "JF", name: "João Ferreira", hour: "09:00", time: "17:42" },
  { initials: "MC", name: "Mariana Costa", hour: "10:15", time: "17:40", reply: "Posso ir mais tarde?" },
  { initials: "CM", name: "Carlos Mendes", hour: "14:00", time: "17:38" },
  { initials: "AS", name: "Ana Beatriz Silva", hour: "15:30", time: "17:35" },
  { initials: "RA", name: "Ricardo Almeida", hour: "16:00", time: "17:33" },
  { initials: "LP", name: "Luiza Prado", hour: "17:15", time: "17:31" },
];

export function InboxMock() {
  return (
    <div aria-hidden="true" className="mx-auto w-[290px]">
      <PhoneFrame>
        <StatusBar />
        <div className="flex items-center justify-between bg-wa-header px-4 pt-2 pb-3 text-wa-header-foreground">
          <p className="text-base font-semibold">WhatsApp</p>
          <div className="flex items-center gap-3.5">
            <Camera className="size-4" />
            <Search className="size-4" />
            <MoreVertical className="size-4" />
          </div>
        </div>
        <div className="bg-card">
          {INBOX.map((c, i) => (
            <div
              key={c.name}
              className="seq grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 border-b px-3 py-2.5 last:border-b-0"
              style={seq(i * 0.6)}
            >
              <span className="grid size-9 place-items-center rounded-full bg-muted text-[11px] font-semibold text-muted-foreground">
                {c.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-semibold">{c.name}</p>
                <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  {!c.reply && <Check className="size-3 shrink-0" />}
                  <span className={cn("truncate", c.reply && "font-medium text-foreground")}>
                    {c.reply ?? `Bom dia! Confirma sua consulta amanhã às ${c.hour}?`}
                  </span>
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span
                  className={cn(
                    "text-[9px] tabular-nums",
                    c.reply ? "font-semibold text-wa-header" : "text-muted-foreground",
                  )}
                >
                  {c.time}
                </span>
                {c.reply ? (
                  <span className="anim-beat grid size-4 place-items-center rounded-full bg-wa-header text-[9px] font-semibold text-wa-header-foreground">
                    1
                  </span>
                ) : (
                  <span className="size-4" />
                )}
              </div>
            </div>
          ))}
        </div>
      </PhoneFrame>
    </div>
  );
}

/* ---------- Pilar 1: agenda em um só lugar ---------- */
const WEEK = ["Seg", "Ter", "Qua", "Qui", "Sex"];
const HOURS = ["09:00", "10:00", "11:00", "14:00", "15:00"];
// 1 = ocupado, 0 = livre
const GRID = [
  [1, 1, 0, 1, 1],
  [1, 0, 1, 1, 0],
  [0, 1, 1, 0, 1],
  [1, 1, 0, 1, 1],
  [1, 0, 1, 1, 0],
];

export function AgendaMock() {
  return (
    <div aria-hidden="true" className="relative pb-10 sm:pr-10">
      <div className="overflow-hidden rounded-2xl border bg-card shadow-soft">
        <div className="flex items-center gap-2 border-b bg-background/60 px-5 py-3.5">
          <CalendarDays className="size-4 text-primary" />
          <p className="text-sm font-semibold">Agenda</p>
          <div className="ml-auto flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm bg-primary" /> Ocupado
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm border border-dashed border-muted-foreground" />
              Livre
            </span>
          </div>
        </div>
        <div className="grid grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1.5 p-4 sm:p-5">
          <span />
          {WEEK.map((d) => (
            <span key={d} className="pb-1 text-center text-[11px] font-semibold text-muted-foreground">
              {d}
            </span>
          ))}
          {HOURS.map((h, r) => (
            <div key={h} className="contents">
              <span className="pr-2 text-[11px] leading-9 text-muted-foreground tabular-nums">{h}</span>
              {WEEK.map((d, c) => {
                const busy = GRID[r]?.[c] === 1;
                return (
                  <span
                    key={d}
                    style={seq(c + r * 0.5)}
                    className={cn(
                      "seq h-9 rounded-md",
                      busy
                        ? (r + c) % 3 === 0
                          ? "bg-primary"
                          : "bg-primary/20"
                        : "border border-dashed border-border",
                    )}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* phone */}
      <div className="anim-card-float absolute right-0 bottom-0 w-40 rounded-[1.6rem] border bg-card p-2 shadow-lift sm:w-44">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-border" />
        <div className="rounded-[1.1rem] bg-background p-3">
          <p className="text-[11px] font-semibold">Hoje</p>
          {DAY.slice(0, 3).map((item) => (
            <div key={item.time} className="mt-2 flex items-center gap-2">
              <span
                className={cn(
                  "h-7 w-1 rounded-full",
                  item.status === "free" ? "bg-border" : "bg-primary",
                )}
              />
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground tabular-nums">{item.time}</p>
                <p className="truncate text-[11px] font-medium">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Pilar 2: paciente marca pelo link ---------- */
export function BookingMock() {
  const days = [
    { w: "QUI", d: "15" },
    { w: "SEX", d: "16" },
    { w: "SEG", d: "19" },
  ];
  const slots = ["08:30", "09:00", "10:30", "14:00", "15:30", "16:00"];
  const chat: Msg[] = [
    {
      from: "clinic",
      i: 0,
      time: "09:12",
      text: "Olá, Ana! Para marcar sua consulta com a Dra. Helena, é só escolher o horário neste link:",
      link: { title: "Dra. Helena Lima · Agendar consulta", url: "hexxa.io/agendar/dra-helena-lima" },
    },
    { from: "patient", i: 5, time: "09:14", text: "Pronto, marquei para sexta às 10:30." },
    { from: "clinic", i: 7, time: "09:14", text: "Agendado! Sexta, 16, às 10:30." },
  ];
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-[540px] sm:min-h-[500px]">
      <WhatsPhone
        name="Consultório Dra. Helena"
        initials="HL"
        messages={chat}
        className="mx-auto w-[280px] sm:mx-0"
      />

      <div className="mx-auto mt-5 w-[280px] rounded-2xl border bg-card p-4 shadow-lift sm:absolute sm:top-1/2 sm:right-0 sm:mt-0 sm:w-[250px] sm:-translate-y-1/2">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <Link2 className="anim-wiggle size-3.5 shrink-0 text-primary" />
          <span className="truncate">
            hexxa.io/agendar/<span className="font-semibold text-foreground">dra-helena-lima</span>
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {days.map((d, i) => (
            <div key={d.d} className="seq" style={seq(2 + i * 0.4)}>
              <div
                className={cn(
                  "rounded-lg border py-2 text-center",
                  i === 1 && "border-primary bg-primary text-primary-foreground",
                )}
              >
                <p className="text-[9px] font-semibold opacity-80">{d.w}</p>
                <p className="text-sm font-semibold tabular-nums">{d.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {slots.map((s, i) => (
            <div key={s} className="seq" style={seq(3 + i * 0.3)}>
              <div
                className={cn(
                  "rounded-lg border py-2 text-center text-[11.5px] font-semibold tabular-nums",
                  i === 1 && "text-muted-foreground line-through",
                  i === 2 && "anim-ring border-primary bg-secondary text-primary",
                )}
              >
                {s}
              </div>
            </div>
          ))}
        </div>
        <div
          className="seq mt-3 flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-xs font-semibold text-primary-foreground"
          style={seq(5)}
        >
          <Check className="size-3.5" />
          Sex, 16 · 10:30
        </div>
      </div>
    </div>
  );
}

/* ---------- Pilar 3: confirmação automática ---------- */
export function ConfirmationMock() {
  const chat: Msg[] = [
    {
      from: "clinic",
      i: 0,
      time: "08:00",
      text: (
        <>
          Olá, Carlos! Sua consulta com a Dra. Helena é <b className="font-semibold">amanhã, às 14:00</b>.
          Você confirma?
        </>
      ),
      buttons: REPLY_BUTTONS,
    },
    { from: "patient", i: 3, time: "08:12", text: "Pedir outro horário" },
    { from: "clinic", i: 5, time: "08:12", text: "Certo, Carlos. Seu pedido foi enviado para a recepção." },
  ];
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-[540px] sm:min-h-[500px]">
      <WhatsPhone
        name="Consultório Dra. Helena"
        initials="HL"
        messages={chat}
        className="mx-auto w-[280px] sm:mr-0 sm:ml-auto"
      />

      <div className="mx-auto mt-5 w-[280px] rounded-2xl border bg-card p-4 shadow-lift sm:absolute sm:top-1/2 sm:left-0 sm:mt-0 sm:w-[260px] sm:-translate-y-1/2">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 text-primary" />
          <p className="text-[13px] font-semibold">Agenda</p>
        </div>
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-xl border px-3 py-2.5">
          <span className="text-[11px] text-muted-foreground tabular-nums">10:15</span>
          <p className="truncate text-[12.5px] font-medium">Mariana Costa</p>
          <span />
          <Pill status="confirmed" className="justify-self-start" />
        </div>
        <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-xl border px-3 py-2.5">
          <span className="text-[11px] text-muted-foreground tabular-nums">14:00</span>
          <p className="truncate text-[12.5px] font-medium">Carlos Mendes</p>
          <span />
          <span className="grid justify-items-start">
            <span className="swap-out col-start-1 row-start-1" style={seq(6)}>
              <Pill status="waiting" />
            </span>
            <span className="seq col-start-1 row-start-1" style={seq(6)}>
              <Pill status="reschedule" />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
