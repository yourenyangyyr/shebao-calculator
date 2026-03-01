import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import * as xlsx from 'xlsx'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: '未选择文件' }, { status: 400 })
    }

    // 解析 Excel 文件
    const arrayBuffer = await file.arrayBuffer()
    const workbook = xlsx.read(arrayBuffer, { type: 'array' })
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    const data = xlsx.utils.sheet_to_json(worksheet)

    // 转换数据格式并插入数据库
    const salariesData = data.map((row: any) => ({
      employee_id: String(row.employee_id || row['员工工号'] || ''),
      employee_name: String(row.employee_name || row['员工姓名'] || ''),
      month: String(row.month || row['月份'] || ''),
      salary_amount: Number(row.salary_amount || row['工资金额'] || 0),
    }))

    const { error } = await supabase.from('salaries').insert(salariesData)

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      message: `成功上传 ${salariesData.length} 条工资数据`
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: '文件解析失败，请检查文件格式' },
      { status: 500 }
    )
  }
}
