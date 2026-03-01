'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function UploadPage() {
  const [loading, setLoading] = useState<'cities' | 'salaries' | 'calculate' | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleUpload = async (type: 'cities' | 'salaries', file: File) => {
    if (!file) {
      setMessage({ type: 'error', text: '请选择文件' })
      return
    }

    setLoading(type)
    setMessage(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`/api/upload/${type}`, {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: result.message || '上传成功' })
      } else {
        setMessage({ type: 'error', text: result.error || '上传失败' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: '上传失败，请稍后重试' })
    } finally {
      setLoading(null)
    }
  }

  const handleCalculate = async () => {
    setLoading('calculate')
    setMessage(null)

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
      })

      const result = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: result.message || '计算完成' })
      } else {
        setMessage({ type: 'error', text: result.error || '计算失败' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: '计算失败，请稍后重试' })
    } finally {
      setLoading(null)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* 返回链接 */}
          <Link
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-gray-800 mb-8 transition-colors"
          >
            <svg
              className="h-5 w-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            返回首页
          </Link>

          <h1 className="text-3xl font-bold text-gray-800 mb-8">数据上传与操作</h1>

          {/* 消息提示 */}
          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === 'success'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : 'bg-red-100 text-red-800 border border-red-300'
              }`}
            >
              {message.text}
            </div>
          )}

          {/* 城市标准数据上传 */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              上传城市标准数据
            </h2>
            <p className="text-gray-600 mb-4 text-sm">
              上传包含城市社保标准数据的 Excel 文件（cities 表）
            </p>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleUpload('cities', file)
              }}
              disabled={loading !== null}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:bg-blue-600 file:text-white
                file:cursor-pointer
                hover:file:bg-blue-700
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            />
            {loading === 'cities' && (
              <div className="mt-4 flex items-center text-blue-600">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                上传中...
              </div>
            )}
          </div>

          {/* 员工工资数据上传 */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              上传员工工资数据
            </h2>
            <p className="text-gray-600 mb-4 text-sm">
              上传包含员工工资数据的 Excel 文件（salaries 表）
            </p>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleUpload('salaries', file)
              }}
              disabled={loading !== null}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:bg-blue-600 file:text-white
                file:cursor-pointer
                hover:file:bg-blue-700
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            />
            {loading === 'salaries' && (
              <div className="mt-4 flex items-center text-blue-600">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                上传中...
              </div>
            )}
          </div>

          {/* 执行计算按钮 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              执行计算
            </h2>
            <p className="text-gray-600 mb-4 text-sm">
              点击按钮执行社保公积金费用计算
            </p>
            <button
              onClick={handleCalculate}
              disabled={loading !== null}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg
                disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading === 'calculate' ? '计算中...' : '执行计算并存储结果'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
