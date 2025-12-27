/**
 * Dashboard 布局组件 (Dashboard Layout) - React Server Component
 *
 * 这是一个嵌套布局，为 (dashboard) Route Group 下的所有页面提供共享的侧边栏布局。
 *
 * Route Group 说明：
 * ==================
 * (dashboard) 使用括号包裹，表示这是一个 Route Group。
 * Route Group 的特点：
 * 1. 不影响 URL 路径：/dashboard 而非 /(dashboard)/dashboard
 * 2. 用于组织相关页面：共享布局、加载状态、错误处理
 * 3. 可以有自己的 layout.tsx：为组内页面提供共享 UI
 *
 * 嵌套布局工作原理：
 * ==================
 * 1. 根布局 (app/layout.tsx) 包裹整个应用
 * 2. Dashboard 布局 (app/(dashboard)/layout.tsx) 包裹 dashboard 区域
 * 3. 页面内容作为 children 传入
 *
 * 布局组合示例：
 * 访问 /dashboard 时的组件树：
 * <RootLayout>
 *   <DashboardLayout>
 *     <DashboardPage />
 *   </DashboardLayout>
 * </RootLayout>
 *
 * 布局持久化：
 * ============
 * 在 dashboard 区域内导航时（如 /dashboard → /todos），
 * DashboardLayout 不会重新渲染，只有 children 会更新。
 * 这意味着侧边栏状态会被保留，提供更流畅的导航体验。
 */

import { Suspense } from 'react';
import { getStats } from '@/lib/todo-store';
import Link from 'next/link';
import { Sidebar, SidebarSkeleton } from '@/app/components/Sidebar';
import { Breadcrumb } from '@/app/components/Breadcrumb';

/**
 * 侧边栏内容包装组件 - 服务端获取统计数据
 *
 * 这是一个 Server Component，负责：
 * 1. 在服务端调用 getStats() 获取统计数据
 * 2. 将数据传递给客户端的 Sidebar 组件
 *
 * 这种模式实现了服务端数据获取与客户端交互的分离：
 * - 数据获取在服务端完成，减少客户端 JavaScript
 * - 路由高亮逻辑在客户端处理，需要访问 usePathname
 */
async function SidebarContent() {
  const stats = await getStats();
  return <Sidebar stats={stats} />;
}

/**
 * Dashboard 布局组件
 *
 * 提供带侧边栏的两栏布局：
 * - 左侧：固定宽度的侧边栏，包含导航和统计
 * - 右侧：主内容区域，显示当前页面
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* 侧边栏 */}
      <aside className="w-64 flex-shrink-0 border-r border-gray-200 bg-white p-4">
        {/* Logo/标题 */}
        <div className="mb-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <span className="text-xl font-bold text-gray-800">TODO App</span>
          </Link>
        </div>

        {/* 侧边栏内容 - 使用 Suspense 包裹异步组件 */}
        <Suspense fallback={<SidebarSkeleton />}>
          <SidebarContent />
        </Suspense>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 overflow-auto bg-gray-50 p-6">
        {/* 面包屑导航 - 显示当前页面层级 */}
        <Breadcrumb />
        {children}
      </main>
    </div>
  );
}
