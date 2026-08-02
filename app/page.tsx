"use client";

import { useState } from "react";
import DailyQuote from "@/components/DailyQuote";
import FinanceTicker from "@/components/FinanceTicker";
import QuickAccess from "@/components/QuickAccess";
import HomeOverview from "@/components/HomeOverview";
import ContentPipeline from "@/components/ContentPipeline";
import PromptStudio from "@/components/PromptStudio";
import RevenueTracker from "@/components/RevenueTracker";
import PerformanceTracker from "@/components/PerformanceTracker";
import LinkHub from "@/components/LinkHub";

const TABS = [
  { id: "home", label: "홈", emoji: "🏠" },
  { id: "pipeline", label: "콘텐츠 파이프라인", emoji: "📝" },
  { id: "prompt", label: "프롬프트 스튜디오", emoji: "✨" },
  { id: "revenue", label: "수익", emoji: "💰" },
  { id: "performance", label: "성과·트래픽", emoji: "📊" },
  { id: "links", label: "링크 허브", emoji: "🔗" },
];

export default function Page() {
  const [tab, setTab] = useState("home");

  return (
    <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
      {/* 헤더 */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold text-[var(--color-muted)]">
            요리하는 예비 아빠
          </p>
          <h1 className="text-[30px] sm:text-[34px] font-extrabold leading-none">
            끼리 아빠의 <span className="brand-text">육아·부엌</span>{" "}
            <span className="text-[var(--color-muted)] text-[17px] font-bold">
              콘텐츠 OS
            </span>
          </h1>
          <p className="text-[12.5px] text-[var(--color-muted)] mt-1.5">
            글감 관리 · 초안 프롬프트 · 수익 트래킹 · 육아·요리 링크 · 실시간 시세를 한곳에서
          </p>
        </div>
        <a
          href="https://blog.naver.com/draphant"
          target="_blank"
          rel="noopener noreferrer"
          className="brand-gradient text-white text-[13px] font-bold px-4 py-2.5 rounded-xl hover:opacity-90 shadow-sm"
        >
          📓 블로그 바로가기
        </a>
      </header>

      {/* 오늘의 동기부여 문구 (하루 1회 자동 순환) */}
      <DailyQuote />

      {/* 항상 보이는 상단 위젯 */}
      <FinanceTicker />
      <QuickAccess />

      {/* 탭 네비 */}
      <nav className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 sticky top-0 z-10">
        <div className="flex gap-1.5 card p-1.5 w-max">
          {TABS.map((t) => (
            <button
              key={t.id}
              className="tab-btn"
              data-active={t.id === tab}
              onClick={() => setTab(t.id)}
            >
              <span>{t.emoji}</span>
              {t.label}
            </button>
          ))}

          {/* 작업용 BGM 바로가기 (유튜브 새 탭) */}
          <span
            aria-hidden
            className="w-px self-stretch my-1 bg-[var(--color-line)]"
          />
          <a
            href="https://www.youtube.com/watch?v=6pUPGG7LLEc"
            target="_blank"
            rel="noopener noreferrer"
            title="작업할 때 듣는 BGM (YouTube 새 탭)"
            className="tab-btn shrink-0"
          >
            <span>🎧</span>
            BGM
          </a>
        </div>
      </nav>

      {/* 탭 콘텐츠 */}
      <div>
        {tab === "home" && <HomeOverview onGoto={setTab} />}
        {tab === "pipeline" && <ContentPipeline />}
        {tab === "prompt" && <PromptStudio />}
        {tab === "revenue" && <RevenueTracker />}
        {tab === "performance" && <PerformanceTracker />}
        {tab === "links" && <LinkHub />}
      </div>

      <footer className="text-center text-[11.5px] text-[var(--color-muted)] py-4">
        끼리 블로그 OS · 데이터는 이 브라우저에 저장돼요 · 시세 출처: 네이버 금융 ·{" "}
        <a
          href="https://github.com/Draphant/draphant_blog"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[var(--color-teal-deep)]"
        >
          GitHub
        </a>
      </footer>
    </main>
  );
}
