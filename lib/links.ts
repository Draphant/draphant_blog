import { LinkGroup, LinkItem } from "./types";

// ─────────────────────────────────────────────────────────────
//  상단 "빠른 접근" 바로가기 (가장 자주 쓰는 것들)
//  URL만 바꾸면 되니, 나중에 자유롭게 추가/수정하세요.
// ─────────────────────────────────────────────────────────────
export const QUICK_LINKS: (LinkItem & { emoji: string })[] = [
  { emoji: "📓", name: "내 블로그", url: "https://blog.naver.com/draphant", desc: "끼리 아빠의 기록" },
  { emoji: "✍️", name: "블로그 글쓰기", url: "https://blog.naver.com/draphant?Redirect=Write", desc: "바로 새 글 작성" },
  { emoji: "📊", name: "크리에이터 어드바이저", url: "https://creator-advisor.naver.com/", desc: "내 블로그 통계·유입", badge: "통계" },
  { emoji: "🛒", name: "쿠팡 파트너스", url: "https://partners.coupang.com/", desc: "요리·가전·육아용품 커미션", badge: "수익" },
  { emoji: "🤝", name: "브랜드커넥트", url: "https://brandconnect.naver.com/", desc: "네이버 쇼핑커넥트", badge: "수익" },
  { emoji: "⏱️", name: "세시간전", url: "https://3hoursahead.com/ko", desc: "제휴 링크 수익화", badge: "수익" },
  { emoji: "🐙", name: "GitHub", url: "https://github.com/Draphant/draphant_blog", desc: "이 OS 소스코드" },
];

