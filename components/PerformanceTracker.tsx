"use client";

import { PerformanceRow } from "@/lib/types";
import { PERFORMANCE_SEED } from "@/lib/seed";
import {
  currentWeek,
  downloadCsv,
  uid,
  useLocalRows,
} from "@/lib/storage";

const RESEARCH = [
  { name: "크리에이터 어드바이저", url: "https://creator-advisor.naver.com/", desc: "유입·조회 통계" },
  { name: "내 블로그 통계", url: "https://admin.blog.naver.com/", desc: "방문·순위 원본" },
  { name: "네이버 데이터랩", url: "https://datalab.naver.com/", desc: "키워드 트렌드" },
  { name: "블랙키위", url: "https://blackkiwi.net/", desc: "검색량·경쟁도" },
];

function BarChart({ rows }: { rows: PerformanceRow[] }) {
  const data = [...rows]
    .sort((a, b) => a.week.localeCompare(b.week))
    .slice(-10);
  const max = Math.max(1, ...data.map((d) => d.visitors));
  if (data.every((d) => d.visitors === 0)) {
    return (
      <div className="text-[12.5px] text-[var(--color-muted)] py-6 text-center">
        방문자수를 입력하면 주간 추이 그래프가 여기에 그려져요.
      </div>
    );
  }
  return (
    <div className="flex items-end gap-1.5 h-[120px] pt-2">
      {data.map((d) => (
        <div key={d.id} className="flex-1 flex flex-col items-center gap-1 min-w-0">
          <span className="text-[9.5px] font-bold text-[var(--color-teal-deep)] tabular-nums">
            {d.visitors > 0 ? d.visitors.toLocaleString("ko-KR") : ""}
          </span>
          <div
            className="w-full rounded-t-md brand-gradient"
            style={{
              height: `${(d.visitors / max) * 90}px`,
              minHeight: d.visitors > 0 ? 3 : 0,
            }}
          />
          <span className="text-[9px] text-[var(--color-muted)] truncate w-full text-center">
            {d.week.replace(/^\d{4}-/, "")}
          </span>
        </div>
      ))}
    </div>
  );
}

const NUMS: { key: keyof PerformanceRow; label: string }[] = [
  { key: "visitors", label: "방문자수" },
  { key: "neighbors", label: "이웃수" },
  { key: "inquiries", label: "문의건수" },
  { key: "proposals", label: "협찬제안수" },
];

export default function PerformanceTracker() {
  const { rows, setRows } = useLocalRows<PerformanceRow>(
    "kkiri.performance",
    PERFORMANCE_SEED
  );

  const update = (id: string, patch: Partial<PerformanceRow>) =>
    setRows((r) => r.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const remove = (id: string) => setRows((r) => r.filter((row) => row.id !== id));
  const add = () =>
    setRows((r) => [
      {
        id: uid("pf"),
        week: currentWeek(),
        visitors: 0,
        neighbors: 0,
        inquiries: 0,
        proposals: 0,
        memo: "",
      },
      ...r,
    ]);
  const num = (v: string) => Math.max(0, parseInt(v.replace(/[^0-9]/g, ""), 10) || 0);

  const latest = [...rows].sort((a, b) => b.week.localeCompare(a.week))[0];

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card p-5 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[17px] font-extrabold">📊 성과 · 트래픽 트래커</h2>
            <p className="text-[12px] text-[var(--color-muted)]">
              주간 방문자·이웃수를 기록하면 추이가 그래프로 보여요. (자동 저장됨)
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={add}
              className="brand-gradient text-white text-[13px] font-bold px-3.5 py-2 rounded-xl hover:opacity-90"
            >
              + 이번 주
            </button>
            <button
              onClick={() =>
                downloadCsv(
                  "성과_트래커.csv",
                  [
                    { key: "week", label: "주차" },
                    { key: "visitors", label: "방문자수" },
                    { key: "neighbors", label: "이웃수" },
                    { key: "inquiries", label: "문의건수" },
                    { key: "proposals", label: "협찬제안수" },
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

        <BarChart rows={rows} />

        <div className="overflow-x-auto mt-4">
          <table className="w-full min-w-[640px] text-[13px] border-collapse">
            <thead>
              <tr className="text-[var(--color-muted)] text-[12px] text-left">
                <th className="font-semibold px-2 py-1.5">주차</th>
                {NUMS.map((f) => (
                  <th key={f.key} className="font-semibold px-2 py-1.5 text-right">
                    {f.label}
                  </th>
                ))}
                <th className="font-semibold px-2 py-1.5">메모</th>
                <th className="px-2 py-1.5"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-[var(--color-line)]">
                  <td className="px-2 py-1.5">
                    <input
                      className="field w-[92px]"
                      value={row.week}
                      placeholder="2026-W29"
                      onChange={(e) => update(row.id, { week: e.target.value })}
                    />
                  </td>
                  {NUMS.map((f) => (
                    <td key={f.key} className="px-2 py-1.5">
                      <input
                        inputMode="numeric"
                        className="field text-right tabular-nums"
                        value={
                          (row[f.key] as number) === 0
                            ? ""
                            : (row[f.key] as number).toLocaleString("ko-KR")
                        }
                        placeholder="0"
                        onChange={(e) =>
                          update(row.id, {
                            [f.key]: num(e.target.value),
                          } as Partial<PerformanceRow>)
                        }
                      />
                    </td>
                  ))}
                  <td className="px-2 py-1.5">
                    <input
                      className="field"
                      value={row.memo}
                      placeholder="이번 주 메모"
                      onChange={(e) => update(row.id, { memo: e.target.value })}
                    />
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
          <h3 className="text-[13px] font-bold text-[var(--color-muted)] mb-2">
            최근 기록 ({latest?.week ?? "-"})
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {NUMS.map((f) => (
              <div
                key={f.key}
                className="rounded-xl px-3 py-2.5"
                style={{ background: "var(--color-surface-2)" }}
              >
                <p className="text-[11px] text-[var(--color-muted)]">{f.label}</p>
                <p className="text-[19px] font-extrabold tabular-nums">
                  {(latest?.[f.key] as number)?.toLocaleString("ko-KR") ?? 0}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h3 className="text-[14px] font-extrabold mb-1">🔎 리서치·통계 도구</h3>
          <p className="text-[11.5px] text-[var(--color-muted)] mb-2.5">
            네이버는 공식 트래픽 API가 없어서, 아래 도구로 확인해 수치를 입력하세요.
          </p>
          <ul className="flex flex-col gap-1.5">
            {RESEARCH.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-[var(--color-surface-2)] group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-blue)]" />
                  <span className="text-[13px] font-semibold group-hover:text-[var(--color-teal-deep)]">
                    {r.name}
                  </span>
                  <span className="text-[11px] text-[var(--color-muted)] ml-auto">
                    {r.desc}
                  </span>
                  <span className="text-[12px] text-[var(--color-muted)]">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
