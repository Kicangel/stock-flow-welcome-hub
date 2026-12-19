import { ArrowDownLeft, ArrowUpRight, BellRing } from "lucide-react";

import { cn } from "@/lib/utils";

type Status = "ok" | "low" | "out";

const rows: { sku: string; name: string; qty: number; level: number; status: Status }[] = [
  { sku: "TS-0142", name: "오버핏 코튼 티셔츠 · 블랙 M", qty: 428, level: 86, status: "ok" },
  { sku: "BG-0031", name: "캔버스 토트백 · 아이보리", qty: 196, level: 58, status: "ok" },
  { sku: "CP-0087", name: "볼캡 · 네이비", qty: 24, level: 14, status: "low" },
  { sku: "SK-0210", name: "립 삭스 3팩 · 그레이", qty: 312, level: 72, status: "ok" },
  { sku: "HD-0019", name: "후드 집업 · 차콜 L", qty: 3, level: 3, status: "out" },
];

const statusLabel: Record<Status, string> = { ok: "정상", low: "부족", out: "품절 임박" };

const week = [42, 58, 51, 74, 66, 88, 63];

export function StockPreview() {
  return (
    <div
      role="img"
      aria-label="Stock Flow 재고 현황 화면 예시"
      className="relative mx-auto w-full max-w-5xl"
    >
      <div className="overflow-hidden rounded-xl border border-ink-border bg-ink text-ink-foreground shadow-lift">
        <div className="flex items-center gap-2 border-b border-ink-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-ink-border" />
          <span className="size-2.5 rounded-full bg-ink-border" />
          <span className="size-2.5 rounded-full bg-ink-border" />
          <span className="ml-3 truncate font-mono text-xs text-ink-muted">재고 현황 · 본사 창고</span>
        </div>

        <div className="grid gap-px bg-ink-border sm:grid-cols-3">
          {[
            { label: "전체 품목", value: "1,284", unit: "SKU" },
            { label: "오늘 입고", value: "+320", unit: "개", icon: ArrowDownLeft },
            { label: "오늘 출고", value: "−187", unit: "개", icon: ArrowUpRight },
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
            <p className="text-xs text-ink-muted">최근 7일 출고량</p>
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
              {["월", "화", "수", "목", "금", "토", "일"].map((d) => (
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
          재주문 알림
        </p>
        <p className="mt-2 text-sm font-medium">후드 집업 · 차콜 L</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          남은 수량 3개 · 지금 발주하면 품절 없이 이어집니다.
        </p>
      </div>
    </div>
  );
}
