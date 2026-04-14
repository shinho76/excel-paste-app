# 📋 Excel → DB 웹서비스

엑셀에서 Ctrl+C 복사 → 웹에서 Ctrl+V 붙여넣기 → DB 저장

---

## 🚀 시작하기

### 1단계: Supabase 테이블 생성

1. [Supabase Dashboard](https://supabase.com) 로그인
2. 프로젝트 선택 → **SQL Editor** 클릭
3. `supabase_setup.sql` 파일 내용 복사 후 실행

### 2단계: 환경변수 설정

```bash
cp .env.example .env
```

`.env` 파일을 열고 아래 값 입력:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

**Supabase 키 찾는 법:**
- Dashboard → Settings → API
- `Project URL` → SUPABASE_URL
- `service_role` (secret) → SUPABASE_SERVICE_KEY

### 3단계: 서버 실행

```bash
npm install
node server.js
```

### 4단계: 브라우저 접속

```
http://localhost:3000
```

---

## 📖 사용법

1. 엑셀에서 헤더 포함 데이터 영역 선택 → **Ctrl+C**
2. 웹 페이지의 붙여넣기 영역 클릭
3. **Ctrl+V** → 미리보기 자동 생성
4. 데이터 이름 입력 (선택)
5. **💾 DB에 저장** 버튼 클릭
6. **데이터 조회** 탭에서 저장된 목록 확인

---

## 📁 파일 구조

```
excel-paste-app/
├── server.js            ← Express 서버 (API)
├── public/
│   └── index.html       ← 프론트엔드 UI
├── supabase_setup.sql   ← Supabase 테이블 생성 SQL
├── .env                 ← 환경변수 (직접 생성)
├── .env.example         ← 환경변수 예시
└── package.json
```

---

## 🔌 API 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|------|
| POST | `/api/save` | 데이터 저장 |
| GET | `/api/uploads` | 목록 조회 |
| GET | `/api/uploads/:id` | 상세 조회 |
| DELETE | `/api/uploads/:id` | 삭제 |
