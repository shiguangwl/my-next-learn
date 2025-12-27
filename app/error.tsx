'use client';

/**
 * 全局错误边界组件 (Global Error Boundary)
 * 
 * Next.js App Router 的错误处理机制：
 * 1. error.tsx 必须是 Client Component（使用 'use client'）
 * 2. 它会自动包裹在 React Error Boundary 中
 * 3. 当子组件抛出错误时，会渲染此组件而不是崩溃
 * 4. 可以在任意路由段放置 error.tsx，实现分层错误处理
 * 
 * 本文件位于 app/ 根目录，捕获所有未被子级 error.tsx 处理的错误。
 * 
 * Props 说明：
 * - error: 捕获到的错误对象，包含 message 和可选的 digest（服务端错误标识）
 * - reset: 重置函数，调用后会尝试重新渲染错误边界内的内容
 * 
 * _Requirements: 8.1_
 */

import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  // 记录错误日志（生产环境可接入监控服务）
  useEffect(() => {
    console.error('应用错误:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      {/* 错误图标 */}
      <div className="text-6xl mb-4">⚠️</div>
      
      {/* 错误标题 */}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        出错了！
      </h2>
      
      {/* 错误描述 */}
      <p className="text-gray-600 text-center mb-2 max-w-md">
        抱歉，应用遇到了一些问题。请尝试刷新页面或稍后再试。
      </p>
      
      {/* 错误详情（开发环境显示） */}
      {process.env.NODE_ENV === 'development' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 max-w-lg w-full">
          <p className="text-sm font-mono text-red-800 break-all">
            {error.message}
          </p>
          {error.digest && (
            <p className="text-xs text-red-600 mt-2">
              错误标识: {error.digest}
            </p>
          )}
        </div>
      )}
      
      {/* 操作按钮 */}
      <div className="flex gap-4">
        {/* 重试按钮 */}
        <button
          onClick={reset}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          重试
        </button>
        
        {/* 返回首页按钮 */}
        <a
          href="/dashboard"
          className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          返回首页
        </a>
      </div>
      
      {/* 帮助提示 */}
      <p className="text-sm text-gray-500 mt-8">
        如果问题持续存在，请联系技术支持。
      </p>
    </div>
  );
}
