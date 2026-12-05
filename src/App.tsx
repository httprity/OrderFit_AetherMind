import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import "./welcome.css";

type IconName =
  | "home"
  | "orders"
  | "cash"
  | "more"
  | "plus"
  | "bell"
  | "chevron"
  | "trend"
  | "calendar"
  | "search"
  | "wallet"
  | "users"
  | "settings"
  | "shield"
  | "message"
  | "spark"
  | "close"
  | "back";

const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </>
  ),
  orders: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  cash: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="M3 10h18M16 15h2" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  trend: (
    <>
      <path d="m3 17 6-6 4 4 8-9" />
      <path d="M15 6h6v6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7V5a2 2 0 0 1 2-2h12v4" />
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M16 13h3" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.06.06-2.12 2.12-.06-.06a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1.1 1.64V21h-3v-.09A1.8 1.8 0 0 0 10.4 19a1.8 1.8 0 0 0-2 .36l-.06.06-2.12-2.12.06-.06a1.8 1.8 0 0 0 .36-2A1.8 1.8 0 0 0 5 14.1H3v-3h.09A1.8 1.8 0 0 0 5 10a1.8 1.8 0 0 0-.36-2l-.06-.06L6.7 5.82l.06.06a1.8 1.8 0 0 0 2 .36A1.8 1.8 0 0 0 9.9 4.6V3h3v.09A1.8 1.8 0 0 0 14 5a1.8 1.8 0 0 0 2-.36l.06-.06 2.12 2.12-.06.06a1.8 1.8 0 0 0-.36 2A1.8 1.8 0 0 0 19.4 10H21v3h-.09a1.8 1.8 0 0 0-1.51 2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />,
  spark: (
    <>
      <path d="m12 3 1.3 4.2L17 9l-3.7 1.8L12 15l-1.3-4.2L7 9l3.7-1.8Z" />
      <path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8Z" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  back: <path d="m15 18-6-6 6-6" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const orders = [
  {
    buyer: "Mitali Stores",
    ref: "OF-2841",
    amount: "৳ 4,80,000",
    status: "Safe",
    tone: "safe",
    date: "Delivery 18 Dec",
  },
  {
    buyer: "Nahar Enterprise",
    ref: "OF-2839",
    amount: "৳ 7,25,000",
    status: "Adjust",
    tone: "adjust",
    date: "Delivery 21 Dec",
  },
  {
    buyer: "Shapla Mart",
    ref: "OF-2836",
    amount: "৳ 3,40,000",
    status: "Review",
    tone: "review",
    date: "Delivery 24 Dec",
  },
  {
    buyer: "Apon Traders",
    ref: "OF-2832",
    amount: "৳ 8,10,000",
    status: "Unsafe",
    tone: "unsafe",
    date: "Delivery 28 Dec",
  },
];

function Header({ language, setLanguage }: { language: string; setLanguage: (v: string) => void }) {
  return (
    <header className="topbar selected-light-topbar">
      <img src="/orderfit-logo.png" alt="OrderFit" className="logo" />
      <div className="top-actions">
        <button className="language" onClick={() => setLanguage(language === "EN" ? "বাং" : "EN")}>
          {language}
        </button>
        <button className="icon-button" aria-label="Notifications">
          <Icon name="bell" />
          <span className="notification-dot" />
        </button>
        <div className="avatar">MR</div>
      </div>
    </header>
  );
}

function VerdictCard() {
  return (
    <section className="verdict-card">
      <div className="verdict-top">
        <span className="verdict-icon">
          <Icon name="shield" size={23} />
        </span>
        <span className="live-pill">
          <span /> LIVE OVERVIEW
        </span>
      </div>
      <p className="eyebrow light">Available above reserve</p>
      <h1 className="selected-available-balance">৳ 12,40,000</h1>
      <div className="reserve-row">
        <span>Cash on hand</span>
        <strong>৳ 18,90,000</strong>
        <i />
        <span>Reserve</span>
        <strong>৳ 6,50,000</strong>
      </div>
      <div className="health-track">
        <span />
      </div>
      <p className="health-copy">
        <Icon name="trend" size={16} /> Cash position is healthy for the next 30 days
      </p>
    </section>
  );
}

function Home({
  openOrder,
  go,
  openDetails,
}: {
  openOrder: () => void;
  go: (tab: string) => void;
  openDetails: (order: (typeof orders)[number]) => void;
}) {
  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">Wednesday, 16 December</p>
          <h2>Good morning, Mahmud</h2>
        </div>
        <button className="business-switch">
          Rahman Traders <span>⌄</span>
        </button>
      </div>
      <VerdictCard />
      <div className="quick-grid">
        <button className="primary-action selected-new-order-action" onClick={openOrder}>
          <span className="selected-new-order-icon">
            <Icon name="plus" />
          </span>
          <div>
            <strong className="selected-new-order-title">Check a new order</strong>
            <small>Know before you commit</small>
          </div>
          <Icon name="chevron" />
        </button>
        <button className="quick-action" onClick={() => go("cash")}>
          <span>
            <Icon name="cash" />
          </span>
          <strong>Record cash</strong>
        </button>
        <button className="quick-action">
          <span>
            <Icon name="message" />
          </span>
          <strong>Messages</strong>
          <b>2</b>
        </button>
        <button className="quick-action">
          <span>
            <Icon name="calendar" />
          </span>
          <strong>30-day plan</strong>
        </button>
      </div>
      <div className="section-head">
        <div>
          <p className="eyebrow">Recent checks</p>
          <h3 className="selected-order-decisions-title">Order decisions</h3>
        </div>
        <button onClick={() => go("orders")}>
          See all <Icon name="chevron" size={15} />
        </button>
      </div>
      <div className="order-list">
        {orders.slice(0, 3).map((order) => (
          <OrderRow order={order} key={order.ref} onSelect={openDetails} />
        ))}
      </div>
      <aside className="insight">
        <span>
          <Icon name="spark" />
        </span>
        <div>
          <small>SMART INSIGHT</small>
          <p>
            Collecting <strong>৳1.2L</strong> from Nahar Enterprise 3 days earlier makes their next
            order safe.
          </p>
        </div>
        <Icon name="chevron" />
      </aside>
    </>
  );
}

function OrderRow({
  order,
  onSelect,
}: {
  order: (typeof orders)[number];
  onSelect: (order: (typeof orders)[number]) => void;
}) {
  return <OrdersOverviewRow order={order} onSelect={onSelect} />;
}

