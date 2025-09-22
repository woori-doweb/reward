# Crypto App

React + Vite + TailwindCSS 기반의 간단한 프론트엔드 데모 애플리케이션입니다. 제공된 단일 React 코드 스니펫을 실행 가능한 프로젝트 구조로 변환했습니다.

## 기술 스택

- React 18
- Vite 5
- Tailwind CSS 3
- Lucide Icons (lucide-react)

## 폴더 구조

```
.
├── index.html
├── package.json
├── postcss.config.cjs
├── tailwind.config.js
├── vite.config.js
├── src
│   ├── main.jsx
│   ├── CryptoApp.jsx
│   └── index.css
└── README.md
```

## 설치 & 실행

Node.js (v18 이상 권장)와 npm이 설치되어 있어야 합니다.

### 1. 의존성 설치

```
npm install
```

만약 Windows PowerShell에서 `npm` 명령을 찾지 못한다면 Node.js가 PATH에 등록되어 있는지 확인하세요. (https://nodejs.org) 에서 LTS 버전 설치 후 새 터미널을 여세요.

### 2. 개발 서버 실행

```
npm run dev
```

브라우저에서 출력되는 로컬 주소(예: http://localhost:5173)를 엽니다.

### 3. 프로덕션 빌드

```
npm run build
```

생성물은 `dist/` 디렉터리에 출력됩니다.

### 4. 로컬 빌드 미리보기

```
npm run preview
```

## 주요 컴포넌트

`src/CryptoApp.jsx` 내에 모든 페이지 전환 로직이 상태(`currentPage`) 기반으로 구현되어 있습니다.

- 로그인 / 언어 선택
- 메인 대시보드 (잔액 표시)
- 출금 기록 / 충전 기록 (빈 상태 페이지 재사용)
- 수익(지난 세부 정보)
- 설정

## Tailwind IntelliSense 문제 (Unknown @tailwind at-rule)

에디터 경고일 뿐이며 빌드 시 PostCSS가 처리합니다. VSCode TailwindCSS 확장을 설치하면 해결됩니다.

## 향후 개선 아이디어

- React Router 도입으로 상태 기반 페이지 전환 개선
- 다국어(i18n) 라이브러리 적용 (react-i18next 등)
- 실제 API 연동 및 글로벌 상태 (React Query, Zustand)
- 컴포넌트 분리 및 테스트 코드 추가

## 라이선스

이 데모는 자유롭게 수정/확장 가능합니다.
