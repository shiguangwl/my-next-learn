'use client';

/**
 * 面包屑导航组件 (Breadcrumb) - Client Component
 *
 * 使用 'use client' 指令标记为客户端组件，因为需要使用：
 * - usePathname: 获取当前路由路径，用于解析面包屑层级
 *
 * 功能说明：
 * 1. 根据当前 URL 路径自动生成面包屑导航
 * 2. 显示页面层级结构，帮助用户了解当前位置
 * 3. 提供快速返回上级页面的链接
 *
 * 路径解析规则：
 * - /dashboard → 首页
 * - /todos → 首页 > 所有待办
 * - /todos/[id] → 首页 > 所有待办 > 详情
 * - /categories/[category] → 首页 > 分类名称
 */

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { CATEGORY_CONFIG } from '@/lib/constants';
import type { Category } from '@/types/todo';

/**
 * 面包屑项接口
 */
interface BreadcrumbItem {
  /** 显示标签 */
  label: string;
  /** 链接地址，最后一项为 null 表示当前页面 */
  href: string | null;
}

/**
 * 路由段到显示标签的映射
 */
const ROUTE_LABELS: Record<string, string> = {
  dashboard: '仪表盘',
  todos: '所有待办',
  categories: '分类',
};

/**
 * 检查字符串是否为有效的分类
 */
function isValidCategory(value: string): value is Category {
  return ['work', 'personal', 'study', 'other'].includes(value);
}

/**
 * 解析路径生成面包屑项
 *
 * 解析规则：
 * 1. 将路径按 '/' 分割为段
 * 2. 过滤空段
 * 3. 为每个段生成标签和链接
 * 4. 特殊处理动态路由段（如 [id]、[category]）
 *
 * @param pathname 当前路由路径
 * @returns 面包屑项数组
 */
function parseBreadcrumbs(pathname: string): BreadcrumbItem[] {
  // 分割路径并过滤空段
  const segments = pathname.split('/').filter(Boolean);

  // 如果没有路径段，返回空数组
  if (segments.length === 0) {
    return [];
  }

  const breadcrumbs: BreadcrumbItem[] = [];
  let currentPath = '';

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    const isLast = i === segments.length - 1;
    currentPath += `/${segment}`;

    // 获取显示标签
    let label = ROUTE_LABELS[segment] || segment;

    // 特殊处理：分类页面的动态段
    if (segments[i - 1] === 'categories' && isValidCategory(segment)) {
      label = CATEGORY_CONFIG[segment].label;
    }

    // 特殊处理：待办详情页的动态 ID 段
    if (segments[i - 1] === 'todos' && segment !== 'todos') {
      // 如果是 UUID 格式的 ID，显示为"详情"
      if (segment.length > 8) {
        label = '详情';
      }
    }

    breadcrumbs.push({
      label,
      // 最后一项不需要链接（当前页面）
      href: isLast ? null : currentPath,
    });
  }

  return breadcrumbs;
}

/**
 * 面包屑分隔符组件
 */
function BreadcrumbSeparator() {
  return (
    <span className="mx-2 text-gray-400" aria-hidden="true">
      /
    </span>
  );
}

/**
 * 面包屑导航组件
 *
 * 显示当前页面在应用中的位置层级。
 * 提供快速导航到上级页面的功能。
 */
export function Breadcrumb() {
  const pathname = usePathname();
  const breadcrumbs = parseBreadcrumbs(pathname);

  // 如果只有一个面包屑项（如首页），不显示面包屑
  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="面包屑导航" className="mb-4">
      <ol className="flex items-center text-sm text-gray-600">
        {/* 首页链接 */}
        <li>
          <Link
            href="/dashboard"
            className="hover:text-blue-600 transition-colors"
          >
            首页
          </Link>
        </li>

        {/* 面包屑项 */}
        {breadcrumbs.map((item, index) => (
          <li key={index} className="flex items-center">
            <BreadcrumbSeparator />
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-blue-600 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-900 font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
