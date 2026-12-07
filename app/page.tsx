"use client";

import { useEffect, useState } from "react";
import AssetDashboard from "@/components/AssetDashboard";
import ContentPipeline from "@/components/ContentPipeline";
import DailyQuote from "@/components/DailyQuote";
import FinanceTicker from "@/components/FinanceTicker";
import HomeOverview from "@/components/HomeOverview";
import LinkHub from "@/components/LinkHub";
import PerformanceTracker from "@/components/PerformanceTracker";
import PromptStudio from "@/components/PromptStudio";
import QuickAccess from "@/components/QuickAccess";
import RevenueTracker from "@/components/RevenueTracker";

const BLOG_TABS = [
  { id: "blog", label: "블로그 홈", emoji: "🍳" },
  { id: "pipeline", label: "콘텐츠", emoji: "📝" },
  { id: "prompt", label: "프롬프트", emoji: "✨" },
  { id: "revenue", label: "수익", emoji: "💰" },
  { id: "performance", label: "성과", emoji: "📊" },
  { id: "links", label: "링크", emoji: "🔗" },
];

function OsHome({ onGoto }: { onGoto: (tab: string) => void }) {
  return (
    <div className="os-home">
      <DailyQuote />
      <section className="domain-intro">
        <article className="domain-card blog-domain">
          <div className="domain-topline"><span>🍳</span><small>BLOG WORKSPACE</small></div>
          <div>
            <span className="operator-label">운영자 · 아코파파</span>
            <h2>아코파파의<br />블로그 운영실</h2>
            <p>글감부터 발행, 성과와 수익까지 블로그를 꾸준히 운영하는 모든 흐름을 모았습니다.</p>
          </div>
          <button onClick={() => onGoto("blog")}>블로그 운영 시작하기 <span>→</span></button>
        </article>

        <article className="domain-card asset-domain">
          <div className="domain-topline"><span>◒</span><small>MY WEALTH</small></div>
          <div>
            <span className="operator-label">한국 · 미국 · 일본 · 중국</span>
            <h2>한눈에 보는<br />내 주식 자산</h2>
            <p>주식 잔고 캡처를 바탕으로 평가금액과 국가별·종목별 비중을 한 화면에 정리합니다.</p>
          </div>
          <button onClick={() => onGoto("assets")}>자산 현황 확인하기 <span>→</span></button>
        </article>
      </section>
      <section className="principle-strip">
        <span>아코파파 개인 OS</span>
        <p><b>기록하고, 운영하고, 쌓아가는 삶.</b> 블로그와 자산을 서로 섞지 않고 각자의 흐름으로 관리합니다.</p>
      </section>
    </div>
  );
}

function BlogWorkspace({ onGoto }: { onGoto: (tab: string) => void }) {
  return (
    <div className="workspace-stack">
      <section className="blog-owner-banner">
        <div className="owner-mark">아</div>
        <div><span>BLOG OPERATOR</span><h2>아코파파가 운영하는 블로그입니다</h2><p>아빠의 요리·육아 경험을 기록하고 콘텐츠로 성장시키는 공간</p></div>
        <a href="https://blog.naver.com/draphant" target="_blank" rel="noopener noreferrer">네이버 블로그 ↗</a>
      </section>
      <DailyQuote />
      <QuickAccess />
      <HomeOverview onGoto={onGoto} />
    </div>
  );
}

export default function Page() {
  const [tab, setTab] = useState("home");
  const gotoTab = (nextTab: string) => {
    setTab(nextTab);
    try {
      localStorage.setItem("akopapa.active-tab", nextTab);
    } catch {
      /* 브라우저 저장소를 쓸 수 없으면 현재 화면 전환만 유지합니다. */
    }
  };

  useEffect(() => {
    try {
      const savedTab = localStorage.getItem("akopapa.active-tab");
      const validTabs = new Set(["home", "assets", ...BLOG_TABS.map((item) => item.id)]);
      if (savedTab && validTabs.has(savedTab)) setTab(savedTab);
    } catch {
      /* 저장된 탭이 없으면 홈을 표시합니다. */
    }
  }, []);

  return (
    <main className="os-container">
      <header className="os-header">
        <button className="brand-lockup" onClick={() => gotoTab("home")} aria-label="아코파파 개인 OS 홈">
          <span className="brand-symbol">K</span>
          <span><small>AKOPAPA PERSONAL</small><b>아코파파 개인 OS</b></span>
        </button>
        <div className="header-owner"><span>OWNER</span><b>용끼리 · 아코파파</b></div>
      </header>

      <nav className="main-nav" aria-label="개인 OS 메뉴">
        <button className="nav-home" data-active={tab === "home"} onClick={() => gotoTab("home")}><span>⌂</span> OS 홈</button>
        <span className="nav-separator" />
        <span className="nav-group-label">아코파파 블로그</span>
        {BLOG_TABS.map((item) => (
          <button key={item.id} data-active={item.id === tab} onClick={() => gotoTab(item.id)}><span>{item.emoji}</span>{item.label}</button>
        ))}
        <span className="nav-separator" />
        <button className="nav-assets" data-active={tab === "assets"} onClick={() => gotoTab("assets")}><span>◒</span> 자산관리</button>
        <a className="nav-bgm" href="https://www.youtube.com/watch?v=6pUPGG7LLEc" target="_blank" rel="noopener noreferrer" title="작업용 BGM">🎧</a>
      </nav>

      <div className="page-content">
        {tab === "home" && <OsHome onGoto={gotoTab} />}
        {tab === "blog" && <BlogWorkspace onGoto={gotoTab} />}
        {tab === "pipeline" && <ContentPipeline />}
        {tab === "prompt" && <PromptStudio />}
        {tab === "revenue" && <RevenueTracker />}
        {tab === "performance" && <PerformanceTracker />}
        {tab === "links" && <LinkHub />}
        {tab === "assets" && <div className="workspace-stack"><FinanceTicker /><AssetDashboard /></div>}
      </div>

      <footer>
        <b>아코파파 개인 OS</b><span>개인 데이터는 이 브라우저에 저장됩니다.</span>
        <a href="https://github.com/Draphant/draphant_blog" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </footer>
    </main>
  );
}
