-- ============================================
-- 修复 results 表的 RLS 策略
-- ============================================

-- 先删除已存在的策略
DROP POLICY IF EXISTS "Enable read access for all users on results" ON results;
DROP POLICY IF EXISTS "Enable insert access for all users on results" ON results;

-- 重新创建允许所有操作的策略
CREATE POLICY "Allow all access to results" ON results
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- 验证策略是否创建成功
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'results';
