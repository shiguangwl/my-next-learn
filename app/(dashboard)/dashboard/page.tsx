/**
 * 仪表盘页面 (Dashboard Page) - React Server Component
 *
 * 这是统计仪表盘的主页面，展示待办事项的整体统计信息。
 *
 * 路由说明：
 * =========
 * 文件路径：app/(dashboard)/dashboard/page.tsx
 * 访问 URL：/dashboard
 *
 * 注意 (dashboard) 是 Route Group，不会出现在 URL 中。
 * 所以实际路径是 /dashboard 而非 /(dashboard)/dashboard。
 *
 * Server Component 数据获取：
 * =========================
 * 作为 RSC，可以直接使用 async/await 获取数据。
 * 统计数据在服务端计算，减少客户端 JavaScript 负担。
 *
 * _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5_
 */

import { getStats } from '@/lib/todo-store';
import { CATEGORY_CONFIG, PRIORITY_CONFIG } from '@/lib/constants';
import { StatsCard } from '@/app/components/StatsCard';
import type { Category, Priority } from '@/types/todo';
import Link from 'next/link';

/**
 * 仪表盘页面组件
 *
 * 展示内容：
 * 1. 总览统计卡片（总任务、已完成、待完成、完成率）
 * 2. 按分类的任务分布
 * 3. 按优先级的任务分布
 * 4. 快捷操作入口
 */
export default async function DashboardPage() {
  // 服务端获取统计数据（RSC 特性：直接 async/await）
  const stats = await getStats();

  // 计算完成率（避免除零错误）
  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">📊 仪表盘</h1>
        <p className="mt-1 text-gray-500">查看待办事项的整体统计信息</p>
      </div>

      {/* 总览统计卡片 - 使用 StatsCard 组件 */}
      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="sr-only">总览统计</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="总任务数"
            value={stats.total}
            icon="📋"
            colorTheme="default"
          />
          <StatsCard
            title="已完成"
            value={stats.completed}
            icon="✅"
            colorTheme="success"
          />
          <StatsCard
            title="待完成"
            value={stats.pending}
            icon="⏳"
            colorTheme="warning"
          />
          <StatsCard
            title="完成率"
            value={completionRate}
            icon="📈"
            colorTheme="info"
            subtitle={`${stats.completed} / ${stats.total} 已完成`}
            percentage={completionRate}
            showProgress
          />
        </div>
      </section>

      {/* 分类分布 */}
      <section aria-labelledby="category-heading" className="rounded-xl bg-white p-6 shadow-sm">
        <h2 id="category-heading" className="mb-4 text-lg font-semibold text-gray-900">
          按分类分布
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(Object.keys(stats.byCategory) as Category[]).map((category) => {
            const config = CATEGORY_CONFIG[category];
            const count = stats.byCategory[category];
            const percentage = stats.total > 0
              ? Math.round((count / stats.total) * 100)
              : 0;

            return (
              <Link
                key={category}
                href={`/categories/${category}`}
                className={`block rounded-lg ${config.bgColor} p-4 transition-transform hover:scale-105`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block h-3 w-3 rounded-full ${config.bgColor.replace('100', '500')}`}
                    aria-hidden="true"
                  />
                  <span className={`font-medium ${config.textColor}`}>
                    {config.label}
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-sm text-gray-500">{percentage}%</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 优先级分布 */}
      <section aria-labelledby="priority-heading" className="rounded-xl bg-white p-6 shadow-sm">
        <h2 id="priority-heading" className="mb-4 text-lg font-semibold text-gray-900">
          按优先级分布
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {(Object.keys(stats.byPriority) as Priority[]).map((priority) => {
            const config = PRIORITY_CONFIG[priority];
            const count = stats.byPriority[priority];
            const percentage = stats.total > 0
              ? Math.round((count / stats.total) * 100)
              : 0;

            return (
              <div
                key={priority}
                className={`rounded-lg ${config.bgColor} p-4`}
              >
                <div className="flex items-center gap-2">
                  <span aria-hidden="true">{config.icon}</span>
                  <span className={`font-medium ${config.textColor}`}>
                    {config.label}优先级
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-sm text-gray-500">{percentage}%</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 快捷操作 */}
      <section aria-labelledby="actions-heading" className="rounded-xl bg-white p-6 shadow-sm">
        <h2 id="actions-heading" className="mb-4 text-lg font-semibold text-gray-900">
          快捷操作
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/todos"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
          >
            <span aria-hidden="true">📝</span>
            <span>查看所有待办</span>
          </Link>
          {stats.pending > 0 && (
            <Link
              href="/categories/work"
              className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-200"
            >
              <span aria-hidden="true">💼</span>
              <span>工作任务 ({stats.byCategory.work})</span>
            </Link>
          )}
          {stats.byPriority.high > 0 && (
            <Link
              href="/todos"
              className="inline-flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-red-700 transition-colors hover:bg-red-200"
            >
              <span aria-hidden="true">🔴</span>
              <span>高优先级 ({stats.byPriority.high})</span>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
