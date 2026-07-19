// 프롬프트 스튜디오용 템플릿 (docs/legacy 05, 09 를 폼 형태로 이식)
// 폼을 채우면 완성된 프롬프트가 만들어지고, 복사해서 Claude/ChatGPT에 붙여넣으면 됩니다.

export type PromptField = {
  key: string;
  label: string;
  placeholder: string;
  type: "text" | "textarea" | "select";
  options?: string[];
};

export type PromptTemplate = {
  id: string;
  title: string;
  desc: string;
  fields: PromptField[];
  build: (v: Record<string, string>) => string;
};

const g = (v: Record<string, string>, k: string, fallback = "(미입력)") =>
  (v[k] && v[k].trim()) || fallback;

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: "local",
    title: "용인 지역 정보형 글",
    desc: "맛집·데이트코스·정책·부동산 등 경험/정보 공유형 글 초안",
    fields: [
      { key: "topic", label: "장소 / 주제", placeholder: "예: 용인 OO카페", type: "text" },
      {
        key: "category",
        label: "카테고리",
        placeholder: "",
        type: "select",
        options: ["여행·데이트코스", "맛집·카페", "부동산", "정책"],
      },
      {
        key: "memo",
        label: "방문 경험 메모",
        placeholder: "직접 겪은 것 위주로, 사진 찍은 순서대로 자유롭게",
        type: "textarea",
      },
      { key: "keyword", label: "강조 키워드", placeholder: "예: 용인 데이트코스, 용인 반려동물동반", type: "text" },
    ],
    build: (v) =>
      `너는 용인 지역 블로거 활동을 돕는 콘텐츠 어시스턴트야. 아래 정보로 네이버 블로그 초안을 작성해줘.

[입력]
- 장소/주제: ${g(v, "topic")}
- 카테고리: ${g(v, "category")}
- 방문 경험 메모: ${g(v, "memo")}
- 강조하고 싶은 키워드: ${g(v, "keyword")}
- (선택) 직접 찍은 사진: 메시지에 첨부해서 함께 보내기

[출력 형식]
1. 제목 — SEO 키워드를 자연스럽게 포함, 클릭 유도형 아닌 정보형으로
2. 도입부 (2~3문장) — 방문 계기나 공감 포인트로 시작, 과장·자극형 표현 금지
3. 본문 — 소제목 2~4개로 구간 나누기, 각 구간에 [사진 삽입] 표시 넣기, 직접 경험한 사실 위주로 구체적으로
4. 마무리 (2~3문장) — 요약 + 다음 방문 의사나 추천 대상 언급
5. 해시태그 10개 내외 — 지역명+카테고리 조합 우선 (예: #용인맛집 #용인OO동)

[톤 원칙]
- "무조건", "꿀팁", "안 가면 후회" 같은 자극형 카피 금지
- 있는 그대로의 경험, 정직한 톤 유지
- 정답 제시형("이렇게 해야 함")보다 경험 공유형으로
- 사실이 아닌 디테일(가격, 영업시간 등)은 지어내지 말 것`,
  },
  {
    id: "monetize",
    title: "수익화 중심 글 (제품/제휴)",
    desc: "쇼핑커넥트·쿠팡파트너스·세시간전 제휴 상품 리뷰형 글 초안",
    fields: [
      { key: "topic", label: "주제 / 제품명", placeholder: "예: OO 요가매트", type: "text" },
      {
        key: "category",
        label: "카테고리",
        placeholder: "",
        type: "select",
        options: ["운동용품", "데이트·여행", "일상·결혼생활", "요리·인테리어", "용인정보", "주식매매일지"],
      },
      {
        key: "monetize",
        label: "수익화 방식",
        placeholder: "",
        type: "select",
        options: ["쇼핑커넥트(브랜드커넥트)", "쿠팡파트너스", "세시간전 제휴", "애드포스트만", "없음"],
      },
      { key: "memo", label: "직접 경험 메모", placeholder: "실제 써본 느낌, 장단점, 사용 상황", type: "textarea" },
      { key: "keyword", label: "강조 키워드", placeholder: "예: 초보자용 요가매트 추천", type: "text" },
    ],
    build: (v) =>
      `너는 수익화 중심 블로그 운영을 돕는 콘텐츠 어시스턴트야. 아래 정보로 네이버 블로그 초안을 작성해줘.

[입력]
- 주제/제품명: ${g(v, "topic")}
- 카테고리: ${g(v, "category")}
- 수익화 방식: ${g(v, "monetize")}
- 직접 경험 메모: ${g(v, "memo")}
- 강조 키워드: ${g(v, "keyword")}
- (선택) 직접 찍은 사진: 메시지에 첨부해서 함께 보내기

[출력 형식]
1. 제목 — 키워드 자연스럽게 포함
2. 도입부 (2~3문장) — 왜 이 제품/주제를 다루게 됐는지
3. 본문 — 소제목 2~4개, 각 구간에 [사진 삽입] 표시, 실사용 경험 위주로 구체적으로
4. 마무리 — 요약 + 추천 대상
5. 제휴 고지 문구 — 수익화 방식이 제휴(쇼핑커넥트/쿠팡파트너스/세시간전)인 경우, 본문 눈에 잘 띄는 위치(도입부 근처 권장)에 아래 취지의 문구를 반드시 포함
   "이 포스팅은 파트너스 활동을 통해 일정 수수료를 제공받을 수 있습니다."
   ※ 정확한 필수 문구는 각 플랫폼 공지사항의 최신 안내를 다시 확인할 것
6. 해시태그 10개 내외

[톤 원칙]
- 써보지 않은 제품을 "강추"로 포장하지 않기
- 장점과 함께 아쉬운 점도 최소 1개는 솔직하게 언급
- 하루에 제휴 콘텐츠만 여러 개 몰아 올리지 않기 (네이버 신뢰도 관리)
- 사실이 아닌 디테일(가격, 스펙 등)은 지어내지 말 것`,
  },
];
