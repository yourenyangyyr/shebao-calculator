import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    console.log('Fetching results from Supabase...')
    const { data: results, error } = await supabase
      .from('results')
      .select('*')
      .order('id', { ascending: true })

    console.log('Supabase response:', { results, error })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: error.message, details: error }, { status: 500 })
    }

    const resultCount = results?.length || 0
    console.log(`Returning ${resultCount} results`)

    return NextResponse.json({ results: results || [], count: resultCount })
  } catch (error) {
    console.error('Fetch error:', error)
    return NextResponse.json(
      { error: '获取数据失败，请稍后重试', details: String(error) },
      { status: 500 }
    )
  }
}
