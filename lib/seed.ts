import { PipelineRow, RevenueRow, PerformanceRow } from "./types";

// 기존 CSV 자산을 앱 초기 데이터로 이식했습니다.
// (docs/legacy/ 폴더에 원본 CSV가 그대로 보존되어 있습니다.)

let n = 0;
const uid = (p: string) => `${p}-seed-${n++}`;

export const PIPELINE_SEED: PipelineRow[] = [
  {
    id: uid("pl"),
    title: "용인 OO카페 데이트코스 후기",
    status: "아이디어",
    category: "맛집·카페",
    monetize: "없음",
    keyword: "용인 데이트코스",
    publishDate: "",
    memo: "직접 방문 후 사진 순서대로 정리",
  },
  {
    id: uid("pl"),
    title: "용인 OO지구 부동산 시세 정리",
    status: "아이디어",
    category: "부동산",
    monetize: "없음",
    keyword: "용인 OO동 시세",
    publishDate: "",
    memo: "호갱노노·아실 실거래 캡처 활용",
  },
  {
    id: uid("pl"),
    title: "용인시 OO 정책 변경 안내",
    status: "아이디어",
    category: "정책",
    monetize: "없음",
    keyword: "용인 OO 지원",
    publishDate: "",
    memo: "용인시 보도자료에서 확인 후 쉽게 풀어쓰기",
  },
  {
    id: uid("pl"),
    title: "신혼집 거실 인테리어 후기",
    status: "아이디어",
    category: "요리·인테리어",
    monetize: "쇼핑커넥트",
    keyword: "신혼집 거실 인테리어",
    publishDate: "",
    memo: "실사용템 위주, 제휴 고지 문구 필수",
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
    memo: "쇼핑커넥트 채널 인증 시작",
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
    memo: "OS 셋업 시작",
  },
];

// 마일스톤 로드맵 (04_마일스톤_로드맵.csv)
export const MILESTONES: {
  name: string;
  stage: string;
  targetYear: string;
  status: string;
}[] = [
  { name: "블로그 기반 다지기 (꾸준한 발행)", stage: "본질", targetYear: "2027", status: "진행중" },
  { name: "용인 지역 인플루언서 되기", stage: "연결", targetYear: "2030", status: "예정" },
  { name: "용인시 대학강연", stage: "연결", targetYear: "2030", status: "예정" },
  { name: "용인 기업협업", stage: "연결", targetYear: "2030", status: "예정" },
  { name: "용인시 홍보대사", stage: "연결", targetYear: "2030", status: "예정" },
  { name: "광고 촬영 진행", stage: "연결", targetYear: "2030", status: "예정" },
];

// 제휴/협찬 관리 (08_끼리블로그_제휴협찬관리.csv)
export const AFFILIATES: {
  name: string;
  type: string;
  status: string;
  nextAction: string;
}[] = [
  { name: "네이버 브랜드커넥트", type: "쇼핑커넥트", status: "진행중", nextAction: "채널 인증 신청" },
  { name: "세시간전 (3hoursahead)", type: "어필리에이트", status: "검토", nextAction: "가입·제휴상품 탐색" },
  { name: "쿠팡파트너스", type: "쿠팡파트너스", status: "미신청", nextAction: "가입 검토" },
];