function OrdersOverviewRow({
  order,
  onSelect,
}: {
  order: (typeof orders)[number];
  onSelect: (order: (typeof orders)[number]) => void;
}) {
  const selectedInstance = ["OF-2841", "OF-2839", "OF-2836", "OF-2832"].includes(order.ref);
  const badgeColors: Record<string, string> = {
    Safe: "bg-green-50 text-green-800",
    Adjust: "bg-orange-50 text-orange-800",
    Review: "bg-yellow-50 text-yellow-800",
    Unsafe: "bg-red-50 text-red-800",
  };
  return (
    <button
      data-overview-order={order.ref}
      style={selectedInstance ? { gridTemplateColumns: "40px minmax(0, 1fr) auto 16px" } : undefined}
      className="grid min-h-24 w-full grid-cols-[36px_minmax(0,1fr)_auto_16px] items-center gap-2 border-b border-stone-200 bg-white px-3 py-5 text-left last:border-b-0 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-700 md:gap-3 md:px-5"
      onClick={() => onSelect(order)}
    >
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-base font-bold text-orange-800"
        style={selectedInstance ? { width: 40, height: 40, borderRadius: 100 } : undefined}
      >
        {order.buyer.slice(0, 1)}
      </span>
      <span className="min-w-0">
        <strong
          className="block break-words text-base font-semibold leading-6 text-[var(--ink)]"
          style={selectedInstance ? { fontSize: 14 } : undefined}
        >
          {order.buyer}
        </strong>
        <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className={`inline-block rounded-full px-2 py-1 text-xs font-semibold leading-4 ${badgeColors[order.status]}`}>
            {order.status}
          </span>
          <span className="text-xs leading-5 text-stone-600">{order.date}</span>
        </span>
      </span>
      <strong
        className="whitespace-nowrap text-right text-xl font-semibold leading-7 tracking-tight text-[var(--ink)] min-[400px]:text-[22px]"
        style={selectedInstance ? { fontSize: 16 } : undefined}
      >
        {order.amount.replace(/^৳\s*/, "৳")}
      </strong>
      <span className="text-stone-600"><Icon name="chevron" size={16} /></span>
    </button>
  );
}

