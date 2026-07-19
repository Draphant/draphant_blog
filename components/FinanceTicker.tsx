"use client";

import { useCallback, useEffect, useState } from "react";
import type { MarketItem } from "@/app/api/finance/route";

const arrow = (d: MarketItem["direction"]) =>
  d === "up" ? "▲" : d === "down" ? "▼" : "―";

const colorVar = (d: MarketItem["direction"]) =>
  d === "up" ? "var(--color-up)" : d === "down" ? "var(--color-down)" : "var(--color-muted)";

const marketTag: Record<MarketItem["market"], string> = {
  KR: "국내",
  US: "미국",
  FX: "환율",
  COMM: "원자재",
};

export default function FinanceTicker() {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/finance", { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length) {
        setItems(data.items);
        setUpdatedAt(data.updatedAt);
        setState("ok");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 60_000); // 60초마다 갱신
    return () => clearInterval(t);
  }, [load]);

  const time = updatedAt
    ? new Date(updatedAt).toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <section className="card" style={{ padding: "14px 16px" }}>
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-bold text-[var(--color-ink)]">
            📈 실시간 시세
          </span>
          <span className="text-[11px] text-[var(--color-muted)]">
            {state === "ok" && time ? `${time} 기준` : ""}
          </span>
        </div>
        <button
          onClick={load}
          className="text-[12px] text-[var(--color-teal-deep)] font-semibold hover:underline"
        >
          새로고침
        </button>
      </div>

      {state === "error" ? (
        <p className="text-[13px] text-[var(--color-muted)] py-2">
          시세를 불러오지 못했어요. 잠시 후 새로고침을 눌러주세요.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {(state === "loading" ? SKELETON : items).map((it, i) => {
            const skeleton = state === "loading";
            const item = it as MarketItem;
            return (
              <div
                key={skeleton ? i : item.key}
                className="rounded-xl px-3 py-2.5"
                style={{ background: "var(--color-surface-2)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold">
                    {skeleton ? "—" : item.label}
                  </span>
                  <span className="text-[9px] font-semibold text-[var(--color-muted)] px-1.5 py-0.5 rounded-full bg-white/70">
                    {skeleton ? "" : marketTag[item.market]}
                  </span>
                </div>
                <div className="mt-1 text-[16px] font-extrabold tabular-nums leading-tight">
                  {skeleton ? "…" : item.value}
                  {!skeleton && item.unit && item.unit !== "pt" && (
                    <span className="text-[11px] font-semibold text-[var(--color-muted)] ml-0.5">
                      {item.unit}
                    </span>
                  )}
                </div>
                {!skeleton && (
                  <div
                    className="text-[11.5px] font-bold tabular-nums mt-0.5"
                    style={{ color: colorVar(item.direction) }}
                  >
                    {arrow(item.direction)} {item.change} ({item.rate})
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      <p className="text-[10.5px] text-[var(--color-muted)] mt-2">
        데이터 출처: 네이버 금융 · 참고용이며 실제 투자 판단의 근거가 될 수 없어요.
      </p>
    </section>
  );
}

const SKELETON = Array.from({ length: 6 });
