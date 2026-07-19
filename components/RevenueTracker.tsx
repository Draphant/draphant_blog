"use client";

import { RevenueRow } from "@/lib/types";
import { REVENUE_SEED, AFFILIATES } from "@/lib/seed";
import {
  currentMonth,
  downloadCsv,
  uid,
  useLocalRows,
} from "@/lib/storage";

const won = (n: number) => n.toLocaleString("ko-KR");

const FIELDS: { key: keyof RevenueRow; label: string }[] = [
  { key: "adpost", label: "애드포스트" },
  { key: "shopping", label: "쇼핑커넥트" },
  { key: "coupang", label: "쿠팡파트너스" },
  { key: "affiliate", label: "세시간전·제휴" },
  { key: "sponsor", label: "협찬" },
];

const rowTotal = (r: RevenueRow) =>
  r.adpost + r.shopping + r.coupang + r.affiliate + r.sponsor;

export default function RevenueTracker() {
  const { rows, setRows } = useLocalRows<RevenueRow>("kkiri.revenue", REVENUE_SEED);

  const update = (id: string, patch: Partial<RevenueRow>) =>
    setRows((r) => r.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const remove = (id: string) => setRows((r) => r.filter((row) => row.id !== id));
  const add = () =>
    setRows((r) => [
      {
        id: uid("rv"),
        month: currentMonth(),
        adpost: 0,
        shopping: 0,
        coupang: 0,
        affiliate: 0,
        sponsor: 0,
        memo: "",
      },
      ...r,
    ]);

  const grand = rows.reduce((s, r) => s + rowTotal(r), 0);
  const thisMonth = rows.find((r) => r.month === currentMonth());
  const num = (v: string) => Math.max(0, parseInt(v.replace(/[^0-9]/g, ""), 10) || 0);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card p-5 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[17px] font-extrabold">💰 월별 수익 트래커</h2>
            <p className="text-[12px] text-[var(--color-muted)]">
              채널별 수익을 월 단위로 기록하세요. (자동 저장됨)
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={add}
              className="brand-gradient text-white text-[13px] font-bold px-3.5 py-2 rounded-xl hover:opacity-90"
            >
              + 이번 달
            </button>
            <button
              onClick={() =>
                downloadCsv(
                  "수익_트래커.csv",
                  [
                    { key: "month", label: "월" },
                    { key: "adpost", label: "애드포스트" },
                    { key: "shopping", label: "쇼핑커넥트" },
                    { key: "coupang", label: "쿠팡파트너스" },
                    { key: "affiliate", label: "세시간전제휴" },
                    { key: "sponsor", label: "협찬" },
                    { key: "memo", label: "메모" },
                  ],
                  rows.map((r) => ({ ...r }))
                )
              }
              className="text-[13px] font-semibold px-3.5 py-2 rounded-xl border border-[var(--color-line)] hover:bg-[var(--color-surface-2)]"
            >
              CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-[13px] border-collapse">
            <thead>
              <tr className="text-[var(--color-muted)] text-[12px] text-left">
                <th className="font-semibold px-2 py-1.5">월</th>
                {FIELDS.map((f) => (
                  <th key={f.key} className="font-semibold px-2 py-1.5 text-right">
                    {f.label}
                  </th>
                ))}
                <th className="font-semibold px-2 py-1.5 text-right">합계</th>
                <th className="px-2 py-1.5"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-[var(--color-line)]">
                  <td className="px-2 py-1.5">
                    <input
                      type="month"
                      className="field"
                      value={row.month}
                      onChange={(e) => update(row.id, { month: e.target.value })}
                    />
                  </td>
                  {FIELDS.map((f) => (
                    <td key={f.key} className="px-2 py-1.5">
                      <input
                        inputMode="numeric"
                        className="field text-right tabular-nums"
                        value={row[f.key] === 0 ? "" : won(row[f.key] as number)}
                        placeholder="0"
                        onChange={(e) =>
                          update(row.id, { [f.key]: num(e.target.value) } as Partial<RevenueRow>)
                        }
                      />
                    </td>
                  ))}
                  <td className="px-2 py-1.5 text-right font-extrabold tabular-nums text-[var(--color-teal-deep)]">
                    {won(rowTotal(row))}
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    <button
                      onClick={() => remove(row.id)}
                      className="text-[var(--color-muted)] hover:text-[var(--color-up)] text-[16px]"
                      title="삭제"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-col gap-4">
        <section className="card p-5">
          <h3 className="text-[13px] font-bold text-[var(--color-muted)]">
            누적 총수익
          </h3>
          <p className="text-[30px] font-extrabold brand-text tabular-nums leading-tight mt-1">
            {won(grand)}
            <span className="text-[15px] text-[var(--color-ink)] ml-1">원</span>
          </p>
          <p className="text-[12px] text-[var(--color-muted)] mt-1">
            이번 달({currentMonth()}):{" "}
            <b className="text-[var(--color-ink)]">
              {won(thisMonth ? rowTotal(thisMonth) : 0)}원
            </b>
          </p>
        </section>

        <section className="card p-5">
          <h3 className="text-[14px] font-extrabold mb-2.5">🤝 수익화 채널 현황</h3>
          <ul className="flex flex-col gap-2">
            {AFFILIATES.map((a) => (
              <li
                key={a.name}
                className="rounded-xl px-3 py-2.5"
                style={{ background: "var(--color-surface-2)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold">{a.name}</span>
                  <span
                    className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background:
                        a.status === "진행중"
                          ? "color-mix(in srgb, var(--color-teal) 18%, white)"
                          : "var(--color-bg-2)",
                      color:
                        a.status === "진행중"
                          ? "var(--color-teal-deep)"
                          : "var(--color-muted)",
                    }}
                  >
                    {a.status}
                  </span>
                </div>
                <p className="text-[11.5px] text-[var(--color-muted)] mt-0.5">
                  다음 할 일 · {a.nextAction}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
