import {
  CalendarDays,
  Check,
  CheckCheck,
  Clock,
  Link2,
  MessageCircle,
  Plus,
  Search,
} from "lucide-react";

import markAsset from "@/assets/hexxa-mark.png.asset.json";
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

function Bubble({
  from,
  children,
  i,
  time,
}: {
  from: "hexxa" | "patient";
  children: string;
  i: number;
  time: string;
}) {
  const mine = from === "hexxa";
  return (
    <div className={cn("seq flex", mine ? "justify-start" : "justify-end")} style={seq(i)}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-snug",
          mine
            ? "rounded-tl-sm border bg-card text-foreground"
            : "rounded-tr-sm bg-success-soft text-foreground",
        )}
      >
        {children}
        <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
          {time}
          {!mine && <CheckCheck className="size-3 text-primary" />}
        </span>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
export function HeroMock() {
  const stats = [
    { label: "Confirmadas", value: "3" },
    { label: "Pediram outro horário", value: "1" },
    { label: "Horários livres", value: "1" },
  ];
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-[900px] text-left">
      <div className="overflow-hidden rounded-2xl border bg-card shadow-lift">
        <div className="flex items-center justify-between gap-3 border-b bg-background/60 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground sm:w-56">
            <Search className="size-3.5 shrink-0" />
            <span className="truncate">Buscar paciente…</span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
            <Plus className="size-3.5" />
            Nova consulta
          </span>
        </div>

        <div className="px-4 pt-5 sm:px-6">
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

        <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-[1.35fr_1fr]">
          <div className="rounded-xl border px-4">
            {DAY.map((item, i) => (
              <Row key={item.time} item={item} i={i} />
            ))}
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-primary/15 bg-secondary/60 p-4">
            <div className="mb-1 flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                <MessageCircle className="size-3.5" />
              </span>
              <p className="text-[13px] font-semibold">WhatsApp</p>
            </div>
            <Bubble from="hexxa" i={3} time="08:00">
              Olá, Mariana! Sua consulta é amanhã às 10:15. Você confirma?
            </Bubble>
            <Bubble from="patient" i={5} time="08:04">
              Confirmo
            </Bubble>
            <div
              className="seq mt-auto flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-[11px] font-medium text-primary"
              style={seq(7)}
            >
              <Check className="size-3.5" />
              Resposta na agenda
            </div>
          </div>
        </div>
      </div>

      <div className="anim-card-float absolute -top-16 -right-6 hidden w-48 rounded-xl border bg-card p-3.5 shadow-soft lg:block xl:-right-16">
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

      <div className="anim-card-float-slow absolute -bottom-8 -left-6 hidden w-60 items-center gap-3 rounded-xl border bg-card p-3.5 shadow-soft lg:flex xl:-left-16">
        <span className="anim-ring grid size-9 shrink-0 place-items-center rounded-full bg-success-soft text-primary">
          <CheckCheck className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-semibold">Mariana Costa</p>
          <p className="text-[11px] text-muted-foreground">Confirmado · 10:15</p>
        </div>
      </div>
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
    { w: "TER", d: "20" },
  ];
  const slots = ["08:30", "09:00", "10:30", "14:00", "15:30", "16:00"];
  return (
    <div aria-hidden="true" className="mx-auto max-w-md overflow-hidden rounded-2xl border bg-card shadow-soft">
      <div className="flex items-center gap-2 border-b bg-background/60 px-5 py-3.5 text-xs text-muted-foreground">
        <Link2 className="anim-wiggle size-3.5 shrink-0 text-primary" />
        <span className="truncate">
          hexxa.io/agendar/<span className="font-semibold text-foreground">dra-helena-lima</span>
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-sm font-semibold text-primary">
            HL
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">Dra. Helena Lima</p>
            <p className="text-xs text-muted-foreground">Consulta de 30 min</p>
          </div>
        </div>

        <p className="mt-6 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Escolha o dia
        </p>
        <div className="mt-2.5 grid grid-cols-4 gap-2">
          {days.map((d, i) => (
            <div
              key={d.d}
              style={seq(i * 0.4)}
              className={cn(
                "seq rounded-lg border py-2.5 text-center",
                i === 1 && "border-primary bg-primary text-primary-foreground",
              )}
            >
              <p className="text-[10px] font-semibold opacity-80">{d.w}</p>
              <p className="text-base font-semibold tabular-nums">{d.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Horários disponíveis
        </p>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {slots.map((s, i) => (
            <div key={s} className="seq" style={seq(2 + i * 0.4)}>
              <div
                className={cn(
                  "rounded-lg border py-2.5 text-center text-[13px] font-semibold tabular-nums",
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
          className="seq mt-6 flex items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground"
          style={seq(6)}
        >
          <Check className="size-4" />
          Sex, 16 · 10:30
        </div>
      </div>
    </div>
  );
}

/* ---------- Pilar 3: confirmação automática ---------- */
export function WhatsAppMock() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-md overflow-hidden rounded-2xl border bg-card shadow-soft">
      <div className="flex items-center gap-3 border-b bg-background/60 px-5 py-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full border bg-card">
          <img src={markAsset.url} alt="" width={20} height={20} loading="lazy" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Hexxa</p>
          <p className="text-[11px] text-muted-foreground">WhatsApp</p>
        </div>
        <Clock className="anim-float ml-auto size-4 text-primary" />
      </div>

      <div className="flex flex-col gap-2.5 bg-background/40 p-5">
        <Bubble from="hexxa" i={0} time="08:00">
          Olá, Carlos! Sua consulta é amanhã às 14:00. Você confirma?
        </Bubble>
        <Bubble from="patient" i={3} time="08:12">
          Confirmo
        </Bubble>
      </div>

      <div className="border-t p-5">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Na agenda
        </p>
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-4 py-3">
          <span className="text-xs text-muted-foreground tabular-nums">14:00</span>
          <p className="truncate text-[13px] font-medium">Carlos Mendes</p>
          <span className="grid justify-items-end">
            <span className="swap-out col-start-1 row-start-1" style={seq(6)}>
              <Pill status="waiting" />
            </span>
            <span className="seq col-start-1 row-start-1" style={seq(6)}>
              <Pill status="confirmed" />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
