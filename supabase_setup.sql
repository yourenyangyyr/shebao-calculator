-- ============================================
-- 五险一金计算器 - Supabase 数据库初始化脚本
-- ============================================

-- 创建 cities 表（城市标准表）
CREATE TABLE IF NOT EXISTS cities (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_name TEXT NOT NULL,
  year TEXT NOT NULL,
  base_min INT NOT NULL,
  base_max INT NOT NULL,
  rate FLOAT NOT NULL
);

-- 创建 salaries 表（员工工资表）
CREATE TABLE IF NOT EXISTS salaries (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  employee_id TEXT NOT NULL,
  employee_name TEXT NOT NULL,
  month TEXT NOT NULL,
  salary_amount INT NOT NULL
);

-- 创建 results 表（计算结果表）
CREATE TABLE IF NOT EXISTS results (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  employee_name TEXT NOT NULL,
  avg_salary FLOAT NOT NULL,
  contribution_base FLOAT NOT NULL,
  company_fee FLOAT NOT NULL
);

-- ============================================
-- 配置 RLS 策略（行级安全策略）
-- ============================================

-- 启用 RLS
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE salaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;

-- cities 表权限策略
CREATE POLICY "Enable read access for all users on cities" ON cities FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users on cities" ON cities FOR INSERT WITH CHECK (true);

-- salaries 表权限策略
CREATE POLICY "Enable read access for all users on salaries" ON salaries FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users on salaries" ON salaries FOR INSERT WITH CHECK (true);

-- results 表权限策略
CREATE POLICY "Enable read access for all users on results" ON results FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users on results" ON results FOR INSERT WITH CHECK (true);

-- ============================================
-- 可选：插入示例数据（佛山 2026 年标准）
-- ============================================

-- 示例城市标准数据（佛山 2026 年）
INSERT INTO cities (city_name, year, base_min, base_max, rate)
VALUES ('佛山', '2026', 5000, 30000, 0.15)
ON CONFLICT DO NOTHING;

-- 示例员工工资数据
INSERT INTO salaries (employee_id, employee_name, month, salary_amount) VALUES
  ('E001', '张三', '202501', 12000),
  ('E001', '张三', '202502', 12500),
  ('E001', '张三', '202503', 12800),
  ('E001', '张三', '202504', 13000),
  ('E001', '张三', '202505', 13200),
  ('E001', '张三', '202506', 13500),
  ('E001', '张三', '202507', 13800),
  ('E001', '张三', '202508', 14000),
  ('E001', '张三', '202509', 14200),
  ('E001', '张三', '202510', 14500),
  ('E001', '张三', '202511', 14800),
  ('E001', '张三', '202512', 15000),
  ('E002', '李四', '202501', 4500),
  ('E002', '李四', '202502', 4600),
  ('E002', '李四', '202503', 4700),
  ('E002', '李四', '202504', 4800),
  ('E002', '李四', '202505', 4900),
  ('E002', '李四', '202506', 5000),
  ('E002', '李四', '202507', 5100),
  ('E002', '李四', '202508', 5200),
  ('E002', '李四', '202509', 5300),
  ('E002', '李四', '202510', 5400),
  ('E002', '李四', '202511', 5500),
  ('E002', '李四', '202512', 5600),
  ('E003', '王五', '202501', 28000),
  ('E003', '王五', '202502', 29000),
  ('E003', '王五', '202503', 30000),
  ('E003', '王五', '202504', 31000),
  ('E003', '王五', '202505', 32000),
  ('E003', '王五', '202506', 33000),
  ('E003', '王五', '202507', 34000),
  ('E003', '王五', '202508', 35000),
  ('E003', '王五', '202509', 36000),
  ('E003', '王五', '202510', 37000),
  ('E003', '王五', '202511', 38000),
  ('E003', '王五', '202512', 39000)
ON CONFLICT DO NOTHING;

-- ============================================
-- 执行完成
-- ============================================
-- 运行完成后，您应该看到：
-- - 3 个表：cities, salaries, results
-- - cities 表中有 1 条示例数据
-- - salaries 表中有 36 条示例数据（3 位员工每人 12 个月）
-- ============================================
