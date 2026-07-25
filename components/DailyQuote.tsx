"use client";

import { useEffect, useState } from "react";
import { QUOTES, dayIndex } from "@/lib/quotes";

export default function DailyQuote() {
  // 서버/최초 렌더에서는 0번, 마운트 후 오늘 날짜 기준으로 교체 (하이드레이션 안전)
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    setI(dayIndex(QUOTES.length));
  }, []);

  const quote = QUOTES[((i % QUOTES.length) + QUOTES.length) % QUOTES.length];

  return (
    <section className="card relative overflow-hidden" style={{ padding: "16px 18px" }}>
      {/* 왼쪽 브랜드 컬러 바 */}
      <span
        aria-hidden
        className="brand-gradient absolute left-0 top-0 bottom-0"
        style={{ width: 5 }}
      />
      <div className="flex items-center gap-3 pl-2">
        <span
          aria-hidden
          className="brand-text font-serif leading-none select-none"
          style={{ fontSize: 40 }}
        >
          &ldquo;
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold text-[var(--color-muted)] mb-0.5">
            ✍️ 오늘의 한마디
          </p>
          <p className="text-[15px] sm:text-[16px] font-extrabold leading-snug">
            {quote}
          </p>
        </div>
        <button
          onClick={() => {
            setManual(true);
            setI((v) => (v + 1) % QUOTES.length);
          }}
          title="다른 문구 보기"
          className="shrink-0 text-[12px] font-semibold text-[var(--color-teal-deep)] px-2.5 py-1.5 rounded-lg hover:bg-[var(--color-surface-2)]"
        >
          ↻ 다른 문구
        </button>
      </div>
      {manual && (
        <p className="text-[10.5px] text-[var(--color-muted)] mt-1.5 pl-2">
          문구는 매일 자동으로 하나씩 바뀝니다.
        </p>
      )}
    </section>
  );
}
