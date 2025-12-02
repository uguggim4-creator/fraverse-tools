# Fraverse Tools

도구 모음 서브도메인 프로젝트 (tools.fraverse.ai)

## 개요

이 프로젝트는 메인 fraverse.ai 도메인과 인증을 공유하면서 독립적으로 개발되는 도구 모음 애플리케이션입니다.

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **인증**: Supabase Auth (메인 도메인과 공유)
- **데이터베이스**: PostgreSQL with Prisma ORM
- **배포**: Vercel

## 시작하기

### 1. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 값들을 설정하세요:

```env
# Supabase Configuration (메인 fraverse.ai와 동일한 값 사용)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Database URL for Prisma
DATABASE_URL="your_database_url_here"
DIRECT_URL="your_direct_database_url_here"

# App Configuration
NEXT_PUBLIC_APP_URL=https://tools.fraverse.ai
NEXT_PUBLIC_MAIN_APP_URL=https://fraverse.ai
```

### 2. 의존성 설치

```bash
npm install
```

### 3. Prisma 설정

```bash
npx prisma generate
npx prisma db push
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

## 인증 공유 설정

메인 도메인(fraverse.ai)과 서브도메인(tools.fraverse.ai)에서 인증을 공유하려면:

1. **Supabase 프로젝트 설정**에서 동일한 Supabase 프로젝트를 사용
2. **Cookie 도메인 설정**: `.fraverse.ai`로 설정하여 모든 서브도메인에서 쿠키 공유
3. **CORS 설정**: Supabase에서 두 도메인 모두 허용

## 프로젝트 구조

```
fraverse_tools/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 페이지
│   └── auth/              # 인증 관련 라우트
├── lib/
│   ├── supabase/          # Supabase 클라이언트
│   │   ├── client.ts      # 브라우저 클라이언트
│   │   ├── server.ts      # 서버 클라이언트
│   │   └── middleware.ts  # 미들웨어 헬퍼
│   └── prisma.ts          # Prisma 클라이언트
├── prisma/
│   └── schema.prisma      # 데이터베이스 스키마
├── middleware.ts          # Next.js 미들웨어
└── .env.local            # 환경 변수 (gitignore됨)
```

## Vercel 배포

### 환경 변수 설정

Vercel 프로젝트 설정에서 다음 환경 변수들을 추가하세요:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `DIRECT_URL`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_MAIN_APP_URL`

### 도메인 설정

1. Vercel 프로젝트 설정에서 `tools.fraverse.ai` 도메인 추가
2. DNS에 CNAME 레코드 추가: `tools` → `cname.vercel-dns.com`
3. SSL 인증서가 자동으로 발급됩니다

## 개발 팁

- **핫 리로드**: 파일 저장 시 자동으로 변경사항이 반영됩니다
- **타입 체크**: `npm run build`로 빌드 전 타입 에러 확인
- **Prisma Studio**: `npx prisma studio`로 데이터베이스 GUI 접근

## 메인 사이트와의 통합

메인 fraverse.ai 사이트에 도구 탭을 추가하려면:

```tsx
<Link href="https://tools.fraverse.ai">
  도구
</Link>
```

사용자가 이미 fraverse.ai에 로그인되어 있다면, tools.fraverse.ai에서도 자동으로 로그인 상태가 유지됩니다.

## 라이선스

Private
