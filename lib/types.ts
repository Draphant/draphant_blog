// 앱 전역에서 쓰는 타입 정의

export type LinkItem = {
  name: string;
  url: string;
  desc?: string;
  badge?: string; // '핵심', '수익', '통계' 등 강조 뱃지
};

export type LinkGroup = {
  id: string;
  title: string;
  emoji: string;
  accent: string; // CSS 변수 색상 키
  note?: string;
  items: LinkItem[];
};

// 콘텐츠 파이프라인 (블로그 글 아이디어 → 발행 관리)
export type PipelineStatus = "아이디어" | "취재중" | "초안" | "발행완료" | "보류";
export type PipelineRow = {
  id: string;
  title: string;
  status: PipelineStatus;
  category: string;
  monetize: string; // 수익화 방식
  keyword: string; // SEO 키워드
  publishDate: string; // YYYY-MM-DD
  memo: string;
};

// 월별 수익 트래커
export type RevenueRow = {
  id: string;
  month: string; // YYYY-MM
  adpost: number; // 애드포스트
  shopping: number; // 쇼핑/브랜드커넥트
  coupang: number; // 쿠팡파트너스
  affiliate: number; // 세시간전 등 제휴
  sponsor: number; // 협찬
  memo: string;
};

// 주간 성과/트래픽 트래커
export type PerformanceRow = {
  id: string;
  week: string; // 2026-W29
  visitors: number; // 방문자수
  neighbors: number; // 이웃수
  inquiries: number; // 문의건수
  proposals: number; // 협찬제안수
  memo: string;
};