// ─────────────────────────────────────────────────────────────
//  링크 허브 — 카테고리별 묶음
// ─────────────────────────────────────────────────────────────
export const LINK_GROUPS: LinkGroup[] = [
  {
    id: "parenting",
    title: "육아·출산 정보",
    emoji: "👶",
    accent: "blue",
    note: "출산 준비부터 육아까지 · 정책·지원금 1차 소스",
    items: [
      { name: "정부24 (맘편한 임신·출산 원스톱)", url: "https://www.gov.kr/", desc: "출산 서비스 한 번에 신청", badge: "핵심" },
      { name: "복지로 (출산·양육 지원금 조회)", url: "https://www.bokjiro.go.kr/", desc: "받을 수 있는 지원금 확인" },
      { name: "아이사랑 (보육·어린이집)", url: "https://www.childcare.go.kr/", desc: "어린이집·보육료 정보" },
      { name: "예방접종도우미 (질병청)", url: "https://nip.kdca.go.kr/", desc: "접종 일정·기록 확인" },
      { name: "베이비뉴스", url: "https://www.ibabynews.com/", desc: "육아·출산 소식 (글감)" },
      { name: "네이버 육아 카페 검색", url: "https://section.cafe.naver.com/ca-fe/home/search/cafes?q=%EC%9C%A1%EC%95%84", desc: "맘·아빠 카페 반응 리서치" },
    ],
  },
  {
    id: "cooking",
    title: "요리·레시피·식자재",
    emoji: "🍳",
    accent: "orange",
    note: "레시피 아이디어부터 식자재·주방가전까지",
    items: [
      { name: "만개의레시피", url: "https://www.10000recipe.com/", desc: "레시피 검색·아이디어", badge: "핵심" },
      { name: "우리의식탁 (wtable)", url: "https://wtable.co.kr/", desc: "감성 레시피·밀키트" },
      { name: "마켓컬리", url: "https://www.kurly.com/", desc: "프리미엄 식자재 (리뷰 글감)" },
      { name: "이마트몰 SSG", url: "https://emart.ssg.com/", desc: "장보기·식자재 비교" },
      { name: "다나와", url: "https://www.danawa.com/", desc: "주방가전 최저가·스펙 비교", badge: "가전" },
      { name: "네이버 쇼핑", url: "https://shopping.naver.com/", desc: "가격비교·실사용 리뷰" },
    ],
  },
  {
    id: "money",
    title: "수익화 플랫폼",
    emoji: "💰",
    accent: "gold",
    note: "요리·가전·육아용품은 어필리에이트 연동이 쉬워요",
    items: [
      { name: "쿠팡 파트너스", url: "https://partners.coupang.com/", desc: "상품 링크 커미션 (가장 쉬움)", badge: "핵심" },
      { name: "네이버 브랜드커넥트(쇼핑커넥트)", url: "https://brandconnect.naver.com/", desc: "상품 링크·협찬 매칭", badge: "핵심" },
      { name: "세시간전 (3hoursahead)", url: "https://3hoursahead.com/ko", desc: "경험→수익 제휴(어필리에이트)" },
      { name: "네이버 애드포스트", url: "https://adpost.naver.com/", desc: "블로그 기본 광고 수익" },
      { name: "네이버 크리에이터 어드바이저", url: "https://creator-advisor.naver.com/", desc: "수익·유입 통계 확인" },
    ],
  },
  {
    id: "research",
    title: "키워드·통계·SEO 도구",
    emoji: "🔎",
    accent: "teal",
    note: "발행 전 키워드 잡고, 발행 후 성과 확인",
    items: [
      { name: "네이버 데이터랩", url: "https://datalab.naver.com/", desc: "검색어 트렌드·인기 주제", badge: "핵심" },
      { name: "블랙키위", url: "https://blackkiwi.net/", desc: "키워드 검색량·경쟁도" },
      { name: "키워드마스터", url: "https://whereispost.com/keyword/", desc: "연관 키워드·문서수 한눈에" },
      { name: "네이버 검색광고 키워드도구", url: "https://searchad.naver.com/", desc: "월간 검색수 정밀 확인" },
      { name: "구글 트렌드", url: "https://trends.google.co.kr/trends/", desc: "관심도 흐름·시즌성" },
      { name: "내 블로그 관리(통계)", url: "https://admin.blog.naver.com/", desc: "방문·유입·조회수 원본" },
    ],
  },
  {
    id: "local",
    title: "우리 동네 (용인)",
    emoji: "🏘️",
    accent: "green",
    note: "살면서 유용한 로컬 정보 (육아·나들이)",
    items: [
      { name: "용인특례시청 (육아·복지)", url: "https://www.yongin.go.kr/", desc: "지역 육아·보육 정책" },
      { name: "용인 맘카페 검색", url: "https://section.cafe.naver.com/ca-fe/home/search/cafes?q=%EC%9A%A9%EC%9D%B8%EB%A7%98", desc: "지역 육아 정보·리뷰" },
      { name: "용인 소아과·응급실 찾기", url: "https://map.naver.com/p/search/%EC%9A%A9%EC%9D%B8%20%EC%86%8C%EC%95%84%EA%B3%BC", desc: "네이버 지도 바로 검색" },
      { name: "용인 아이랑 갈만한 곳", url: "https://search.naver.com/search.naver?query=%EC%9A%A9%EC%9D%B8%20%EC%95%84%EC%9D%B4%EB%9E%91%20%EA%B0%80%EB%B3%BC%EB%A7%8C%ED%95%9C%EA%B3%B3", desc: "주말 나들이 글감" },
      { name: "용인문화재단", url: "http://www.yicf.or.kr/", desc: "공연·전시 (아이랑 체험)" },
    ],
  },
  {
    id: "life",
    title: "30대 아빠 삶의 질·커뮤니티",
    emoji: "🧭",
    accent: "purple",
    note: "좋은 인풋이 좋은 콘텐츠가 됩니다",
    items: [
      { name: "오늘의집", url: "https://ohou.se/", desc: "인테리어·살림·주방 세팅" },
      { name: "당근마켓", url: "https://www.daangn.com/", desc: "육아용품 중고·동네생활" },
      { name: "뽐뿌", url: "https://www.ppomppu.co.kr/", desc: "기저귀·분유·가전 핫딜" },
      { name: "클리앙", url: "https://www.clien.net/", desc: "IT·일상·30~40대 정보" },
      { name: "레딧 (r/daddit·r/cooking)", url: "https://www.reddit.com/r/daddit/", desc: "해외 아빠·요리 커뮤니티" },
      { name: "토스", url: "https://toss.im/", desc: "자산·소비 한눈에" },
      { name: "뱅크샐러드", url: "https://www.banksalad.com/", desc: "가계부·자산관리" },
    ],
  },
];
