# 끼리 블로그 OS 🗂️

> **용인 사는 끼리씨의 「용인 수집.zip」** 블로그 콘텐츠 생성 & 수익화 대시보드
> 글감 관리 · 초안 프롬프트 · 수익 트래킹 · 용인 링크 허브 · 실시간 시세를 한 화면에서.

네이버 블로그 [끼리씨의 용인수집](https://blog.naver.com/draphant) 운영을 돕는 개인용 OS입니다.
Next.js로 만들었고 Vercel에 배포합니다. **API 키·데이터베이스 설정이 필요 없습니다.**

---

## 무엇을 할 수 있나요

| 탭 | 기능 |
|---|---|
| 🏠 **홈** | 오늘 할 일 체크리스트, 성장 로드맵 |
| 📝 **콘텐츠 파이프라인** | 글감(아이디어→취재→초안→발행) 관리, CSV 내보내기 |
| ✨ **프롬프트 스튜디오** | 칸만 채우면 완성 프롬프트 생성 → 복사해서 Claude/ChatGPT에 붙여넣기 |
| 💰 **수익** | 채널별(애드포스트·브랜드커넥트·세시간전·쿠팡·협찬) 월 수익 기록, 수익화 채널 현황 |
| 📊 **성과·트래픽** | 주간 방문자·이웃수 추이 그래프, 통계·키워드 도구 바로가기 |
| 🔗 **링크 허브** | 용인 소스 · 수익화 · SEO 도구 · 부동산 · 30대 삶의질 커뮤니티 |

상단에는 항상 **실시간 시세**(코스피·코스닥·나스닥·원달러·금)와 **빠른 접근** 링크가 보입니다.

---

## 🚀 Vercel 배포 (가장 쉬운 방법)

1. 이 폴더를 GitHub 저장소 [`Draphant/draphant_blog`](https://github.com/Draphant/draphant_blog)에 푸시합니다. (아래 "Git 사용법" 참고)
2. [vercel.com](https://vercel.com) 로그인 → **Add New… → Project**
3. GitHub의 `draphant_blog` 저장소를 **Import**
4. 별도 설정 없이 **Deploy** 클릭 (Next.js 자동 감지, 환경변수 불필요)
5. 몇 분 뒤 `https://xxxx.vercel.app` 주소가 생기고, 이후 `git push`할 때마다 자동 재배포됩니다.

---

## 💻 내 컴퓨터에서 실행 (선택)

```bash
npm install      # 최초 1회
npm run dev      # http://localhost:3000 에서 확인
```

프로덕션 빌드 확인: `npm run build && npm start`

---

## 🔧 내용 수정하기 (개발 몰라도 OK)

- **링크 추가/수정** → [`lib/links.ts`](lib/links.ts) 의 `QUICK_LINKS`, `LINK_GROUPS` 에서 `name`/`url`만 바꾸면 됩니다.
- **프롬프트 템플릿** → [`lib/prompts.ts`](lib/prompts.ts)
- **색상·디자인 톤** → [`app/globals.css`](app/globals.css) 상단의 `@theme` 색상값
- **초기 예시 데이터** → [`lib/seed.ts`](lib/seed.ts)

수정 후 저장 → `git add . && git commit -m "수정" && git push` 하면 Vercel에 자동 반영됩니다.

---

## 💾 데이터는 어디에 저장되나요

콘텐츠 파이프라인 / 수익 / 성과 / 할 일 데이터는 **접속한 브라우저(localStorage)** 에 저장됩니다.

- 설정이 전혀 필요 없고 바로 쓸 수 있습니다.
- 단, **기기·브라우저가 바뀌면 데이터가 공유되지 않습니다.** 각 트래커의 **CSV 내보내기**로 백업하세요.
- 여러 기기에서 동기화하고 싶으면 나중에 Google Sheets/Notion 연동을 추가할 수 있습니다.

## 📈 시세 데이터

`/api/finance` 서버리스 함수가 **네이버 금융** 데이터를 대신 받아와 전달합니다(60초 캐시).
투자 참고용이며 실제 매매의 근거가 될 수 없습니다.

## 📁 기존 자료

이전에 쓰던 CSV/프롬프트 원본은 [`docs/legacy/`](docs/legacy/) 에 그대로 보존되어 있습니다.

---

## 🛠 기술 스택

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Vercel
