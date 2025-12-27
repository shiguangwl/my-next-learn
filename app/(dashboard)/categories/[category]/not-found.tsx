/**
 * 分类不存在页面 (Category Not Found) - React Server Component
 *
 * 当用户访问无效的分类路由时显示此页面。
 * 例如：/categories/invalid-category
 *
 * Next.js not-found 特性：
 * =======================
 * 1. 当页面组件调用 notFound() 函数时，自动渲染此组件
 * 2. 返回 404 HTTP 状态码
 * 3. 提供友好的用户体验，引导用户返回有效页面
 */

import Link from 'next/link';
import { CATEGORY_CONFIG, CATEGORY_LIST } from '@/lib/constants';

/**
 * 分类不存在页面组件
 *
 * 功能：
 * 1. 显示友好的 404 提示
 * 2. 列出所有有效的分类供用户选择
 * 3. 提供返回待办列表的链接
 */
export default function CategoryNotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {/* 404 图标 */}
      <div className="mb-4 text-6xl">🔍</div>

      {/* 主提示文字 */}
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        分类不存在
      </h2>

      {/* 说明文字 */}
      <p className="mb-6 text-gray-500">
        您访问的分类不存在，请选择以下有效分类：
      </p>

      {/* 有效分类列表 */}
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {CATEGORY_LIST.map((category) => {
          const config = CATEGORY_CONFIG[category];
          return (
            <Link
              key={category}
              href={`/categories/${category}`}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${config.bgColor} ${config.textColor} hover:opacity-80`}
            >
              <span
                className={`inline-block h-2 w-2 rounded-full ${config.bgColor.replace('100', '500')}`}
              />
              {config.label}
            </Link>
          );
        })}
      </div>

      {/* 返回链接 */}
      <Link
        href="/todos"
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
      >
        <span>←</span>
        <span>返回待办列表</span>
      </Link>
    </div>
  );
}
