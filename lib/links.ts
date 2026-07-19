import { LinkGroup, LinkItem } from "./types";

// ─────────────────────────────────────────────────────────────
//  상단 "빠른 접근" 바로가기 (가장 자주 쓰는 것들)
//  URL만 바꾸면 되니, 나중에 자유롭게 추가/수정하세요.
// ─────────────────────────────────────────────────────────────
export const QUICK_LINKS: (LinkItem & { emoji: string })[] = [
  { emoji: "📓", name: "내 블로그", url: "https://blog.naver.com/draphant", desc: "끼리씨의 용인수집" },
  { emoji: "✍️", name: "블로그 글쓰기", url: "https://blog.naver.com/draphant?Redirect=Write", desc: "바로 새 글 작성" },
  { emoji: "📊", name: "크리에이터 어드바이저", url: "https://creator-advisor.naver.com/", desc: "내 블로그 통계·유입", badge: "통계" },
  { emoji: "🤝", name: "브랜드커넥트", url: "https://brandconnect.naver.com/", desc: "네이버 협찬 매칭", badge: "수익" },
  { emoji: "⏱️", name: "세시간전", url: "https://3hoursahead.com/ko", desc: "제휴 링크 수익화", badge: "수익" },
  { emoji: "🌱", name: "청년e랑", url: "https://youth.yongin.go.kr/web/main/main", desc: "용인 청년포털" },
  { emoji: "🐙", name: "GitHub", url: "https://github.com/Draphant/draphant_blog", desc: "이 OS 소스코드" },
];

// ─────────────────────────────────────────────────────────────
//  링크 허브 — 카테고리별 묶음
// ─────────────────────────────────────────────────────────────
export const LINK_GROUPS: LinkGroup[] = [
  {
    id: "yongin",
    title: "용인 콘텐츠 소스",
    emoji: "🏙️",
    accent: "teal",
    note: "글감·팩트 확인용 용인시 공식/지역 정보",
    items: [
      { name: "용인특례시청 대표포털", url: "https://www.yongin.go.kr/", desc: "시정 전반·생활정보" },
      { name: "용인시 보도자료(언론보도)", url: "https://www.yongin.go.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1020", desc: "새 정책·행사 1차 소스", badge: "핵심" },
      { name: "용인시 시정소식", url: "https://www.yongin.go.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1001", desc: "시정 새소식" },
      { name: "용인시 고시·공고 / 입법예고", url: "https://www.yongin.go.kr/home/yiNw/yiNwStable/yiNwStable02/yiNwStable02_01.jsp", desc: "정책·제도 변경 확인" },
      { name: "청년e랑 (용인 청년포털)", url: "https://youth.yongin.go.kr/web/main/main", desc: "청년 정책·지원사업", badge: "청년" },
      { name: "용인문화재단", url: "http://www.yicf.or.kr/", desc: "공연·전시·축제 (체험 글감)" },
      { name: "용인도시공사", url: "https://www.yuc.co.kr/", desc: "개발·시설·부동산 관련" },
      { name: "경기도청", url: "https://www.gg.go.kr/", desc: "광역 정책·경기도 소식" },
      { name: "네이버 카페 '용인' 검색", url: "https://section.cafe.naver.com/ca-fe/home/search/cafes?q=%EC%9A%A9%EC%9D%B8", desc: "용인맘·지역카페 반응 리서치" },
    ],
  },
  {
    id: "money",
    title: "수익화 플랫폼",
    emoji: "💰",
    accent: "gold",
    note: "블로그 수익 채널 — 신청·관리 바로가기",
    items: [
      { name: "네이버 애드포스트", url: "https://adpost.naver.com/", desc: "블로그 광고 기본 수익", badge: "기본" },
      { name: "네이버 브랜드커넥트", url: "https://brandconnect.naver.com/", desc: "브랜드 협찬·공동구매 매칭", badge: "핵심" },
      { name: "세시간전 (3hoursahead)", url: "https://3hoursahead.com/ko", desc: "경험→수익 제휴(어필리에이트)", badge: "핵심" },
      { name: "쿠팡 파트너스", url: "https://partners.coupang.com/", desc: "상품 링크 커미션" },
      { name: "네이버 크리에이터 어드바이저", url: "https://creator-advisor.naver.com/", desc: "수익·유입 통계 확인" },
    ],
  },
  {
    id: "research",
    title: "키워드·통계·SEO 도구",
    emoji: "🔎",
    accent: "blue",
    note: "발행 전 키워드 잡고, 발행 후 성과 확인",
    items: [
      { name: "네이버 데이터랩", url: "https://datalab.naver.com/", desc: "검색어 트렌드·지역 통계", badge: "핵심" },
      { name: "블랙키위", url: "https://blackkiwi.net/", desc: "키워드 검색량·경쟁도" },
      { name: "키워드마스터", url: "https://whereispost.com/keyword/", desc: "연관 키워드·문서수 한눈에" },
      { name: "네이버 검색광고 키워드도구", url: "https://searchad.naver.com/", desc: "월간 검색수 정밀 확인" },
      { name: "구글 트렌드", url: "https://trends.google.co.kr/trends/", desc: "관심도 흐름·시즌성" },
      { name: "내 블로그 관리(통계)", url: "https://admin.blog.naver.com/", desc: "방문·유입·조회수 원본" },
    ],
  },
  {
    id: "realestate",
    title: "부동산·자산 (용인 살이 필수)",
    emoji: "🏠",
    accent: "teal",
    note: "부동산 글감 + 실생활 의사결정",
    items: [
      { name: "네이버 부동산", url: "https://land.naver.com/", desc: "매물·시세 기본" },
      { name: "호갱노노", url: "https://hogangnono.com/", desc: "실거래가·인구·학군 지도", badge: "추천" },
      { name: "아실 (asil)", url: "https://asil.kr/", desc: "공급물량·매물증감·갭투자" },
      { name: "디스코 (disco)", url: "https://www.disco.re/", desc: "토지·건물 실거래 지도" },
      { name: "KB부동산", url: "https://kbland.kr/", desc: "KB시세·대출 기준" },
      { name: "국토부 실거래가", url: "https://rt.molit.go.kr/", desc: "공식 실거래 원본" },
      { name: "부동산계산기", url: "https://xn--989a00af8jnslv3dba.com/", desc: "취득세·중개보수·양도세" },
    ],
  },
  {
    id: "life",
    title: "30대 삶의 질 · 커뮤니티",
    emoji: "🧭",
    accent: "purple",
    note: "정보·재테크·취미 — 좋은 인풋이 좋은 콘텐츠가 됩니다",
    items: [
      { name: "레딧 (Reddit)", url: "https://www.reddit.com/", desc: "글로벌 관심사·r/korea·재테크" },
      { name: "클리앙", url: "https://www.clien.net/", desc: "IT·일상·30~40대 남성 정보" },
      { name: "뽐뿌", url: "https://www.ppomppu.co.kr/", desc: "핫딜·쇼핑 정보" },
      { name: "보배드림", url: "https://www.bobaedream.co.kr/", desc: "자동차·시사 커뮤니티" },
      { name: "오늘의집", url: "https://ohou.se/", desc: "인테리어·살림 (신혼집 글감)" },
      { name: "당근마켓", url: "https://www.daangn.com/", desc: "동네생활·중고거래" },
      { name: "토스", url: "https://toss.im/", desc: "자산·소비 한눈에" },
      { name: "뱅크샐러드", url: "https://www.banksalad.com/", desc: "가계부·자산관리" },
    ],
  },
];
