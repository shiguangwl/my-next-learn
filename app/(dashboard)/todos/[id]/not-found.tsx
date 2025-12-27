/**
 * 待办详情页 - 404 Not Found 页面
 * 
 * 当访问不存在的待办事项 ID 时显示此页面。
 * 
 * Next.js App Router 的 not-found.tsx 特性：
 * 1. 当调用 notFound() 函数时，会渲染最近的 not-found.tsx
 * 2. 可以在任意路由段放置 not-found.tsx，实现分层的 404 处理
 * 3. 本文件位于 [id] 目录下，只处理待办详情页的 404
 * 
 * _Requirements: 10.6_
 */

import Link from 'next/link';

/**
 * 待办事项不存在时的友好提示页面
 * 
 * 提供：
 * 1. 清晰的错误说明
 * 2. 返回列表的导航链接
 * 3. 视觉上友好的设计
 */
export default function TodoNotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {/* 404 图标 */}
      <div className="text-6xl mb-4">📋</div>
      
      {/* 错误标题 */}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        待办事项不存在
      </h2>
      
      {/* 错误描述 */}
      <p className="text-gray-600 text-center mb-6 max-w-md">
        您访问的待办事项可能已被删除，或者链接地址有误。
        请检查链接是否正确，或返回列表查看其他待办事项。
      </p>
      
      {/* 操作按钮 */}
      <div className="flex gap-4">
        {/* 返回列表链接 */}
        <Link
          href="/todos"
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          返回待办列表
        </Link>
        
        {/* 返回仪表盘链接 */}
        <Link
          href="/dashboard"
          className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
        >
          返回仪表盘
        </Link>
      </div>
    </div>
  );
}
