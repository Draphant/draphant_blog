import { PipelineRow, RevenueRow, PerformanceRow } from "./types";

// 앱 초기(예시) 데이터 — '육아하는 아빠 + 요리' 페르소나 기준.
// (docs/legacy/ 폴더에 이전 CSV 원본이 그대로 보존되어 있습니다.)

let n = 0;
const uid = (p: string) => `${p}-seed-${n++}`;

export const PIPELINE_SEED: PipelineRow[] = [
  {
    id: uid("pl"),
    title: "예비 아빠 출산 가방 준비물 리스트 (직접 싸본 것)",
    status: "아이디어",
    category: "출산 준비",
    monetize: "쿠팡파트너스",
    keyword: "예비아빠 출산준비물",
    publishDate: "",
    memo: "산모/아기/보호자용 나눠서, 실제로 챙긴 것 위주",
  },
  {
    id: uid("pl"),
    title: "OO 에어프라이어로 만든 5분 아이 반찬",
    status: "아이디어",
    category: "주방가전",
    monetize: "쿠팡파트너스",
    keyword: "초보아빠 에어프라이어 요리",
    publishDate: "",
    memo: "실사용 사진 + 장단점, 제휴 고지 문구 필수",
  },
  {
    id: uid("pl"),
    title: "임신한 아내를 위한 든든한 집밥 3가지",
    status: "아이디어",
    category: "식자재·밀키트",
    monetize: "없음",
    keyword: "임산부 집밥 레시피",
    publishDate: "",
    memo: "만개의레시피 참고 + 내가 실제로 만든 과정",
  },
  {
    id: uid("pl"),
    title: "신생아 필수템 vs 안 사도 되는 것",
    status: "아이디어",
    category: "육아용품",
    monetize: "쿠팡파트너스",
    keyword: "신생아 필수템",
    publishDate: "",
    memo: "선배 아빠·맘카페 후기 + 직접 판단, 솔직하게",
  },
  {
    id: uid("pl"),
    title: "용인 아이랑 가볼만한 실내놀이터",
    status: "아이디어",
    category: "우리 동네 육아",
    monetize: "없음",
    keyword: "용인 실내놀이터",
    publishDate: "",
    memo: "직접 방문 후 사진·주차·가격 정리 (사실 확인)",
  },
];

export const REVENUE_SEED: RevenueRow[] = [
  {
    id: uid("rv"),
    month: "2026-07",
    adpost: 0,
    shopping: 0,
    coupang: 0,
    affiliate: 0,
    sponsor: 0,
    memo: "쿠팡파트너스 가입·첫 링크 / 쇼핑커넥트 채널 인증",
  },
];

export const PERFORMANCE_SEED: PerformanceRow[] = [
  {
    id: uid("pf"),
    week: "2026-W28",
    visitors: 0,
    neighbors: 0,
    inquiries: 0,
    proposals: 0,
    memo: "육아·요리 페르소나 전환 시작",
  },
];

// 성장 로드맵
export const MILESTONES: {
  name: string;
  stage: string;
  targetYear: string;
  status: string;
}[] = [
  { name: "육아·요리 아빠 블로그 기반 다지기 (꾸준한 발행)", stage: "본질", targetYear: "2027", status: "진행중" },
  { name: "육아·요리 카테고리 상위 노출", stage: "연결", targetYear: "2028", status: "예정" },
  { name: "쿠팡파트너스·쇼핑커넥트 수익화 안착", stage: "연결", targetYear: "2028", status: "예정" },
  { name: "육아용품·주방가전 브랜드 협찬", stage: "연결", targetYear: "2029", status: "예정" },
  { name: "아빠 크리에이터로 확장 (릴스·유튜브)", stage: "연결", targetYear: "2030", status: "예정" },
];

// 제휴/협찬 관리
export const AFFILIATES: {
  name: string;
  type: string;
  status: string;
  nextAction: string;
}[] = [
  { name: "쿠팡 파트너스", type: "쿠팡파트너스", status: "진행중", nextAction: "요리·가전·육아용품 링크 시작" },
  { name: "네이버 브랜드커넥트(쇼핑커넥트)", type: "쇼핑커넥트", status: "진행중", nextAction: "채널 인증·상품 링크 발급" },
  { name: "세시간전 (3hoursahead)", type: "어필리에이트", status: "검토", nextAction: "가입·제휴상품 탐색" },
];
