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
    const citiesData = data.map((row: any) => ({
      city_name: row.city_name || row['城市名'] || '佛山',
      year: String(row.year || row['年份'] || new Date().getFullYear()),
      base_min: Number(row.base_min || row['基数下限'] || 0),
      base_max: Number(row.base_max || row['基数上限'] || 0),
      rate: Number(row.rate || row['缴纳比例'] || 0.15),
    }))

    const { error } = await supabase.from('cities').insert(citiesData)

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      message: `成功上传 ${citiesData.length} 条城市标准数据`
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: '文件解析失败，请检查文件格式' },
      { status: 500 }
    )
  }
}
