# React + Next.js (App Router) 개발 가이드

React + Next.js(App Router) 기반 **프론트엔드 프로젝트의 표준 시작점(스타터)**.  
폴더 구조·스타일·API 연동·배포 방식과 컨벤션을 미리 갖춰 둬, 새 프로젝트는 이 형태를 그대로 이어서 시작한다.  
개별 프로젝트명·저장소명은 각자 정한다. (TypeScript · SCSS · npm)

## 기술 스택

| 항목         | 버전                  |
|------------|---------------------|
| Node.js    | v22.x (nvm으로 관리)    |
| Next.js    | 16.x (App Router)   |
| React      | 19.x                |
| TypeScript | 5.x                 |
| SCSS       | sass 1.x            |
| HTTP 통신    | axios 1.18.x        |
| 다국어(i18n)  | next-intl 4.x       |
| 패키지 매니저    | npm                 |

## 설치 & 실행

> Node 22.x 환경에서 실행한다. (버전 전환은 [01-setup.md](./docs/01-setup.md) 참고)

```bash
npm install     # 1. 의존성 설치
npm run dev     # 2. 개발 서버 실행
```

개발 서버가 뜨면 터미널에 접속 주소(`http://localhost:3000`)가 출력된다.  
기본 포트가 사용 중이면 Next.js가 `3001`, `3002`…로 자동 변경하니 **실제 포트는 터미널 출력에서 확인**한다.  
(고정: `npm run dev -- -p 4000`) `src/app/[locale]/page.tsx`를 수정하면 화면이 자동 갱신된다.

**주요 명령어**

```bash
npm run dev     # 개발 서버 (Turbopack, 핫리로드)
npm run build   # 프로덕션 빌드
npm run start   # 빌드 결과 실행 (build 후)
npm run lint    # ESLint 코드 검사
```

## 프로젝트 구조

```
src/
├── app/          # App Router — 라우팅·진입점·layout·metadata (URL=폴더) [현재]
├── components/   # 범용 UI 부품 (업무를 모름) — Title                   [현재]
├── features/     # 업무 단위 (화면+컴포넌트+데이터+타입) — board(샘플)   [현재]
├── lib/          # 앱 전체 공통 — 공통 axios(api.ts) + 자동 생성 API 계층(api/) [현재]
├── types/        # 전역 타입 선언 (scss 등)                            [현재]
└── styles/       # 공유 SCSS (_mixins, _functions)                     [현재]
public/           # 정적 파일 (이미지 등)                                [현재]
```

> 역할: **`app`(URL·진입점) → `features`(업무 화면) → `components`(범용 부품)** 3층 + **`lib`**(앱 공통).
> `page.tsx`는 얇게, 실제 화면은 `features`에서. 상세는 [02-directory-guide.md](./docs/02-directory-guide.md).
>
> API는 OpenAPI(Swagger)에서 **Orval로 자동 생성**하고 `features`가 감싸서 쓴다. 사용 규칙은 [05-api-guide.md](./docs/05-api-guide.md), 생성 절차는 [11-api-codegen-guide.md](./docs/11-api-codegen-guide.md).

**다국어(i18n) 사용 시**

다국어를 쓰면 위 기본 구조에 아래가 더해지고, 라우팅이 언어 세그먼트(`[locale]`) 아래로 들어간다.

```
src/
├── app/
│   └── [locale]/   # 언어 세그먼트 — 모든 화면이 이 아래로 (/ko, /en)   [현재]
├── i18n/           # 언어 설정 (routing · request · navigation)          [현재]
├── messages/       # 언어별 번역 문구 (ko.json, en.json)                 [현재]
└── proxy.ts        # 요청 URL로 언어 판별·라우팅 (Next.js 16 proxy 컨벤션) [현재]
```

> 예: `app/about/page.tsx`(`/about`) → `app/[locale]/about/page.tsx`(`/ko/about`·`/en/about`).
> 구조·규칙 상세는 [10-i18n-guide.md](./docs/10-i18n-guide.md).

## 문서

개발 문서는 [`docs/`](./docs/README.md) 폴더에 있다. 읽는 순서·작성 현황 등 전체 색인은 **[docs/README.md](./docs/README.md)** 참고.

| 순서 | 문서 |
|---|---|
| 1 | [01-setup](./docs/01-setup.md) — 환경·기술스택·버전 |
| 2 | [02-directory-guide](./docs/02-directory-guide.md) — 폴더 구조 |
| 3 | [03-style-guide](./docs/03-style-guide.md) — 스타일(SCSS·토큰) |
| 4 | [04-component-guide](./docs/04-component-guide.md) — 컴포넌트 |
| 5 | [05-api-guide](./docs/05-api-guide.md) — API·타입 |
| 6 | [06-deploy-guide](./docs/06-deploy-guide.md) — 빌드·배포 |
| + | [07-coding-convention](./docs/07-coding-convention.md) · [08-git-guide](./docs/08-git-guide.md) · [09-learn](./docs/09-learn.md)(개념·원리) · [10-i18n-guide](./docs/10-i18n-guide.md)(다국어) · [11-api-codegen-guide](./docs/11-api-codegen-guide.md)(API 자동 생성) |

> Next.js 공식 문서: <https://nextjs.org/docs>

---

_Last Updated: 2026-07-15_
