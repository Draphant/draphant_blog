"use client";

import { useMemo, useState } from "react";
import { PROMPT_TEMPLATES } from "@/lib/prompts";

export default function PromptStudio() {
  const [tab, setTab] = useState(PROMPT_TEMPLATES[0].id);
  const [values, setValues] = useState<Record<string, Record<string, string>>>({});
  const [copied, setCopied] = useState(false);

  const template = PROMPT_TEMPLATES.find((t) => t.id === tab)!;
  const v = values[tab] ?? {};

  const setV = (key: string, val: string) =>
    setValues((prev) => ({ ...prev, [tab]: { ...(prev[tab] ?? {}), [key]: val } }));

  const output = useMemo(() => template.build(v), [template, v]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 무시 */
    }
  };

  return (
    <section className="card p-5">
      <div className="mb-4">
        <h2 className="text-[17px] font-extrabold">✨ 프롬프트 스튜디오</h2>
        <p className="text-[12px] text-[var(--color-muted)]">
          아래 칸만 채우면 완성된 프롬프트가 만들어져요. 복사해서 Claude/ChatGPT에 붙여넣으면
          블로그 초안이 나옵니다.
        </p>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {PROMPT_TEMPLATES.map((t) => (
          <button
            key={t.id}
            className="tab-btn"
            data-active={t.id === tab}
            onClick={() => setTab(t.id)}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* 입력 */}
        <div className="flex flex-col gap-3">
          <p className="text-[12px] text-[var(--color-muted)]">{template.desc}</p>
          {template.fields.map((f) => (
            <label key={f.key} className="flex flex-col gap-1">
              <span className="text-[12.5px] font-bold">{f.label}</span>
              {f.type === "textarea" ? (
                <textarea
                  className="field"
                  rows={4}
                  placeholder={f.placeholder}
                  value={v[f.key] ?? ""}
                  onChange={(e) => setV(f.key, e.target.value)}
                />
              ) : f.type === "select" ? (
                <select
                  className="field"
                  value={v[f.key] ?? f.options?.[0] ?? ""}
                  onChange={(e) => setV(f.key, e.target.value)}
                >
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="field"
                  placeholder={f.placeholder}
                  value={v[f.key] ?? ""}
                  onChange={(e) => setV(f.key, e.target.value)}
                />
              )}
            </label>
          ))}
        </div>

        {/* 출력 */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-bold">완성된 프롬프트</span>
            <button
              onClick={copy}
              className="brand-gradient text-white text-[12.5px] font-bold px-3 py-1.5 rounded-lg hover:opacity-90"
            >
              {copied ? "✓ 복사됨" : "복사하기"}
            </button>
          </div>
          <pre
            className="text-[12px] leading-relaxed whitespace-pre-wrap rounded-xl p-3.5 overflow-auto max-h-[420px]"
            style={{
              background: "var(--color-surface-2)",
              border: "1px solid var(--color-line)",
              fontFamily: "inherit",
            }}
          >
            {output}
          </pre>
          <p className="text-[11px] text-[var(--color-muted)]">
            💡 직접 찍은 사진이 있으면 프롬프트와 함께 첨부하면 더 정확한 초안이 나와요.
          </p>
        </div>
      </div>
    </section>
  );
}
