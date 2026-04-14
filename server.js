require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Supabase 클라이언트 초기화
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// ─── 저장 API ───────────────────────────────────────────────
app.post('/api/save', async (req, res) => {
  const { headers, rows, source_name } = req.body;

  if (!headers || !Array.isArray(headers) || headers.length === 0) {
    return res.status(400).json({ error: '헤더 데이터가 없습니다.' });
  }
  if (!rows || !Array.isArray(rows) || rows.length === 0) {
    return res.status(400).json({ error: '저장할 데이터가 없습니다.' });
  }

  const { data, error } = await supabase
    .from('excel_uploads')
    .insert([{
      source_name: source_name || '이름 없음',
      headers: headers,
      rows: rows,
      row_count: rows.length,
    }])
    .select();

  if (error) {
    console.error('Supabase 저장 오류:', error);
    return res.status(500).json({ error: error.message });
  }

  res.json({ success: true, id: data[0].id, row_count: rows.length });
});

// ─── 목록 조회 API ──────────────────────────────────────────
app.get('/api/uploads', async (req, res) => {
  const { data, error } = await supabase
    .from('excel_uploads')
    .select('id, source_name, headers, row_count, created_at')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// ─── 단건 상세 조회 API ─────────────────────────────────────
app.get('/api/uploads/:id', async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('excel_uploads')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: '데이터를 찾을 수 없습니다.' });

  res.json(data);
});

// ─── 삭제 API ───────────────────────────────────────────────
app.delete('/api/uploads/:id', async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from('excel_uploads')
    .delete()
    .eq('id', id);

  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ 서버 실행 중: http://localhost:${PORT}`);
});

module.exports = app;
