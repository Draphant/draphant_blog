"use client";

import { MILESTONES } from "@/lib/seed";
import { uid, useLocalRows } from "@/lib/storage";

type Task = { id: string; text: string; done: boolean };

const DEFAULT_TASKS: Task[] = [
  { id: "t-default-1", text: "오늘 콘텐츠 1개 발행하기", done: false },
  { id: "t-default-2", text: "내일 글감 1개 리서치 (용인 보도자료 확인)", done: false },
  { id: "t-default-3", text: "이웃 댓글·공감 관리 15분", done: false },
];

const STAGE_COLOR: Record<string, string> = {
  본질: "var(--color-teal)",
  연결: "var(--color-purple)",
};

export default function HomeOverview({
  onGoto,
}: {
  onGoto: (tab: string) => void;
}) {
  const { rows: tasks, setRows: setTasks } = useLocalRows<Task>(
    "kkiri.today",
    DEFAULT_TASKS
  );

  const toggle = (id: string) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  const remove = (id: string) => setTasks((t) => t.filter((x) => x.id !== id));
  const addTask = (value: string) => {
    const val = value.trim();
    if (!val) return;
    setTasks((t) => [...t, { id: uid("t"), text: val, done: false }]);
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* 오늘 할 일 */}
      <section className="card p-5 lg:col-span-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[17px] font-extrabold">✅ 오늘 할 일</h2>
          <span className="text-[12px] font-bold text-[var(--color-teal-deep)]">
            {doneCount}/{tasks.length} 완료
          </span>
        </div>

        <ul className="flex flex-col gap-1.5 mb-3">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5"
              style={{ background: "var(--color-surface-2)" }}
            >
              <button
                onClick={() => toggle(t.id)}
                className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-[13px] text-white"
                style={{
                  background: t.done ? "var(--color-teal)" : "white",
                  border: t.done ? "none" : "1.5px solid var(--color-line)",
                }}
              >
                {t.done ? "✓" : ""}
              </button>
              <span
                className="text-[13.5px] flex-1"
                style={{
                  textDecoration: t.done ? "line-through" : "none",
                  color: t.done ? "var(--color-muted)" : "var(--color-ink)",
                }}
              >
                {t.text}
              </span>
              <button
                onClick={() => remove(t.id)}
                className="text-[var(--color-muted)] hover:text-[var(--color-up)] text-[15px]"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const input = (e.currentTarget.elements.namedItem(
              "newtask"
            ) as HTMLInputElement);
            addTask(input.value);
            input.value = "";
          }}
          className="flex gap-2"
        >
          <input
            name="newtask"
            className="field"
            placeholder="+ 할 일 추가 (예: OO카페 방문 사진 정리)"
          />
          <button
            type="submit"
            className="text-[13px] font-semibold px-3.5 rounded-xl border border-[var(--color-line)] hover:bg-[var(--color-surface-2)] shrink-0"
          >
            추가
          </button>
        </form>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onGoto("pipeline")}
            className="text-[12.5px] font-semibold text-[var(--color-teal-deep)] hover:underline"
          >
            콘텐츠 파이프라인 →
          </button>
          <button
            onClick={() => onGoto("prompt")}
            className="text-[12.5px] font-semibold text-[var(--color-teal-deep)] hover:underline"
          >
            프롬프트로 초안쓰기 →
          </button>
        </div>
      </section>

      {/* 로드맵 */}
      <section className="card p-5">
        <h2 className="text-[15px] font-extrabold mb-1">🗺️ 성장 로드맵</h2>
        <p className="text-[11.5px] text-[var(--color-muted)] mb-3">
          꾸준한 발행이 본질, 그 위에 기회가 쌓입니다.
        </p>
        <ul className="flex flex-col gap-2">
          {MILESTONES.map((m) => (
            <li key={m.name} className="flex items-start gap-2.5">
              <span
                className="mt-1 w-2 h-2 rounded-full shrink-0"
                style={{ background: STAGE_COLOR[m.stage] ?? "var(--color-muted)" }}
              />
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-bold">{m.name}</span>
                  {m.status === "진행중" && (
                    <span className="badge">진행중</span>
                  )}
                </div>
                <span className="text-[11px] text-[var(--color-muted)]">
                  {m.stage} · 목표 {m.targetYear}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
