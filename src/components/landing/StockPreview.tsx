import { ArrowDownLeft, ArrowUpRight, BellRing } from "lucide-react";

import { cn } from "@/lib/utils";

type Status = "ok" | "low" | "out";

const rows: { sku: string; name: string; qty: number; level: number; status: Status }[] = [
  { sku: "TS-0142", name: "Oversized cotton tee · Black M", qty: 428, level: 86, status: "ok" },
  { sku: "BG-0031", name: "Canvas tote bag · Ivory", qty: 196, level: 58, status: "ok" },
  { sku: "CP-0087", name: "Ball cap · Navy", qty: 24, level: 14, status: "low" },
  { sku: "SK-0210", name: "Ribbed socks 3-pack · Grey", qty: 312, level: 72, status: "ok" },
  { sku: "HD-0019", name: "Zip hoodie · Charcoal L", qty: 3, level: 3, status: "out" },
];

const statusLabel: Record<Status, string> = { ok: "In stock", low: "Low", out: "Almost out" };

const week = [42, 58, 51, 74, 66, 88, 63];

export function StockPreview() {
  return (
    <div
      role="img"
      aria-label="Example of the Stock Flow inventory screen"
      className="relative mx-auto w-full max-w-5xl"
    >
      <div className="overflow-hidden rounded-xl border border-ink-border bg-ink text-ink-foreground shadow-lift">
        <div className="flex items-center gap-2 border-b border-ink-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-ink-border" />
          <span className="size-2.5 rounded-full bg-ink-border" />
          <span className="size-2.5 rounded-full bg-ink-border" />
          <span className="ml-3 truncate font-mono text-xs text-ink-muted">
            Inventory · Main warehouse
          </span>
        </div>

        <div className="grid gap-px bg-ink-border sm:grid-cols-3">
          {[
            { label: "Total items", value: "1,284", unit: "SKU" },
            { label: "Received today", value: "+320", unit: "units", icon: ArrowDownLeft },
            { label: "Shipped today", value: "−187", unit: "units", icon: ArrowUpRight },
          ].map((s) => (
            <div key={s.label} className="bg-ink px-5 py-4">
              <p className="flex items-center gap-1.5 text-xs text-ink-muted">
                {s.icon ? <s.icon className="size-3.5" /> : null}
                {s.label}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
                {s.value}
                <span className="ml-1.5 text-xs font-normal text-ink-muted">{s.unit}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="grid border-t border-ink-border lg:grid-cols-[minmax(0,1fr)_260px]">
          <ul className="divide-y divide-ink-border">
            {rows.map((r) => (
              <li
                key={r.sku}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-5 py-3 sm:grid-cols-[84px_minmax(0,1fr)_120px_56px_76px]"
              >
                <span className="hidden font-mono text-xs text-ink-muted sm:block">{r.sku}</span>
                <span className="min-w-0 truncate text-sm">{r.name}</span>
                <span className="hidden h-1.5 overflow-hidden rounded-full bg-ink-border sm:block">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      r.status === "ok" ? "bg-ink-muted" : "bg-signal",
                    )}
                    style={{ width: `${r.level}%` }}
                  />
                </span>
                <span className="hidden text-right font-mono text-sm tabular-nums sm:block">
                  {r.qty}
                </span>
                <span
                  className={cn(
                    "justify-self-end rounded-sm px-2 py-0.5 text-xs font-medium",
                    r.status === "ok"
                      ? "bg-ink-border text-ink-muted"
                      : "bg-signal text-signal-foreground",
                  )}
                >
                  {statusLabel[r.status]}
                </span>
              </li>
            ))}
          </ul>

          <div className="hidden border-l border-ink-border p-5 lg:block">
            <p className="text-xs text-ink-muted">Shipped, last 7 days</p>
            <div className="mt-4 flex h-28 items-end gap-2">
              {week.map((v, i) => (
                <span
                  key={i}
                  className={cn("flex-1 rounded-t-sm", i === 5 ? "bg-signal" : "bg-ink-border")}
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-ink-muted">
              {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
                <span key={d} className="flex-1 text-center">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-4 ml-auto mr-4 w-64 rounded-lg sm:absolute sm:-bottom-6 sm:mt-0 sm:mr-0 border border-border bg-card p-4 text-card-foreground shadow-lift sm:-right-4">
        <p className="flex items-center gap-2 text-xs font-semibold text-signal-foreground">
          <span className="grid size-6 place-items-center rounded-full bg-signal">
            <BellRing className="size-3.5" />
          </span>
          Reorder alert
        </p>
        <p className="mt-2 text-sm font-medium">Zip hoodie · Charcoal L</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          3 left · Reorder now to stay in stock.
        </p>
      </div>
    </div>
  );
}
