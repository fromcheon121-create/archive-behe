# ARCHIVE BEHE — Portfolio, Devlog & App Store Support

Astro + TypeScript + Supabase(Auth, Database, Storage) 기반의 정적 배포 호환 포트폴리오 아카이브·개발일지·App Store 지원 사이트입니다.

## 주요 기능
1. **공개 읽기 전용 카탈로그 (`/`, `/devlog`, `/portfolio/[slug]`, `/devlog/[slug]`)**
   - Supabase `posts` 테이블에서 클라이언트 fetch로 데이터를 불러옵니다(정적 호스팅 호환).
   - `ALL` 및 `● APP`, `● GAME`, `● WEB`, `● BOOK`, `● PRODUCT` 카테고리 필터와 우측 실시간 프리뷰를 제공합니다.
2. **관리자 전용 작성/수정/삭제 (`/edit`, `/admin`)**
   - Supabase Auth 이메일/비밀번호 로그인(회원가입 없음).
   - 새 글 작성, 기존 글 수정/삭제, 마크다운 실시간 미리보기 지원.
   - 파일 선택, 클립보드 붙여넣기(`Ctrl/Cmd+V`), 드래그앤드롭으로 `archive-media` Storage 버킷에 이미지 자동 업로드.
3. **고정 정적 페이지 (`/support`, `/privacy`)**
   - 로그인 및 외부 호출 없이 누구나 빠르게 열람할 수 있습니다.

## 환경변수 설정
`.env.example`을 참고해 `.env` 파일을 설정하세요.

```env
PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
```

## Supabase 테이블 및 버킷 설정
[supabase/schema.sql](./supabase/schema.sql)을 Supabase Dashboard > SQL Editor에서 실행하면 `posts` 테이블, 읽기 전용 / 인증 쓰기 RLS 정책, 그리고 `archive-media` Storage 버킷이 한 번에 구성됩니다.

## 실행 명령
```bash
npm install
npm run dev      # 로컬 개발 서버
npm run check    # TypeScript / Astro 타입 검사
npm run build    # 정적 빌드 (dist/)
npm run preview  # 빌드 결과 미리보기
```
