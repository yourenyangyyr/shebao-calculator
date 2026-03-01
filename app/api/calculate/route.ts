import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    // 1. 获取城市标准数据（佛山），获取最新的一条记录
    const { data: citiesData, error: citiesError } = await supabase
      .from('cities')
      .select('*')
      .eq('city_name', '佛山')
      .order('id', { ascending: false })
      .limit(1)
      .single()

    if (citiesError || !citiesData) {
      console.error('Cities error:', citiesError)
      return NextResponse.json(
        { error: '未找到佛山城市标准数据，请先上传城市标准数据' },
        { status: 404 }
      )
    }

    const { base_min, base_max, rate } = citiesData

    // 2. 获取所有工资数据
    const { data: salariesData, error: salariesError } = await supabase
      .from('salaries')
      .select('*')

    if (salariesError) {
      return NextResponse.json(
        { error: '获取工资数据失败' },
        { status: 500 }
      )
    }

    if (!salariesData || salariesData.length === 0) {
      return NextResponse.json(
        { error: '暂无工资数据' },
        { status: 404 }
      )
    }

    // 3. 按员工分组计算平均工资
    const employeeMap = new Map<string, number[]>()

    salariesData.forEach((salary) => {
      const name = salary.employee_name
      if (!employeeMap.has(name)) {
        employeeMap.set(name, [])
      }
      employeeMap.get(name)!.push(salary.salary_amount)
    })

    // 4. 计算每位员工的结果
    const results = Array.from(employeeMap.entries()).map(
      ([employeeName, salaries]) => {
        // 计算平均工资
        const avgSalary =
          salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length

        // 确定缴费基数
        let contributionBase = avgSalary
        if (avgSalary < base_min) {
          contributionBase = base_min
        } else if (avgSalary > base_max) {
          contributionBase = base_max
        }

        // 计算公司缴纳金额
        const companyFee = contributionBase * rate

        return {
          employee_name: employeeName,
          avg_salary: avgSalary,
          contribution_base: contributionBase,
          company_fee: companyFee,
        }
      }
    )

    // 5. 插入 results 表（追加模式）
    const { error: insertError } = await supabase.from('results').insert(results)

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json(
        { error: '保存计算结果失败' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: `成功计算并保存 ${results.length} 条结果`
    })
  } catch (error) {
    console.error('Calculate error:', error)
    return NextResponse.json(
      { error: '计算失败，请稍后重试' },
      { status: 500 }
    )
  }
}