function Orders({
  openOrder,
  openDetails,
}: {
  openOrder: () => void;
  openDetails: (order: (typeof orders)[number]) => void;
}) {
  const [filter, setFilter] = useState("All");
  const summary = { active: 12, totalValue: 4180000, ready: 8 };
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">ORDER PIPELINE</p>
          <h2>Orders</h2>
        </div>
        <button className="small-primary" onClick={openOrder}>
          <Icon name="plus" /> New order
        </button>
      </div>
      <div className="search">
        <Icon name="search" />
        <input aria-label="Search orders" placeholder="Search buyer or order ID" />
      </div>
      <section aria-label="Order overview" className="mb-7 grid grid-cols-2 gap-3">
        <div className="col-span-2 rounded-[20px] border border-orange-100 bg-[#fff5eb] px-5 py-5 md:px-6">
          <p className="text-sm font-medium text-stone-700">Total order value</p>
          <p className="mt-2 text-[34px] font-bold leading-tight tracking-tight text-[var(--ink)] md:text-4xl">
            ৳{summary.totalValue.toLocaleString("en-IN")}
          </p>
        </div>
        {[
          { value: summary.active, label: "Active orders", surface: "border-stone-200 bg-white" },
          { value: summary.ready, label: "Ready orders", surface: "border-green-100 bg-[#f4faf5]" },
        ].map(({ value, label, surface }) => (
          <div key={label} className={`rounded-[20px] border px-5 py-4 md:px-6 ${surface}`}>
            <p className="text-[30px] font-semibold leading-tight tracking-tight text-[var(--ink)]">{value}</p>
            <p className="mt-1 text-sm font-medium text-stone-600">{label}</p>
          </div>
        ))}
      </section>
      <div className="section-head compact">
        <h3 style={filter === "All" ? { fontWeight: 700 } : undefined}>{filter === "All" ? "All orders" : `${filter} orders`}</h3>
        <span>
          {filter === "All" ? 4 : orders.filter((o) => o.status === filter).length} results
        </span>
      </div>
      <div aria-label="Filter orders by status" className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {["All", "Safe", "Adjust", "Review", "Unsafe"].map((item) => (
          <button
            className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-700 ${
              filter === item
                ? "border-orange-200 bg-orange-50 text-orange-900"
                : "border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            }`}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div aria-label="Order list" className="overflow-hidden rounded-[20px] border border-stone-200 bg-white">
        {orders
          .filter((o) => filter === "All" || o.status === filter)
          .map((order) => (
            <OrdersOverviewRow order={order} key={order.ref} onSelect={openDetails} />
          ))}
      </div>
    </>
  );
}

type DetailData = {
  value: number; delivery: string; production: number; supplier: number;
  other: number | null; advance: number; advanceDate: string; remainingDate: string;
  supplierDate: string; checked: boolean; confirmed: boolean; held: boolean; financing: number;
};
const detailSeeds: Record<string, DetailData> = {
  "OF-2841": { value: 480000, delivery: "2026-12-18", production: 180000, supplier: 100000, other: 20000, advance: 25, advanceDate: "2026-12-16", remainingDate: "2027-01-02", supplierDate: "2026-12-18", checked: true, confirmed: false, held: false, financing: 0 },
  "OF-2839": { value: 725000, delivery: "2026-12-21", production: 200000, supplier: 100000, other: 28000, advance: 0, advanceDate: "2026-12-18", remainingDate: "2027-01-20", supplierDate: "2026-12-21", checked: true, confirmed: false, held: false, financing: 0 },
  "OF-2836": { value: 340000, delivery: "2026-12-24", production: 160000, supplier: 90000, other: null, advance: 20, advanceDate: "2026-12-18", remainingDate: "2027-01-08", supplierDate: "2026-12-24", checked: false, confirmed: false, held: false, financing: 0 },
  "OF-2832": { value: 810000, delivery: "2026-12-28", production: 440000, supplier: 220000, other: 40000, advance: 0, advanceDate: "2026-12-18", remainingDate: "2027-01-27", supplierDate: "2026-12-28", checked: true, confirmed: false, held: false, financing: 0 },
};
const detailReserve = 650000;
const detailMoney = (n: number) => `৳${Math.round(n).toLocaleString("en-IN")}`;
const detailDate = (s: string) => new Date(`${s}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
function detailForecast(data: DetailData) {
  let cash = 1890000;
  const points = Array.from({ length: 46 }, (_, i) => {
    const date = new Date(Date.UTC(2026, 11, 16 + i)).toISOString().slice(0, 10);
    if (date === "2026-12-16") cash += data.financing;
    if (date === "2026-12-17") cash -= 980000 + data.production;
    if (date === data.supplierDate) cash -= data.supplier;
    if (date === data.delivery) cash -= data.other ?? 0;
    if (date === data.advanceDate) cash += data.value * data.advance / 100;
    if (date === data.remainingDate) cash += data.value * (1 - data.advance / 100);
    if (date === "2027-01-30") cash -= data.financing * 1.02;
    return { date, cash: Math.round(cash) };
  });
  const lowest = Math.min(...points.map(p => p.cash));
  const short = points.filter(p => p.cash < detailReserve);
  return { points, lowest, margin: lowest - detailReserve, days: short.length, first: short[0]?.date };
}
function detailAssessment(data: DetailData) {
  if (!data.checked) return { status: "Review", recommended: null };
  if (detailForecast(data).margin >= 0) return { status: "Safe", recommended: null };
  for (let advance = 5; advance <= 30; advance += 5) {
    if (detailForecast({ ...data, advance, advanceDate: "2026-12-16" }).margin >= 20000)
      return { status: "Adjust", recommended: advance };
  }
  return { status: "Unsafe", recommended: null };
}
const detailButton = "min-h-12 rounded-xl px-4 py-3 text-sm font-bold focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-600 motion-safe:transition-colors";
const detailPrimary = `${detailButton} bg-[var(--orange)] text-[var(--ink)] hover:bg-orange-300`;
const detailSecondary = `${detailButton} border border-stone-300 bg-white text-stone-800 hover:bg-stone-50`;
const detailPanel = "rounded-[20px] border border-stone-200 bg-white p-5 md:p-6";
function DetailField({ label, value, onChange, type = "date", min, max }: {
  label: string; value: string | number; onChange: (value: string) => void;
  type?: string; min?: string | number; max?: string | number;
}) {
  return <label className="block min-w-0 text-sm font-semibold text-stone-700">{label}
    <input aria-label={label} className="mt-2 min-h-12 w-full min-w-0 rounded-xl border border-stone-300 bg-white px-3 text-base text-stone-900 focus-visible:ring-2 focus-visible:ring-orange-700" type={type} min={min} max={max} required value={value} onChange={e => onChange(e.target.value)} />
  </label>;
}
function DetailFacts({ items }: { items: [string, string][] }) {
  return <dl className="grid grid-cols-2 gap-x-4 gap-y-5">{items.map(([label, value]) => <div className="min-w-0" key={label}>
    <dt className="text-sm leading-5 text-stone-600">{label}</dt><dd className="mt-1 text-lg font-bold leading-7 text-stone-900 md:text-xl">{value}</dd>
  </div>)}</dl>;
}
function DetailChart({ data }: { data: DetailData }) {
  const forecast = detailForecast(data);
  const high = Math.max(detailReserve, ...forecast.points.map(p => p.cash)) * 1.03;
  const low = Math.min(detailReserve, ...forecast.points.map(p => p.cash)) - 60000;
  const y = (value: number) => 168 - (value - low) / (high - low) * 150;
  const path = forecast.points.map((p, i) => `${i ? "L" : "M"}${10 + i * 580 / 45},${y(p.cash)}`).join(" ");
  return <details className={detailPanel}>
    <summary className="min-h-11 cursor-pointer py-2 text-base font-bold focus-visible:ring-2 focus-visible:ring-orange-700">See cash flow details</summary>
    <div className="mt-4 space-y-5"><p className="text-sm leading-6 text-stone-600">Orange shows daily closing cash for this order. The dashed line is your minimum reserve. This is an independent demonstration, not a combined forecast of all orders.</p>
      <svg className="h-auto w-full" viewBox="0 0 600 190" role="img" aria-label={`Lowest projected cash ${detailMoney(forecast.lowest)}. Minimum reserve ${detailMoney(detailReserve)}. ${forecast.days} days below reserve.`}>
        <path d={`M10 ${y(detailReserve)}H590`} fill="none" stroke="#78716c" strokeDasharray="6 5" />
        <path d={path} fill="none" stroke="#c65317" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <div className="flex justify-between text-xs text-stone-600"><span>16 Dec</span><span>30 Jan</span></div>
      <DetailFacts items={[["Lowest projected cash", detailMoney(forecast.lowest)], ["Minimum reserve", detailMoney(detailReserve)], ["Days below reserve", String(forecast.days)], ["Lowest point", detailDate(forecast.points.find(p => p.cash === forecast.lowest)!.date)]]} />
      <p className="text-sm leading-6 text-stone-600">Starting cash {detailMoney(1890000)}. Existing business payments of {detailMoney(980000)} and production costs are paid on 17 Dec. Other order costs are paid on delivery.</p>
    </div>
  </details>;
}
type AdvisoryKind = "advance" | "supplier";
type AdvisoryMessage = {
  id: string; role: "user" | "assistant"; text: string;
  metadata?: { source: "template" | "live" };
  clarification?: AdvisoryKind;
  scenario?: { original: DetailData; hypothetical: DetailData };
};
type AdvisorySession = {
  messages: AdvisoryMessage[];
  pending: { kind: AdvisoryKind; original: DetailData } | null;
  input: string;
};
// Deliberately session-only and keyed by order ID. No chat writes to order storage.
const advisorySessions = new Map<string, AdvisorySession>();
function advisoryReply(question: string, saved: DetailData, pending: AdvisorySession["pending"]) {
  const q = question.trim().toLowerCase();
  const metadata = { source: "template" as const };
  const reply = (text: string, extra: Partial<AdvisoryMessage> = {}): AdvisoryMessage =>
    ({ id: crypto.randomUUID(), role: "assistant", text, metadata, ...extra });
  const unsupported = () => ({
    message: reply("I can't check that just yet. I can check a specific upfront payment percentage or a percentage increase in supplier costs. Try one change at a time."),
    pending: null,
  });
  if (/\b(loan|loans|instalments?|installments?|financing|approve|confirm|send|apply|discount|tax|interest|production|profit|delivery|date|later|earlier|tomorrow|both|and)\b/.test(q)) return unsupported();
  const upfront = /\b(upfront|advance)\b/.test(q);
  const supplier = /\bsupplier\b/.test(q);
  if (upfront && supplier) return unsupported();
  const numberOnly = /^(\d+(?:\.\d+)?)\s*%?$/.exec(q);
  const kind: AdvisoryKind | null = upfront ? "advance" : supplier ? "supplier" : pending && numberOnly ? pending.kind : null;
  if (!kind) return unsupported();
  const amounts = q.match(/\d+(?:\.\d+)?/g) || [];
  if (amounts.length > 1 || /-\s*\d/.test(q) || (/\b(by|more|increase|higher)\b/.test(q) && kind === "advance")) return unsupported();
  if (kind === "supplier" && !numberOnly && !/\b(more|increase|higher|extra|rises?|raises?)\b/.test(q)) return unsupported();
  const original = pending && (numberOnly || pending.kind === kind) ? pending.original : { ...saved };
  if (!amounts.length) return {
    message: reply(kind === "advance" ? "What percentage would your customer pay upfront?" : "What percentage more would your supplier charge?", { clarification: kind }),
    pending: { kind, original },
  };
  const percent = Number(amounts[0]);
  if ((!numberOnly && !/%|\bpercent\b/.test(q)) || !Number.isFinite(percent) || percent < 0 || percent > 100) return {
    message: reply("Please enter a percentage from 0 to 100.", { clarification: kind }),
    pending: { kind, original },
  };
  const hypothetical = kind === "advance"
    ? { ...original, advance: percent }
    : { ...original, supplier: original.supplier * (1 + percent / 100) };
  const understood = kind === "advance"
    ? `I've checked ${percent}% upfront, collected on the saved date, ${detailDate(original.advanceDate)}. All other saved terms stay the same.`
    : `I've checked a ${percent}% increase in supplier costs, from ${detailMoney(original.supplier)} to ${detailMoney(hypothetical.supplier)}. All other saved terms stay the same.`;
  return {
    message: reply(understood, { scenario: { original: { ...original }, hypothetical } }),
    pending: null,
  };
}
function AdvisoryResult({ label, data }: { label: string; data: DetailData }) {
  const result = detailForecast(data);
  const safe = result.margin >= 0;
  return <div className={`min-w-0 rounded-2xl border p-3 md:p-4 ${safe ? "border-green-200 bg-[#edf7ef]" : "border-red-200 bg-[#fff4f1]"}`}>
    <p className="text-xs font-semibold text-stone-600">{label}</p>
    <p className={`mt-2 text-sm font-bold ${safe ? "text-green-900" : "text-red-900"}`}>{safe ? "Reserve protected" : "Below reserve"}</p>
    <p className="mt-4 text-sm text-stone-600">Lowest cash</p>
    <p className="mt-1 break-words text-xl font-bold tracking-tight text-stone-900 md:text-2xl">{detailMoney(result.lowest)}</p>
    <p className="mt-3 text-sm leading-6 text-stone-700">{safe ? "Does not fall below your reserve." : `${result.days} days below your reserve.`}</p>
  </div>;
}
function OrderAdvisory({ order, saved, draft, close }: {
  order: (typeof orders)[number]; saved: DetailData; draft: DetailData; close: () => void;
}) {
  const [session, setSession] = useState<AdvisorySession>(() =>
    advisorySessions.get(order.ref) || { messages: [], pending: null, input: "" });
  const root = useRef<HTMLElement>(null);
  const stream = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => { advisorySessions.set(order.ref, session); }, [order.ref, session]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const scroll = window.scrollY;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.current?.focus({ preventScroll: true });
    const resize = () => {
      const viewport = window.visualViewport;
      if (root.current && viewport) {
        root.current.style.height = `${viewport.height}px`;
        root.current.style.top = `${viewport.offsetTop}px`;
        if (document.activeElement === inputRef.current) {
          requestAnimationFrame(() => {
            if (stream.current) stream.current.scrollTop = stream.current.scrollHeight;
          });
        }
      }
    };
    resize();
    window.visualViewport?.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("scroll", resize);
    const keydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab") return;
      const list = Array.from(root.current!.querySelectorAll<HTMLElement>('button:not(:disabled), textarea, summary'));
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === root.current)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", keydown);
      window.visualViewport?.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("scroll", resize);
      previous?.focus({ preventScroll: true });
      window.scrollTo(0, scroll);
    };
  }, []);
  useEffect(() => {
    const element = stream.current;
    if (element) element.scrollTo({ top: element.scrollHeight });
  }, [session.messages.length]);
  const submit = (question: string) => {
    const text = question.trim();
    if (!text) return;
    const result = advisoryReply(text, saved, session.pending);
    setSession(previous => ({
      input: "", pending: result.pending,
      messages: [...previous.messages, { id: crypto.randomUUID(), role: "user", text }, result.message],
    }));
  };
  const unsaved = JSON.stringify(saved) !== JSON.stringify(draft);
  const provenance = { template: "Template", live: "AI live" };
  return <section ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="advisory-title" data-order-chat={order.ref}
    className="fixed left-1/2 top-0 z-50 flex h-dvh w-full max-w-[820px] -translate-x-1/2 flex-col overflow-hidden bg-[#fffdfb] text-[var(--ink)] outline-none">
    <header className="flex shrink-0 items-center gap-3 border-b border-stone-200 bg-white px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))] md:px-8">
      <button className={`${detailSecondary} !px-3`} onClick={close} aria-label="Back to order adjustments"><Icon name="back" /></button>
      <div className="min-w-0"><h1 id="advisory-title" className="text-xl font-bold">Ask OrderFit</h1><p className="mt-1 text-sm text-stone-600">{order.buyer} · {order.ref}</p></div>
    </header>
    <div ref={stream} className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 md:px-8">
      <section aria-label="Assistant order context" className="rounded-2xl border border-stone-200 bg-white p-4">
        <p className="text-base font-bold">{order.buyer}</p>
        <div className="mt-3 grid grid-cols-2 gap-3"><div><p className="text-sm text-stone-600">Order value</p><p className="mt-1 text-lg font-bold">{detailMoney(saved.value)}</p></div><div><p className="text-sm text-stone-600">Delivery</p><p className="mt-1 text-lg font-bold">{detailDate(saved.delivery)}</p></div></div>
      </section>
      <div className="space-y-2 text-sm leading-6 text-stone-600">
        <p>Scenarios start from your saved order terms, not unsaved adjustments.</p>
        {unsaved && <p className="rounded-xl border border-orange-200 bg-orange-50 p-3 text-orange-900">You have an unsaved adjustment. It has not changed your order or the comparison baseline.</p>}
        <details><summary className="min-h-11 cursor-pointer py-2 font-semibold text-stone-800 focus-visible:ring-2 focus-visible:ring-orange-700">Which terms am I checking?</summary>
          <div className="mt-2 space-y-2 rounded-xl border border-stone-200 bg-white p-4">
            <p><strong>Saved order{saved.confirmed ? " · confirmed locally" : " · not yet confirmed"}:</strong> {saved.advance}% upfront on {detailDate(saved.advanceDate)}; remaining payment on {detailDate(saved.remainingDate)}.</p>
            {unsaved && <p><strong>Unsaved exploration:</strong> {draft.advance}% upfront on {detailDate(draft.advanceDate)}; remaining payment on {detailDate(draft.remainingDate)}. Supplier payment {detailMoney(draft.supplier)} on {detailDate(draft.supplierDate)}; financing {detailMoney(draft.financing)}. Not applied.</p>}
            <p>Production: {detailMoney(saved.production)}. Supplier: {detailMoney(saved.supplier)}, due {detailDate(saved.supplierDate)}. Other costs: {detailMoney(saved.other ?? 0)}.</p>
            <p>Minimum reserve: {detailMoney(detailReserve)}. Upfront policy limit: 30%. Saved assessment: {detailAssessment(saved).status}.</p>
            {detailAssessment(saved).recommended !== null && <p>Recommended: {detailAssessment(saved).recommended}% upfront, collected by 16 Dec.</p>}
            <p>These are independent prototype forecasts, not a combined cash plan.</p>
          </div>
        </details>
      </div>
      {session.messages.length === 0 && <div className="space-y-4 py-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-50 text-orange-800"><Icon name="spark" size={23} /></span>
        <h2 className="text-2xl font-bold tracking-tight">Let's make this order work.</h2>
        <p className="text-base leading-7 text-stone-600">Wondering what would happen if something changes? Ask me anything about this order.</p>
        <div className="grid gap-3">{["What if my customer pays only 10% upfront?", "What if my supplier charges 5% more?"].map(question =>
          <button key={question} className={`${detailSecondary} text-left !font-medium`} onClick={() => submit(question)}>{question}</button>)}</div>
      </div>}
      <div role="log" aria-label="Order conversation" aria-live="polite" aria-relevant="additions" className="space-y-6">
        {session.messages.map(message => {
          const original = message.scenario && detailForecast(message.scenario.original);
          const hypothetical = message.scenario && detailForecast(message.scenario.hypothetical);
          const difference = original && hypothetical ? hypothetical.lowest - original.lowest : 0;
          return <article key={message.id} className={message.role === "user" ? "ml-7 rounded-2xl rounded-tr-sm bg-orange-50 p-4 md:ml-20" : "space-y-4"}>
            <p className="text-xs font-bold text-stone-600">{message.role === "user" ? "You" : `OrderFit · ${message.metadata ? provenance[message.metadata.source] : ""}`}</p>
            <p className="whitespace-pre-wrap break-words text-base leading-7">{message.text}</p>
            {message.scenario && original && hypothetical && <>
              <div className="grid grid-cols-2 gap-3"><AdvisoryResult label="Original · saved terms" data={message.scenario.original} /><AdvisoryResult label="What if · not applied" data={message.scenario.hypothetical} /></div>
              <p className="text-sm leading-6 text-stone-700">{difference === 0 ? "The lowest cash balance is unchanged." : `Your lowest cash would be ${detailMoney(Math.abs(difference))} ${difference > 0 ? "higher" : "lower"} than the original order.`} {hypothetical.margin >= 0 ? `Your reserve stays protected, with ${detailMoney(hypothetical.margin)} left above it.` : `You would need ${detailMoney(-hypothetical.margin)} more to protect your reserve.`}</p>
              {message.scenario.hypothetical.advance > 30 && <p className="text-sm leading-6 text-orange-900">This advance exceeds your 30% business policy, even if the cash forecast is safe.</p>}
              <p className="text-sm text-stone-600">Your original order hasn't changed.</p>
            </>}
            {message.clarification && session.pending && session.messages[session.messages.length - 1].id === message.id && <div className="flex flex-wrap gap-2">
              {(message.clarification === "advance" ? [10, 15, 20] : [5, 10, 15]).map(percent =>
                <button key={percent} className={detailSecondary} onClick={() => submit(`${percent}%`)}>{percent}%</button>)}
              <button className={detailSecondary} onClick={() => inputRef.current?.focus()}>Enter another %</button>
            </div>}
          </article>;
        })}
      </div>
    </div>
    <footer className="shrink-0 border-t border-stone-200 bg-white px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 md:px-8">
      <form className="flex items-end gap-2 rounded-2xl border border-stone-300 p-2 focus-within:ring-2 focus-within:ring-orange-700" onSubmit={e => { e.preventDefault(); submit(session.input); }}>
        <textarea ref={inputRef} aria-label="Ask about this order" placeholder="What if…" rows={2} maxLength={1000} value={session.input}
          className="max-h-32 min-h-12 min-w-0 flex-1 resize-y bg-white px-2 py-2 text-base leading-6 text-stone-900 outline-none"
          onChange={e => setSession(previous => ({ ...previous, input: e.target.value }))}
          onFocus={() => { if (stream.current) stream.current.scrollTop = stream.current.scrollHeight; }}
          onKeyDown={e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); submit(session.input); } }} />
        <button type="submit" className={`${detailPrimary} !px-4 text-xl`} aria-label="Send question" disabled={!session.input.trim()}>↑</button>
      </form>
      <p className="mt-2 text-center text-xs leading-5 text-stone-600">Advisory only · conversation kept for this active session</p>
    </footer>
  </section>;
}
function OrderDetails({ order, back }: {
  order: (typeof orders)[number]; back: () => void; adjust: () => void;
}) {
  const [data, setData] = useState<DetailData>(() => {
    const seed = detailSeeds[order.ref];
    try {
      const saved = JSON.parse(localStorage.getItem(`orderfit-detail-v1-${order.ref}`) || "null");
      if (saved && saved.value === seed.value && typeof saved.checked === "boolean" && typeof saved.advance === "number" && typeof saved.remainingDate === "string") return { ...seed, ...saved };
    } catch { /* Fall back to this order's demonstration data. */ }
    return { ...seed };
  });
  const [draft, setDraft] = useState(data);
  const [editing, setEditing] = useState(false);
  const [solutions, setSolutions] = useState(false);
  const [message, setMessage] = useState("");
  const [showAdvisory, setShowAdvisory] = useState(false);
  const assessment = detailAssessment(data);
  const current = detailForecast(data);
  const preview = detailForecast(draft);
  const safe = assessment.status === "Safe";
  const review = assessment.status === "Review";
  const unsafe = assessment.status === "Unsafe";
  const controls = !review && (assessment.status === "Adjust" || editing || solutions);
  const datesValid = draft.advanceDate >= "2026-12-16" && draft.advanceDate <= draft.delivery && draft.remainingDate >= draft.advanceDate && draft.remainingDate <= "2027-01-30" && draft.supplierDate >= "2026-12-16" && draft.supplierDate <= "2027-01-30";
  const canApply = datesValid && draft.advance <= 30 && draft.other !== null && preview.margin >= 0;
  useEffect(() => { window.scrollTo(0, 0); }, [order.ref]);
  const update = (patch: Partial<DetailData>) => { setDraft(d => ({ ...d, ...patch })); setMessage(""); };
  const save = (next: DetailData) => {
    setData(next); setDraft(next); setEditing(false); setSolutions(false);
    try {
      localStorage.setItem(`orderfit-detail-v1-${order.ref}`, JSON.stringify(next));
      setMessage(next.held ? "Order put on hold in this browser. Nothing has been sent to your customer." : next.confirmed ? "Order confirmed in this browser. Nothing has been sent to your customer." : "Reassessment complete. Your updated plan is saved in this browser.");
    } catch { setMessage("Updated for this visit only. Browser storage is unavailable."); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const title = review ? "Let's check this order." : safe ? "You're good to go." : unsafe ? "This order could put your business at risk." : "Almost good to go.";
  const description = review ? "We'll check whether your business has enough money to complete this order safely." : safe ? "You have enough cash to complete this order while protecting the money your business needs to keep." : unsafe ? "Under the current payment terms, your business may not have enough available cash to complete this order safely." : "A small change to your payment terms could make this order safe.";
  return <><div data-order-detail={order.ref} className="min-w-0 space-y-5 overflow-x-clip bg-white pb-[calc(32px+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)] text-[var(--ink)]">
    <div className="flex items-center gap-3">
      <button className={`${detailSecondary} !px-3`} aria-label="Back to orders" onClick={back}><Icon name="back" /></button>
      <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-widest text-stone-600">Order details · {order.ref}</p><h1 className="mt-1 text-[22px] font-bold leading-7 tracking-tight">{order.buyer}</h1></div>
    </div>
    <section className={`${detailPanel} ${safe ? "!border-green-200 !bg-[#edf7ef]" : unsafe ? "!border-red-200 !bg-[#fff4f1]" : review ? "!bg-stone-50" : "!border-orange-200 !bg-[#fff5e9]"}`}>
      <div className="mb-4 flex items-center justify-between gap-3"><span className={`grid h-11 w-11 place-items-center rounded-full bg-white ${safe ? "text-green-800" : unsafe ? "text-red-800" : "text-stone-700"}`}><Icon name={safe ? "shield" : "trend"} size={23} /></span><span className={`rounded-full bg-white px-3 py-1 text-xs font-bold ${safe ? "text-green-800" : unsafe ? "text-red-800" : review ? "text-stone-600" : "text-orange-800"}`}>{review ? "Review · not checked" : assessment.status}</span></div>
      <h2 className="text-2xl font-bold leading-tight tracking-tight">{title}</h2><p className="mt-3 text-base leading-7 text-stone-700">{description}</p>
      {!review && <div className="mt-5 border-t border-stone-300/60 pt-5"><DetailFacts items={safe ? [["Lowest projected cash", detailMoney(current.lowest)], ["Money above minimum reserve", detailMoney(current.margin)]] : [["Extra cash required", detailMoney(-current.margin)], ["Minimum reserve to protect", detailMoney(detailReserve)]]} /></div>}
      {unsafe && <p className="mt-4 text-sm leading-6 text-stone-700">Cash may fall below your reserve from <strong>{detailDate(current.first!)}</strong>, for <strong>{current.days} days</strong>. Production and supplier payments leave your account before the customer pays. A safe solution is not guaranteed.</p>}
    </section>
    {message && <p role="status" className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm leading-6 text-stone-800">{message}</p>}
    {data.held && <p className="rounded-xl bg-orange-50 p-4 text-sm font-semibold text-orange-900">This order is on hold while you reconsider its costs and payment terms.</p>}
    {safe ? (
      <section aria-label="Order summary">
        <dl className="grid grid-cols-2 gap-3 md:gap-4">
          {[
            { label: "Order value", value: detailMoney(data.value) },
            { label: "Delivery", value: detailDate(data.delivery) },
            {
              label: "Upfront payment",
              value: detailMoney(data.value * data.advance / 100),
              prefix: `${data.advance}% ·`,
              due: detailDate(data.advanceDate),
            },
            {
              label: "Remaining payment",
              value: detailMoney(data.value * (1 - data.advance / 100)),
              due: detailDate(data.remainingDate),
            },
          ].map(({ label, value, prefix, due }) => (
            <div
              key={label}
              className="min-w-0 rounded-2xl border border-stone-200/80 bg-white p-3 min-[400px]:p-4 md:p-5"
            >
              <dt className="text-sm font-medium leading-5 text-stone-600">{label}</dt>
              <dd className="mt-3 flex flex-wrap items-baseline gap-x-1.5 text-[22px] font-bold leading-7 tracking-[-0.04em] text-[var(--ink)] md:text-2xl md:leading-8">
                {prefix && <span>{prefix}</span>}
                <span>{value}</span>
              </dd>
              {due && <p className="mt-2 text-sm leading-5 text-stone-600">Due {due}</p>}
            </div>
          ))}
        </dl>
      </section>
    ) : (
      <section className={`${detailPanel} !border-x-0 !border-t-0 !rounded-none !px-0`} aria-label="Order summary">
        <DetailFacts items={[["Order value", detailMoney(data.value)], ["Delivery", detailDate(data.delivery)], ["Current upfront payment", `${data.advance}% · ${detailMoney(data.value * data.advance / 100)}`], ["Remaining payment", `${detailMoney(data.value * (1 - data.advance / 100))} · ${detailDate(data.remainingDate)}`]]} />
        <p className="mt-3 text-sm text-stone-600">Upfront due {detailDate(data.advanceDate)}.</p>
      </section>
    )}
    {review && <form id={`review-${order.ref}`} className={`${detailPanel} space-y-5`} onSubmit={event => { event.preventDefault(); if (draft.other !== null && datesValid) save({ ...draft, checked: true }); }}>
      <div><h2 className="text-xl font-bold">One detail to finish the check</h2><p className="mt-2 text-sm leading-6 text-stone-600">We've kept the information already provided. Add any other costs, or enter 0 if there are none.</p></div>
      <DetailFacts items={[["Production costs · 17 Dec", detailMoney(data.production)], ["Supplier payment", `${detailMoney(data.supplier)} · ${detailDate(data.supplierDate)}`]]} />
      <DetailField label="Other order costs (৳)" type="number" min={0} value={draft.other ?? ""} onChange={v => update({ other: v === "" ? null : Number(v) })} />
    </form>}
    {controls && <section className={`${detailPanel} space-y-5`} aria-label="Payment adjustments">
      {assessment.status === "Adjust" && <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">Let's make it work.</h2>
        <button className="flex min-h-11 items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-bold text-orange-800 focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2" onClick={() => setShowAdvisory(true)}>
          <Icon name="spark" size={17} />Ask OrderFit
        </button>
      </div>}
      <div><p className="text-xs font-bold uppercase tracking-widest text-orange-800">{unsafe ? "Explore possible solutions" : editing ? "Edit payment terms" : "OrderFit suggests"}</p><h2 className="mt-2 text-xl font-bold">Get some money upfront</h2><p className="mt-2 text-sm leading-6 text-stone-600">Ask your customer to pay part of the order before work starts. Explore any percentage; your business allows up to 30% without a policy change.</p></div>
      <div className="grid grid-cols-[1fr_110px] items-end gap-4"><span className="pb-3 text-base font-semibold">Customer pays upfront</span><DetailField label="Upfront (%)" type="number" min={0} max={100} value={draft.advance} onChange={v => update({ advance: Math.min(100, Math.max(0, Number(v))) })} /></div>
      <input className="min-h-11 w-full accent-orange-600 focus-visible:ring-2 focus-visible:ring-orange-700" aria-label="Upfront payment percentage" type="range" min={0} max={100} value={draft.advance} onChange={e => update({ advance: Number(e.target.value) })} />
      <div className="flex justify-between text-xs text-stone-600"><span>0%</span><span>100%</span></div>
      {assessment.recommended !== null && <button className={`${detailSecondary} w-full text-left`} onClick={() => update({ advance: assessment.recommended!, advanceDate: "2026-12-16" })}>Use recommended {assessment.recommended}% · collect by 16 Dec</button>}
      <DetailFacts items={[["Upfront amount", detailMoney(data.value * draft.advance / 100)], ["Remaining amount", detailMoney(data.value * (1 - draft.advance / 100))]]} />
      <details><summary className="min-h-11 cursor-pointer py-3 text-base font-semibold focus-visible:ring-2 focus-visible:ring-orange-700">Change payment dates</summary><div className="mt-3 grid gap-4 md:grid-cols-2">
        <DetailField label="Upfront payment date" min="2026-12-16" max={draft.delivery} value={draft.advanceDate} onChange={v => update({ advanceDate: v })} />
        <DetailField label="Remaining payment date" min={draft.advanceDate} max="2027-01-30" value={draft.remainingDate} onChange={v => update({ remainingDate: v })} />
      </div></details>
      {draft.advance > 30 && <p role="alert" className="rounded-xl bg-orange-50 p-4 text-sm leading-6 text-orange-900">This exceeds your 30% policy limit. You can explore the result, but cannot apply these terms under the current policy.</p>}
      {!datesValid && <p role="alert" className="text-sm leading-6 text-red-800">Choose dates within 16 Dec–30 Jan. Upfront payment must be on or before delivery, and the remaining payment after the upfront date.</p>}
      <div aria-live="polite" className={`rounded-2xl border p-5 ${preview.margin >= 0 ? "border-green-200 bg-green-50" : "border-orange-200 bg-orange-50"}`}>
        <h3 className="text-lg font-bold">{preview.margin >= 0 ? "These terms protect your reserve." : "This plan still needs more cash."}</h3><p className="mt-2 text-sm leading-6">{preview.margin >= 0 ? `${detailMoney(preview.margin)} remains above your reserve at the lowest point.` : `You would still need ${detailMoney(-preview.margin)} to protect your reserve.`}</p><p className="mt-3 text-sm">Lowest projected cash</p><strong className="mt-1 block text-2xl font-bold">{detailMoney(preview.lowest)}</strong>
      </div>
      {editing && <button className={detailSecondary} onClick={() => { setEditing(false); setDraft(data); }}>Cancel editing</button>}
    </section>}
    {!review && (solutions || assessment.status === "Adjust") && <details className={detailPanel} open={solutions || undefined}>
      <summary className="min-h-11 cursor-pointer py-2 text-base font-bold focus-visible:ring-2 focus-visible:ring-orange-700" onClick={e => { if (solutions) { e.preventDefault(); setSolutions(false); } }}>Explore other ways to make it work</summary>
      <div className="mt-4 space-y-5"><h3 className="text-lg font-bold">Pay your supplier later</h3><p className="text-sm leading-6 text-stone-600">Use a date your supplier could agree to. Combine it with a customer advance to check both changes together. This does not contact your supplier.</p>
        <DetailField label="Supplier payment date" min="2026-12-16" max="2027-01-30" value={draft.supplierDate} onChange={v => { update({ supplierDate: v }); setEditing(true); }} />
        <details><summary className="min-h-11 cursor-pointer py-3 text-sm font-bold">Explore financing options</summary><div className="mt-3 space-y-4"><p className="text-sm leading-6 text-stone-600">Model borrowed funds received on 16 Dec and repaid on 30 Jan with a demonstration 2% fee. This is not a loan offer or approval. Confirm actual fees and availability with a lender first.</p><DetailField label="Possible financing amount (৳)" type="number" min={0} value={draft.financing} onChange={v => { update({ financing: Math.max(0, Number(v)) }); setEditing(true); }} /><p className="text-sm text-stone-600">Repayment including demo fee: {detailMoney(draft.financing * 1.02)}.</p></div></details>
      </div>
    </details>}
    {!review && <DetailChart data={controls ? draft : data} />}
    {safe && !controls && <button className={`${detailSecondary} w-full`} onClick={() => { setDraft(data); setEditing(true); setMessage(""); }}>Edit payment terms</button>}
    {unsafe && <button className={`${detailSecondary} w-full`} onClick={() => save({ ...data, held: true })}>Reconsider order</button>}
    <p className="text-center text-xs leading-5 text-stone-600">Demonstration assessment · saved only in this browser.<br />No payment terms or messages are sent to customers.</p>
    <div className="sticky bottom-[calc(108px+env(safe-area-inset-bottom))] z-10 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg">
      {review ? <button className={`${detailPrimary} w-full`} form={`review-${order.ref}`} disabled={draft.other === null}>Check order safety</button> : controls ? <button className={`${detailPrimary} w-full`} disabled={!canApply} onClick={() => save({ ...draft, checked: true, confirmed: false, held: false })}>Use these payment terms</button> : safe ? <button className={`${detailPrimary} w-full`} disabled={data.confirmed} onClick={() => save({ ...data, confirmed: true })}>{data.confirmed ? "Order confirmed" : "Confirm order"}</button> : <button className={`${detailPrimary} w-full`} onClick={() => { setSolutions(true); setDraft(data); }}>Explore possible solutions</button>}
    </div>
  </div>{showAdvisory && assessment.status === "Adjust" && <OrderAdvisory order={order} saved={data} draft={draft} close={() => setShowAdvisory(false)} />}</>;
}
function Cash() {
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">CASH POSITION</p>
          <h2>Next 30 days</h2>
        </div>
        <button className="icon-button">
          <Icon name="calendar" />
        </button>
      </div>
      <section
        className="cash-card"
        style={{ backgroundImage: "none", backgroundColor: "var(--orange)" }}
      >
        <div>
          <span style={{ color: "var(--cream)" }}>Projected lowest point</span>
          <h2 style={{ fontWeight: 700 }}>৳ 8,15,000</h2>
          <small style={{ color: "var(--cream)" }}>on 27 December</small>
        </div>
        <span className="status safe" style={{ color: "var(--deep)" }}>Above reserve</span>
      </section>
      <section className="chart-card">
        <div className="chart-legend">
          <span>
            <i className="orange" />
            Available cash
          </span>
          <span>
            <i />
            Reserve
          </span>
        </div>
        <svg
          className="chart"
          viewBox="0 0 680 210"
          preserveAspectRatio="none"
          aria-label="30 day cash projection"
        >
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff7417" stopOpacity=".28" />
              <stop offset="1" stopColor="#ff7417" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <path className="gridline" d="M0 42h680M0 105h680M0 168h680" />
          <path className="reserve" d="M0 158h680" />
          <path
            className="area"
            d="M0 40 70 52 125 46 180 81 245 72 302 110 360 96 420 128 482 117 540 145 600 132 680 123V210H0Z"
          />
          <path
            className="line"
            d="M0 40 70 52 125 46 180 81 245 72 302 110 360 96 420 128 482 117 540 145 600 132 680 123"
          />
        </svg>
        <div className="axis">
          <span>Today</span>
          <span>23 Dec</span>
          <span>30 Dec</span>
          <span>14 Jan</span>
        </div>
      </section>
      <div className="section-head">
        <div>
          <p className="eyebrow">UPCOMING</p>
          <h3 style={{ fontWeight: 700, fontSize: 24 }}>Cash movements</h3>
        </div>
        <button>
          View ledger <Icon name="chevron" size={15} />
        </button>
      </div>
      <div className="movement-list">
        <Movement name="Mitali Stores" meta="Receivable · 18 Dec" amount="+ ৳ 2,40,000" positive amountFontSize={16} />
        <Movement name="Safa Packaging" meta="Supplier payment · 20 Dec" amount="− ৳ 1,85,000" amountFontSize={16} />
        <Movement name="Staff payroll" meta="Obligation · 25 Dec" amount="− ৳ 3,20,000" amountFontSize={16} />
      </div>
    </>
  );
}
function Movement({
  name,
  meta,
  amount,
  positive,
  amountFontSize,
}: {
  name: string;
  meta: string;
  amount: string;
  positive?: boolean;
  amountFontSize?: number;
}) {
  return (
    <div className="movement">
      <span className={positive ? "in" : "out"}>{positive ? "↙" : "↗"}</span>
      <div>
        <strong>{name}</strong>
        <small>{meta}</small>
      </div>
      <b className={positive ? "positive" : ""} style={{ fontSize: amountFontSize }}>{amount}</b>
    </div>
  );
}

function More() {
  return (
    <>
      <div className="page-title">
        <div>
          <p className="eyebrow">ACCOUNT</p>
          <h2>More</h2>
        </div>
      </div>
      <section
        className="profile-card"
        style={{ background: "none", border: "1px solid var(--orange)" }}
      >
        <div className="profile-avatar">MR</div>
        <div>
          <h3 style={{ color: "var(--color-stone-900)", fontWeight: 700 }}>Mahmud Rahman</h3>
          <p>Owner · Rahman Traders</p>
          <span style={{ color: "var(--orange)" }}>Business account</span>
        </div>
        <Icon name="chevron" />
      </section>
      <div className="menu-list">
        <Menu icon="users" title="Customers & team" subtitle="Buyers, payees and roles" />
        <Menu icon="message" title="Messages" subtitle="2 conversations need a reply" badge="2" />
        <Menu icon="wallet" title="Plan & billing" subtitle="OrderFit Business · Active" />
        <Menu icon="shield" title="Records & audit log" subtitle="Decisions and approval history" />
        <Menu icon="settings" title="Settings" subtitle="Language, theme and cash reserve" />
      </div>
      <p className="version">OrderFit v1.0 · Built for better decisions</p>
    </>
  );
}
function Menu({
  icon,
  title,
  subtitle,
  badge,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <button className="menu-item">
      <span>
        <Icon name={icon} />
      </span>
      <div>
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </div>
      {badge && <b>{badge}</b>}
      <Icon name="chevron" />
    </button>
  );
}

function NewOrder({ close }: { close: () => void }) {
  const [step, setStep] = useState(1);
  const [buyer, setBuyer] = useState("Mitali Stores");
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <section className="order-sheet">
        <div className="sheet-handle" />
        <div className="sheet-head">
          <div>
            <p className="eyebrow">NEW ORDER · STEP {step} OF 3</p>
            <h2>
              {step === 1 ? "Order details" : step === 2 ? "Payment terms" : "Ready to check"}
            </h2>
          </div>
          <button className="icon-button" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className="steps">
          <i className="done" />
          <i className={step >= 2 ? "done" : ""} />
          <i className={step >= 3 ? "done" : ""} />
        </div>
        {step === 1 && (
          <div className="form">
            <label>
              Buyer
              <select value={buyer} onChange={(e) => setBuyer(e.target.value)}>
                <option>Mitali Stores</option>
                <option>Nahar Enterprise</option>
                <option>Shapla Mart</option>
              </select>
            </label>
            <label>
              Order value
              <div className="money-input">
                <span>৳</span>
                <input defaultValue="480,000" inputMode="numeric" />
              </div>
            </label>
            <label>
              Expected delivery
              <input type="date" defaultValue="2026-12-18" />
            </label>
          </div>
        )}
        {step === 2 && (
          <div className="form">
            <label>
              Advance payment
              <div className="money-input">
                <span>৳</span>
                <input defaultValue="120,000" />
              </div>
            </label>
            <label>
              Advance due
              <input type="date" defaultValue="2026-12-16" />
            </label>
            <label>
              Remaining payment
              <select>
                <option>Within 15 days of delivery</option>
                <option>On delivery</option>
                <option>Within 30 days</option>
              </select>
            </label>
          </div>
        )}
        {step === 3 && (
          <div className="review-box">
            <span>
              <Icon name="spark" />
            </span>
            <h3>This order looks ready to check</h3>
            <p>
              We’ll test {buyer}’s ৳4,80,000 order against your daily cash position and ৳6,50,000
              reserve.
            </p>
            <div>
              <small>ADVANCE</small>
              <strong>৳ 1,20,000</strong>
              <small>BALANCE TERM</small>
              <strong>15 days</strong>
            </div>
          </div>
        )}
        <div className="sheet-actions">
          {step > 1 && (
            <button className="secondary" onClick={() => setStep(step - 1)}>
              Back
            </button>
          )}
          <button className="primary" onClick={() => (step < 3 ? setStep(step + 1) : close())}>
            {step < 3 ? "Continue" : "Run cash check"} <span>→</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState("home");
  const [language, setLanguage] = useState("EN");
  const [showOrder, setShowOrder] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<(typeof orders)[number] | null>(null);
  const openDetails = (order: (typeof orders)[number]) => {
    setTab("orders");
    setSelectedOrder(order);
  };
  if (!started) {
    return <Splash onStart={() => setStarted(true)} />;
  }
  return (
    <div className="app-bg">
      <div className="app-shell">
        <Header language={language} setLanguage={setLanguage} />
        <main tabIndex={-1} ref={focusHome} className={selectedOrder ? "selected-review-main" : undefined}>
          {selectedOrder ? (
            <OrderDetails
              key={selectedOrder.ref}
              order={selectedOrder}
              back={() => setSelectedOrder(null)}
              adjust={() => setShowOrder(true)}
            />
          ) : (
            <>
              {tab === "home" && (
                <Home openOrder={() => setShowOrder(true)} go={setTab} openDetails={openDetails} />
              )}{" "}
              {tab === "orders" && (
                <Orders openOrder={() => setShowOrder(true)} openDetails={openDetails} />
              )}{" "}
              {tab === "cash" && <Cash />} {tab === "more" && <More />}
            </>
          )}
        </main>
        <nav className="bottom-nav">
          {[
            { id: "home", label: "Home" },
            { id: "orders", label: "Orders" },
            { id: "cash", label: "Cash" },
            { id: "more", label: "More" },
          ].map((item) => (
            <button
              key={item.id}
              className={tab === item.id ? "active" : ""}
              onClick={() => {
                setSelectedOrder(null);
                setTab(item.id);
              }}
            >
              <Icon name={item.id as IconName} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {showOrder && <NewOrder close={() => setShowOrder(false)} />}
    </div>
  );
}

function focusHome(node: HTMLElement | null) {
  node?.focus({ preventScroll: true });
}

function Splash({ onStart }: { onStart: () => void }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const leaving = useRef(false);

  function enterHome() {
    if (leaving.current) return;
    leaving.current = true;
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(onStart));
    } else {
      onStart();
    }
  }

  return (
    <main className="welcome" aria-labelledby="welcome-title">
      <div className="welcome-inner mx-auto grid w-full max-w-md">
        <div className="welcome-logo justify-self-center text-2xl font-extrabold fixed bottom-[791px] top-[56px] right-[121px] left-[121px]">
          {logoFailed ? "OrderFit" : <img className="h-auto w-40" src="/orderfit-logo.png" alt="OrderFit" onError={() => setLogoFailed(true)} />}
        </div>
        <div className="welcome-composition self-center">
          <div className="grid place-items-center pt-4">
          <svg className="welcome-hero block h-[580px] w-full" viewBox="0 0 360 300" fill="none" aria-hidden="true">
            <circle cx="180" cy="150" r="123" fill="#fff4eb" />
            <circle cx="180" cy="150" r="143" stroke="#efdbcd" />
            <path d="M41 118h16m-8-8v16M304 226h14m-7-7v14" stroke="#d5a180" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="304" cy="65" r="4" fill="var(--orange)" />
            <circle cx="65" cy="237" r="3" fill="#d5a180" />
            <g className="welcome-float">
              <g className="welcome-backing">
                <g transform="rotate(-13 168 124)">
                  <rect x="73" y="53" width="190" height="142" rx="22" fill="#ffddc5" stroke="#edbca0" />
                  <path d="M94 77h29m-29 9h18" stroke="#c47d53" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              </g>
              <g className="welcome-card">
                <rect x="88" y="88" width="218" height="157" rx="24" fill="#f5dfcf" />
                <rect x="85" y="82" width="218" height="157" rx="24" fill="white" stroke="#eacbb7" />
                <rect x="105" y="102" width="38" height="38" rx="12" fill="#ffeadb" />
                <path d="m116 117 8-4 8 4v9l-8 4-8-4zM116 117l8 4 8-4m-8 4v9" stroke="#a84019" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M155 116h52" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
                <path d="M155 128h31" stroke="#dfc8b9" strokeWidth="3" strokeLinecap="round" />
                <path d="M105 213h175M105 188h175M105 163h175" stroke="#f1e4db" strokeDasharray="3 5" />
                <path d="M107 206c21 0 27-22 49-22 16 0 21 8 37 6 22-3 28-31 50-33 12-1 22 3 36-13v69H107Z" fill="#fff1e6" />
                <path className="welcome-line" pathLength="1" d="M107 206c21 0 27-22 49-22 16 0 21 8 37 6 22-3 28-31 50-33 12-1 22 3 36-13" stroke="var(--deep)" strokeWidth="3.5" strokeLinecap="round" />
              </g>
              <g className="welcome-check">
                <circle cx="268" cy="232" r="29" fill="var(--orange)" stroke="white" strokeWidth="4" />
                <path d="m258 232 7 7 13-14" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </svg>
        </div>
          <div className="welcome-copy text-center">
            <h1 id="welcome-title" className="font-extrabold">Know before<br />you say yes.</h1>
          </div>
        </div>
        <button type="button" onClick={enterHome} style={{ backgroundColor: "var(--orange)", borderBottomLeftRadius: "200px", borderBottomRightRadius: "200px", borderTopLeftRadius: "200px", borderTopRightRadius: "200px" }} className="welcome-cta relative flex h-14 w-full items-center justify-center rounded-2xl px-12 text-base font-semibold">
          Get started <span className="absolute right-5" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg></span>
        </button>
      </div>
    </main>
  );
}
