"use client";

/**
 * 侧边栏导航组件 (Sidebar) - Client Component
 *
 * 使用 'use client' 指令标记为客户端组件，因为需要使用：
 * - usePathname: 获取当前路由路径，用于高亮当前活动路由
 *
 * 功能说明：
 * 1. 显示主导航链接（仪表盘、所有待办）
 * 2. 显示分类列表及各分类的待办数量
 * 3. 根据当前路由高亮对应的导航项
 * 4. 显示统计摘要（总任务、已完成、待完成）
 *
 * Next.js 路由特性：
 * - Link 组件实现客户端导航，无需页面刷新
 * - usePathname 返回当前 URL 路径，用于判断活动状态
 *
 * 技术栈特性：
 * - cn() 函数：智能合并 className，解决 Tailwind 类名冲突
 * - lucide-react：现代化的图标库
 */

import { CATEGORY_CONFIG, CATEGORY_LIST } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category, TodoStats } from "@/types/todo";
import { CheckSquare, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * 主导航项配置
 * 使用 lucide-react 图标替代 emoji
 */
const NAV_ITEMS = [
  { href: "/dashboard", label: "仪表盘", Icon: LayoutDashboard },
  { href: "/todos", label: "所有待办", Icon: CheckSquare },
] as const;

/**
 * Sidebar 组件属性
 */
interface SidebarProps {
  /** 统计数据，用于显示各分类的待办数量 */
  stats: TodoStats;
}

/**
 * 判断导航项是否为当前活动路由
 *
 * 匹配规则：
 * - 精确匹配：pathname === href
 * - 前缀匹配：pathname 以 href 开头（用于子路由高亮父级）
 *   例如：/todos/123 应该高亮 /todos 导航项
 *
 * @param pathname 当前路由路径
 * @param href 导航项的目标路径
 * @returns 是否为活动状态
 */
function isActiveRoute(pathname: string, href: string): boolean {
  // 精确匹配
  if (pathname === href) return true;

  // 对于 /dashboard，只做精确匹配，避免与其他路由冲突
  if (href === "/dashboard") return pathname === "/dashboard";

  // 对于其他路由，检查前缀匹配（子路由高亮父级）
  // 确保是路径边界匹配，避免 /todos 匹配 /todosomething
  return pathname.startsWith(href + "/") || pathname === href;
}

/**
 * 判断分类导航项是否为当前活动路由
 *
 * @param pathname 当前路由路径
 * @param category 分类名称
 * @returns 是否为活动状态
 */
function isCategoryActive(pathname: string, category: Category): boolean {
  return pathname === `/categories/${category}`;
}

/**
 * 侧边栏导航组件
 *
 * 提供应用的主要导航功能：
 * - 主导航：仪表盘、所有待办
 * - 分类导航：工作、个人、学习、其他（显示各分类待办数量）
 * - 统计摘要：总任务数、已完成数、待完成数
 */
export function Sidebar({ stats }: SidebarProps) {
  // 使用 usePathname 获取当前路由路径
  // 这是一个客户端 Hook，只能在 Client Component 中使用
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      {/* 主导航区域 */}
      <nav className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = isActiveRoute(pathname, item.href);
          const Icon = item.Icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                isActive
                  ? "bg-blue-100 text-blue-700 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* 分隔线 */}
      <div className="my-4 border-t border-gray-200" />

      {/* 分类导航区域 */}
      <div className="space-y-1">
        <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          分类
        </h3>
        {CATEGORY_LIST.map((category) => {
          const config = CATEGORY_CONFIG[category];
          const count = stats.byCategory[category];
          const isActive = isCategoryActive(pathname, category);

          return (
            <Link
              key={category}
              href={`/categories/${category}`}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2 transition-colors",
                isActive
                  ? "bg-blue-100 text-blue-700 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <span className="flex items-center gap-2">
                {/* 分类颜色指示点 */}
                <span
                  className={cn(
                    "inline-block h-2 w-2 rounded-full",
                    isActive
                      ? "bg-blue-500"
                      : config.bgColor.replace("100", "500")
                  )}
                />
                {config.label}
              </span>
              {/* 待办数量徽章 */}
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  isActive
                    ? "bg-blue-200 text-blue-700"
                    : "bg-gray-100 text-gray-600"
                )}
              >
                {count}
              </span>
            </Link>
          );
        })}
      </div>

      {/* 统计摘要区域 */}
      <div className="mt-auto border-t border-gray-200 pt-4">
        <div className="space-y-2 px-3 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>总任务</span>
            <span className="font-medium">{stats.total}</span>
          </div>
          <div className="flex justify-between">
            <span>已完成</span>
            <span className="font-medium text-green-600">
              {stats.completed}
            </span>
          </div>
          <div className="flex justify-between">
            <span>待完成</span>
            <span className="font-medium text-orange-600">{stats.pending}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 侧边栏骨架屏组件
 *
 * 在数据加载时显示，提供与实际内容一致的布局占位。
 * 使用 Tailwind 的 animate-pulse 实现加载动画效果。
 */
export function SidebarSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      {/* 主导航骨架 */}
      <div className="space-y-2">
        <div className="h-10 rounded-lg bg-gray-200" />
        <div className="h-10 rounded-lg bg-gray-200" />
      </div>

      {/* 分隔线 */}
      <div className="border-t border-gray-200" />

      {/* 分类标题骨架 */}
      <div className="space-y-2">
        <div className="h-4 w-16 rounded bg-gray-200" />
        {/* 分类项骨架 */}
        <div className="h-8 rounded-lg bg-gray-200" />
        <div className="h-8 rounded-lg bg-gray-200" />
        <div className="h-8 rounded-lg bg-gray-200" />
        <div className="h-8 rounded-lg bg-gray-200" />
      </div>

      {/* 统计摘要骨架 */}
      <div className="mt-auto border-t border-gray-200 pt-4">
        <div className="space-y-2 px-3">
          <div className="flex justify-between">
            <div className="h-4 w-12 rounded bg-gray-200" />
            <div className="h-4 w-8 rounded bg-gray-200" />
          </div>
          <div className="flex justify-between">
            <div className="h-4 w-12 rounded bg-gray-200" />
            <div className="h-4 w-8 rounded bg-gray-200" />
          </div>
          <div className="flex justify-between">
            <div className="h-4 w-12 rounded bg-gray-200" />
            <div className="h-4 w-8 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
