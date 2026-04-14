-- ============================================
-- Supabase SQL 설정 파일
-- Supabase Dashboard > SQL Editor 에서 실행
-- ============================================

-- 1. 테이블 생성
create table if not exists public.excel_uploads (
  id          uuid        default gen_random_uuid() primary key,
  source_name text        not null default '이름 없음',
  headers     text[]      not null,
  rows        jsonb[]     not null,
  row_count   int         not null default 0,
  created_at  timestamptz default now()
);

-- 2. 인덱스 (최신순 조회 최적화)
create index if not exists idx_excel_uploads_created_at
  on public.excel_uploads (created_at desc);

-- 3. RLS 비활성화 (서버 사이드 Service Key 사용 시)
--    서비스 키를 사용하므로 RLS 없이도 안전합니다.
alter table public.excel_uploads disable row level security;

-- ✅ 완료! 이 SQL 실행 후 서버를 시작하세요.
