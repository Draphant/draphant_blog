"use client";

import { PipelineRow, PipelineStatus } from "@/lib/types";
import { PIPELINE_SEED } from "@/lib/seed";
import { downloadCsv, uid, useLocalRows } from "@/lib/storage";

const STATUSES: PipelineStatus[] = [
  "아이디어",
  "취재중",
  "초안",
  "발행완료",
  "보류",
];
const CATEGORIES = [
  "출산 준비",
  "육아 일상",
  "아이 건강·먹거리",
  "요리·레시피",
  "주방가전",
  "조리도구",
  "식자재·밀키트",
  "육아용품",
  "우리 동네 육아",
  "아빠의 살림",
];
const MONETIZE = ["없음", "쿠팡파트너스", "쇼핑커넥트", "세시간전", "애드포스트", "협찬"];

const STATUS_COLOR: Record<PipelineStatus, string> = {
  아이디어: "#9b8f79",
  취재중: "#ef8a3e",
  초안: "#3e82c4",
  발행완료: "#16b3a6",
  보류: "#b9b0a0",
};

export default function ContentPipeline() {
  const { rows, setRows } = useLocalRows<PipelineRow>("kkiri.pipeline", PIPELINE_SEED);

  const update = (id: string, patch: Partial<PipelineRow>) =>
    setRows((r) => r.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const remove = (id: string) => setRows((r) => r.filter((row) => row.id !== id));
  const add = () =>
    setRows((r) => [
      {
        id: uid("pl"),
        title: "",
        status: "아이디어",
        category: "맛집·카페",
        monetize: "없음",
        keyword: "",
        publishDate: "",
        memo: "",
      },
      ...r,
    ]);

  const counts = STATUSES.map((s) => ({
    s,
    n: rows.filter((r) => r.status === s).length,
  }));

  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-[17px] font-extrabold">📝 콘텐츠 파이프라인</h2>
          <p className="text-[12px] text-[var(--color-muted)]">
            아이디어부터 발행까지 글감을 관리하세요. (자동 저장됨)
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={add}
            className="brand-gradient text-white text-[13px] font-bold px-3.5 py-2 rounded-xl hover:opacity-90"
          >
            + 새 글감
          </button>
          <button
            onClick={() =>
              downloadCsv(
                "콘텐츠_파이프라인.csv",
                [
                  { key: "title", label: "제목" },
                  { key: "status", label: "상태" },
                  { key: "category", label: "카테고리" },
                  { key: "monetize", label: "수익화" },
                  { key: "keyword", label: "SEO키워드" },
                  { key: "publishDate", label: "발행일" },
                  { key: "memo", label: "메모" },
                ],
                rows
              )
            }
            className="text-[13px] font-semibold px-3.5 py-2 rounded-xl border border-[var(--color-line)] hover:bg-[var(--color-surface-2)]"
          >
            CSV 내보내기
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {counts.map(({ s, n }) => (
          <span
            key={s}
            className="text-[12px] font-bold px-2.5 py-1 rounded-full"
            style={{
              background: `color-mix(in srgb, ${STATUS_COLOR[s]} 15%, white)`,
              color: STATUS_COLOR[s],
            }}
          >
            {s} {n}
          </span>
        ))}
      </div>

      <div className="overflow-x-auto -mx-1">
        <table className="w-full min-w-[820px] text-[13px] border-collapse">
          <thead>
            <tr className="text-[var(--color-muted)] text-[12px] text-left">
              <th className="font-semibold px-2 py-1.5 w-[26%]">제목</th>
              <th className="font-semibold px-2 py-1.5 w-[11%]">상태</th>
              <th className="font-semibold px-2 py-1.5 w-[13%]">카테고리</th>
              <th className="font-semibold px-2 py-1.5 w-[12%]">수익화</th>
              <th className="font-semibold px-2 py-1.5 w-[15%]">SEO 키워드</th>
              <th className="font-semibold px-2 py-1.5 w-[12%]">발행일</th>
              <th className="px-2 py-1.5 w-[4%]"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[var(--color-line)]">
                <td className="px-2 py-1.5 align-top">
                  <input
                    className="field"
                    value={row.title}
                    placeholder="글 제목"
                    onChange={(e) => update(row.id, { title: e.target.value })}
                  />
                  <input
                    className="field mt-1 text-[12px]"
                    value={row.memo}
                    placeholder="메모 (취재 포인트 등)"
                    onChange={(e) => update(row.id, { memo: e.target.value })}
                  />
                </td>
                <td className="px-2 py-1.5 align-top">
                  <select
                    className="field"
                    value={row.status}
                    style={{ color: STATUS_COLOR[row.status], fontWeight: 700 }}
                    onChange={(e) =>
                      update(row.id, { status: e.target.value as PipelineStatus })
                    }
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-1.5 align-top">
                  <select
                    className="field"
                    value={row.category}
                    onChange={(e) => update(row.id, { category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-1.5 align-top">
                  <select
                    className="field"
                    value={row.monetize}
                    onChange={(e) => update(row.id, { monetize: e.target.value })}
                  >
                    {MONETIZE.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-1.5 align-top">
                  <input
                    className="field"
                    value={row.keyword}
                    placeholder="예: 용인 데이트코스"
                    onChange={(e) => update(row.id, { keyword: e.target.value })}
                  />
                </td>
                <td className="px-2 py-1.5 align-top">
                  <input
                    type="date"
                    className="field"
                    value={row.publishDate}
                    onChange={(e) => update(row.id, { publishDate: e.target.value })}
                  />
                </td>
                <td className="px-2 py-1.5 align-top text-center">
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
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="text-center text-[13px] text-[var(--color-muted)] py-8"
                >
                  글감이 없어요. “+ 새 글감”으로 추가해보세요.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
